from __future__ import annotations

import asyncio
import contextlib
import functools
import io
from collections.abc import AsyncIterator, Callable, Coroutine, Iterator
from typing import Any

import pytest
from rich.console import Console

import cappa
from cappa.invoke.types import Resolved


def run_async(fn: Callable[[], Coroutine[Any, Any, None]]) -> Callable[[], None]:
    @functools.wraps(fn)
    def wrapper() -> None:
        asyncio.run(fn())

    return wrapper


def add(a: int, b: int) -> int:
    return a + b


def multiply(x: int, y: int) -> int:
    return x * y


def make_output() -> tuple[cappa.Output, io.StringIO]:
    err = io.StringIO()
    output = cappa.Output(
        output_console=Console(file=io.StringIO()),
        error_console=Console(file=err),
    )
    return output, err


def test_call_plain_function_with_kwargs():
    resolved = Resolved(add, kwargs={"a": 1, "b": 2})
    assert resolved.call() is not None
    assert resolved.result == 3


def test_call_resolves_nested_dependencies():
    inner = Resolved(lambda: 5)
    outer = Resolved(multiply, kwargs={"x": inner, "y": 3})
    assert outer.call(managed=False) == 15


def test_call_caches_result():
    calls: list[int] = []

    def fn():
        calls.append(1)
        return len(calls)

    resolved = Resolved(fn)
    assert resolved.call(managed=False) == 1
    assert resolved.call(managed=False) == 1
    assert calls == [1]


def test_call_generator_function():
    events: list[str] = []

    def fn() -> Iterator[int]:
        events.append("enter")
        yield 4
        events.append("exit")

    assert Resolved(fn).call(managed=False) == 4
    assert events == ["enter", "exit"]


def test_call_managed_enters_returned_context_manager():
    events: list[str] = []

    @contextlib.contextmanager
    def cm():
        events.append("enter")
        yield 9
        events.append("exit")

    assert Resolved(cm).call(managed=True) == 9
    assert events == ["enter", "exit"]


def test_call_unmanaged_returns_context_manager_untouched():
    @contextlib.contextmanager
    def cm():
        yield 9  # pragma: no cover

    result = Resolved(cm).call(managed=False)
    assert isinstance(result, contextlib.AbstractContextManager)


def test_call_exit_is_reported_to_output():
    def fn():
        raise cappa.Exit("nope", code=3)

    output, err = make_output()
    with pytest.raises(cappa.Exit) as e:
        Resolved(fn).call(output=output, managed=False)

    assert e.value.code == 3
    assert "nope" in err.getvalue()


def test_call_exit_without_output():
    def fn():
        raise cappa.Exit("nope", code=3)

    with pytest.raises(cappa.Exit):
        Resolved(fn).call(managed=False)


@run_async
async def test_call_async_plain_and_coroutine():
    async def inner():
        return 2

    resolved = Resolved(add, kwargs={"a": Resolved(inner), "b": 5})
    assert await resolved.call_async(managed=False) == 7

    async def coro(a: Any):
        return a * 2

    assert await Resolved(coro, kwargs={"a": 4}).call_async(managed=False) == 8


@run_async
async def test_call_async_caches_result():
    calls: list[int] = []

    async def fn():
        calls.append(1)
        return len(calls)

    resolved = Resolved(fn)
    assert await resolved.call_async(managed=False) == 1
    assert await resolved.call_async(managed=False) == 1
    assert calls == [1]


@run_async
async def test_call_async_async_generator():
    events: list[str] = []

    async def agen() -> AsyncIterator[int]:
        events.append("enter")
        yield 1
        events.append("exit")

    assert await Resolved(agen).call_async(managed=False) == 1
    assert events == ["enter", "exit"]


@run_async
async def test_call_async_exit_is_reported_to_output():
    async def fn():
        raise cappa.Exit("nope", code=3)

    output, err = make_output()
    with pytest.raises(cappa.Exit):
        await Resolved(fn).call_async(output=output, managed=False)
    assert "nope" in err.getvalue()

    with pytest.raises(cappa.Exit):
        await Resolved(fn).call_async(managed=False)


@run_async
async def test_get_async_passes_plain_kwargs():
    async def fn(a: int):
        return a + 1

    async with Resolved(fn, kwargs={"a": 1}).get_async() as value:
        assert value == 2
