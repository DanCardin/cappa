from __future__ import annotations

import contextlib
import inspect
from dataclasses import dataclass, field
from functools import lru_cache
from typing import (
    Any,
    AsyncGenerator,
    Callable,
    Coroutine,
    Generator,
    Generic,
    Mapping,
    Sequence,
    TypeVar,
    Union,
    cast,
)

from typing_extensions import Annotated, TypeGuard

from cappa.output import Exit, Output
from cappa.type_view import Empty, EmptyType


@lru_cache(maxsize=None)
def _is_generator_fn_code(code: object) -> bool:
    return bool(getattr(code, "co_flags", 0) & 0x20)  # CO_GENERATOR flag


def _is_generator_fn(fn: Any) -> bool:
    code = getattr(fn, "__code__", None)
    return (
        _is_generator_fn_code(code)
        if code is not None
        else inspect.isgeneratorfunction(fn)
    )


class SelfType: ...


C = TypeVar("C")
T = TypeVar("T")
InvokeCallable = Callable[..., T]
InvokeCallableSpec = Union[InvokeCallable[T], str]


@dataclass(frozen=True)
class Dep(Generic[T]):
    """Describes the callable required to fulfill a given dependency."""

    callable: InvokeCallableSpec[T]


DepTypes = Union[
    Sequence[InvokeCallableSpec[Any]],
    Mapping[InvokeCallableSpec[Any], Union[Dep[Any], InvokeCallableSpec[Any], Any]],
    None,
]
Self = Annotated[T, SelfType]


class InvokeResolutionError(RuntimeError):
    """Raised for errors encountered during evaluation of invoke dependencies."""


@dataclass
class Resolved(Generic[C]):
    callable: InvokeCallableSpec[C]
    kwargs: dict[str, Any | Resolved[Any]] = field(default_factory=lambda: {})
    args: tuple[Any, ...] = field(default=())
    result: C | EmptyType = Empty

    def call(self, *args: Any, output: Output | None = None, managed: bool = True):
        if self.result is not Empty:
            return cast(C, self.result)
        callable_ = cast(Callable[..., Any], self.callable)
        if _is_generator_fn(callable_):
            with self.get(*args, output=output, managed=managed) as value:
                return value
        finalized_kwargs: dict[str, Any] = {}
        for k, v in self.kwargs.items():
            if isinstance(v, Resolved):
                finalized_kwargs[k] = v.call(output=output, managed=managed)
            else:
                finalized_kwargs[k] = v
        try:
            result = callable_(*args, *self.args, **finalized_kwargs)
        except Exit as e:
            if output:
                output.exit(e)
            raise
        self.result = result
        return result

    async def call_async(
        self, *args: Any, output: Output | None = None, managed: bool = True
    ):
        if self.result is not Empty:
            return cast(C, self.result)
        callable_ = cast(Callable[..., Any], self.callable)
        if inspect.isasyncgenfunction(callable_) or _is_generator_fn(callable_):
            async with self.get_async(*args, output=output, managed=managed) as value:
                return value
        finalized_kwargs: dict[str, Any] = {}
        for k, v in self.kwargs.items():
            if isinstance(v, Resolved):
                finalized_kwargs[k] = await v.call_async(output=output, managed=managed)
            else:
                finalized_kwargs[k] = v
        try:
            result: Any = callable_(*args, *self.args, **finalized_kwargs)
            if isinstance(result, Coroutine):
                result = await cast("Coroutine[Any, Any, Any]", result)
        except Exit as e:
            if output:
                output.exit(e)
            raise
        self.result = result
        return result

    @contextlib.contextmanager
    def get(
        self, *args: Any, output: Output | None = None, managed: bool = True
    ) -> Generator[C, None, None]:
        """Get the resolved value.

        The value itself is cached in the event it's used as a dependency to more
        than one dependency.
        """
        if self.result is not Empty:
            yield self.result
            return

        with contextlib.ExitStack() as stack:
            finalized_kwargs: dict[str, Any] = {}
            resolved_items: list[tuple[str, Resolved[Any]]] = []
            for k, v in self.kwargs.items():
                if isinstance(v, Resolved):
                    resolved_items.append((k, v))  # pyright: ignore[reportUnknownArgumentType]
                else:
                    finalized_kwargs[k] = v

            for k, v in resolved_items:
                finalized_kwargs[k] = stack.enter_context(
                    v.get(output=output, managed=managed)
                )

            with self.handle_exit(output):
                callable = cast(Callable[..., Any], self.callable)
                requires_management = _is_generator_fn(callable)
                if requires_management:
                    # Yield functions are assumed to be context-manager style generators
                    # that we just need to wrap...
                    callable = contextlib.contextmanager(callable)

                result: Any = callable(*args, *self.args, **finalized_kwargs)

                # And then enter before producing the result.
                if requires_management or (managed and is_context_manager(result)):
                    result = stack.enter_context(result)  # pyright: ignore

            self.result = result
            yield result

    @contextlib.asynccontextmanager
    async def get_async(
        self, *args: Any, output: Output | None = None, managed: bool = True
    ) -> AsyncGenerator[C, None]:
        """Get the resolved value, in an async context.

        Note, this is the exact same process as in `get`, except with `await`,
        `enter_async_context` and `async with`. There seems to be no way to
        share the logic between the two methods, so they just need to be kept
        in sync :shrug:.
        """
        if self.result is not Empty:
            yield self.result
            return

        async with contextlib.AsyncExitStack() as stack:
            finalized_kwargs: dict[str, Any] = {}
            resolved_items: list[tuple[str, Resolved[Any]]] = []
            for k, v in self.kwargs.items():
                if isinstance(v, Resolved):
                    resolved_items.append((k, v))  # pyright: ignore[reportUnknownArgumentType]
                else:
                    finalized_kwargs[k] = v
            for k, v in resolved_items:
                finalized_kwargs[k] = await stack.enter_async_context(
                    v.get_async(output=output, managed=managed)
                )

            with self.handle_exit(output):
                callable = cast(Callable[..., Any], self.callable)
                requires_management = is_implicit_async_context_manager(callable)
                if requires_management:
                    callable = contextlib.asynccontextmanager(callable)

                result: Any = callable(*args, *self.args, **finalized_kwargs)

                if requires_management or (
                    managed and is_async_context_manager(result)
                ):
                    result = await stack.enter_async_context(result)  # pyright: ignore
                elif managed and is_context_manager(result):
                    # Handle synchronous context managers in async context
                    result = stack.enter_context(result)  # pyright: ignore
                elif isinstance(result, Coroutine):
                    result = await result  # pyright: ignore

            self.result = result
            yield result

    @classmethod
    @contextlib.contextmanager
    def handle_exit(cls, output: Output | None = None):
        try:
            yield
        except Exit as e:
            if output:  # pragma: no cover
                output.exit(e)
            raise e


def is_context_manager(value: Any) -> TypeGuard[contextlib.AbstractContextManager[Any]]:
    return isinstance(value, contextlib.AbstractContextManager)


def is_async_context_manager(
    value: Any,
) -> TypeGuard[contextlib.AbstractAsyncContextManager[Any]]:
    return isinstance(value, contextlib.AbstractAsyncContextManager)


def is_implicit_context_manager(
    value: Any,
) -> TypeGuard[Callable[..., Generator[Any, Any, Any]]]:
    return inspect.isgeneratorfunction(value)


def is_implicit_async_context_manager(
    value: Any,
) -> TypeGuard[Callable[..., AsyncGenerator[Any, Any]]]:
    return inspect.isasyncgenfunction(value)
