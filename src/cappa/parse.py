from __future__ import annotations

import contextlib
import enum
import functools
import inspect
import types
from collections.abc import Callable, Generator, Sequence
from datetime import date, datetime, time
from typing import (
    Any,
    BinaryIO,
    Final,
    NewType,
    TextIO,
    cast,
    get_origin,
)

from cappa.file_io import FileMode
from cappa.output import Exit
from cappa.state import S, State
from cappa.type_view import TypeView
from cappa.typing import T, collection_type

__all__ = [
    "parse_frozenset",
    "parse_list",
    "parse_literal",
    "parse_set",
    "parse_tuple",
    "parse_union",
    "parse_value",
    "unpack_arguments",
]


type_priority: Final = types.MappingProxyType(
    {
        None: 0,
        ...: 1,
        float: 2,
        int: 3,
        bool: 4,
        str: 5,
    }
)

Parser = Callable[..., T]
MaybeTypeView = type[T] | TypeView[type[T]]


def unpack_arguments(value: object, type_view: TypeView[T]) -> Parser[T]:
    """`parse=` compatible function that splats values into a dataclass-like object constructor.

    For example, some `foo: Annotated[Object, Arg(parse[json.loads, splat_arguments])]` annotation
    would unpack the result of `json.loads` into the constructor of `Object`, like `Object(**data)`.
    """
    origin = type_view.strip_optional().fallback_origin
    mapper = origin

    value_type_view = TypeView(type(value))
    if value_type_view.is_mapping:
        return origin(**value)  # pyright: ignore

    if value_type_view.is_collection and not value_type_view.is_subclass_of(str):
        return origin(*value)  # pyright: ignore

    return mapper(value)


def _as_type_view(typ: type[T] | TypeView[type[T]]) -> TypeView[type[T]]:
    if isinstance(typ, TypeView):
        return typ
    return TypeView(typ)


def default_parse(value: str, type_view: TypeView[Any]) -> Any:
    """Perform the default inferred parse behavior of cappa's type inference system."""
    parser: Parser[Any] = parse_value(type_view)
    return parser(value)


def parse_value(typ: MaybeTypeView[T]) -> Parser[T]:
    """Create a value parser for the given annotation.

    Examples:
        >>> from typing import List, Literal, Tuple
        >>> list_parser = parse_value(List[int])
        >>> tuple_parser = parse_value(Tuple[int, ...])
        >>> literal_parser = parse_literal(Literal["foo"])
    """
    type_view = _as_type_view(typ)

    if type_view.is_type_alias:
        return parse_value(type_view.strip_type_alias())

    if isinstance(type_view.annotation, NewType):
        supertype: Any = type_view.annotation.__supertype__
        return parse_value(TypeView(supertype, metadata=type_view.metadata))

    if type_view.is_literal:
        return parse_literal(type_view)

    if type_view.is_union:
        return parse_union(type_view)

    if type_view.is_subclass_of(enum.Enum):
        return parse_enum(type_view)

    if type_view.is_subclass_of((str, bool, int, float)):
        return type_view.annotation

    if type_view.is_none_type:
        return parse_none  # type: ignore

    if type_view.is_subclass_of(datetime):
        return datetime.fromisoformat  # type: ignore

    if type_view.is_subclass_of(date):
        return date.fromisoformat  # type: ignore

    if type_view.is_subclass_of(time):
        return time.fromisoformat  # type: ignore

    collection = collection_type(type_view)
    if collection is list:
        return parse_list(type_view)  # type: ignore

    if collection is set:
        return parse_set(type_view)  # type: ignore

    if collection is frozenset:
        return parse_frozenset(type_view)  # type: ignore

    if collection is tuple:
        return parse_tuple(type_view)  # type: ignore

    if type_view.is_subclass_of((TextIO, BinaryIO)):
        return parse_file_io(type_view)

    return parse_fallback(type_view.annotation)


def parse_fallback(fallback: type[T]) -> Parser[T]:
    # `isinstance` rejects parameterized generics (e.g. `dict[str, int]`), so check the origin.
    instance_type = get_origin(fallback) or fallback

    def fallback_mapper(v: Any) -> T:
        if isinstance(v, instance_type):
            return v

        return fallback(v)  # type: ignore

    return fallback_mapper


def parse_literal(typ: MaybeTypeView[T]) -> Parser[T]:
    """Create a value parser for a given literal value."""
    type_view = _as_type_view(typ)
    unique_type_args = set(type_view.args)

    def literal_mapper(value: T) -> T:
        if isinstance(value, (list, set, tuple)):
            for item in cast(Sequence[Any], value):
                if item not in unique_type_args:
                    raise choices_error(type_view.args, item)

            return cast(T, value)

        if value in unique_type_args:
            return value

        for type_arg in unique_type_args:
            raw_value = str(type_arg)
            if raw_value == value:
                return type_arg

        raise choices_error(type_view.args, value)

    return literal_mapper


def parse_enum(typ: MaybeTypeView[T]):
    type_view = _as_type_view(typ)
    choices: tuple[Any, ...] = tuple(v.value for v in type_view.annotation)

    def enum_mapper(value: Any) -> Any:
        try:
            return type_view.annotation(value)
        except ValueError:
            # CLI choices are displayed as strings, even for non-string values.
            for member in type_view.annotation:
                if str(member.value) == value:
                    return member
            raise choices_error(choices, value)

    return enum_mapper


def parse_list(typ: MaybeTypeView[list[T]]) -> Parser[list[T]]:
    """Create a value parser for a list of given type `of_type`."""
    type_view = _as_type_view(typ)
    inner_mapper: Parser[T] = parse_value(type_view.inner_types[0])

    def list_mapper(value: list[Any]) -> list[T]:
        return [inner_mapper(v) for v in value]

    return list_mapper


def parse_set(typ: MaybeTypeView[list[T]]) -> Parser[set[T]]:
    """Create a value parser for a list of given type `of_type`."""
    type_view = _as_type_view(typ)
    inner_mapper: Parser[T] = parse_value(type_view.inner_types[0])

    def set_mapper(value: list[Any]) -> set[T]:
        return {inner_mapper(v) for v in value}

    return set_mapper


def parse_frozenset(typ: MaybeTypeView[frozenset[T]]) -> Parser[frozenset[T]]:
    """Create a value parser for a frozenset of given type `of_type`."""
    type_view = _as_type_view(typ)
    inner_mapper: Parser[T] = parse_value(type_view.inner_types[0])

    def frozenset_mapper(value: list[Any]) -> frozenset[T]:
        return frozenset(inner_mapper(v) for v in value)

    return frozenset_mapper


def parse_tuple(typ: MaybeTypeView[T]) -> Parser[tuple[T]]:
    """Create a value parser for a tuple with type-args of given `type_args`."""
    type_view = _as_type_view(typ)
    if type_view.is_variadic_tuple:
        assert type_view.args
        inner_type = type_view.args[0]
        list_mapper = parse_list(list[inner_type])  # type: ignore

        def unbounded_tuple_mapper(value: list[Any]) -> tuple[Any, ...]:
            return tuple(list_mapper(value))

        return unbounded_tuple_mapper

    def tuple_mapper(value: list[Any]) -> tuple[Any]:
        result: list[Any] = []
        for inner_type, inner_value in zip(type_view.inner_types, value):
            inner_mapper: Parser[T] = parse_value(inner_type)
            inner_value = inner_mapper(inner_value)
            result.append(inner_value)
        return tuple(result)

    return tuple_mapper


def parse_union(typ: MaybeTypeView[T]) -> Parser[T]:
    """Create a value parser for a Union with type-args of given `type_args`."""

    def type_priority_key(type_type_view: TypeView[Any]) -> int:
        return type_priority.get(type_type_view.annotation, 1)

    def union_mapper(value: Any) -> Any:
        exceptions: list[str] = []
        for mapper_type_view, mapper in mappers:
            try:
                return mapper(value)
            except (ValueError, TypeError) as e:
                if mapper is parse_none:
                    err = " - <no value>"
                else:
                    err = f" - {mapper_type_view.repr_type}: {e}"
                exceptions.append(err)

        # Perhaps we should be showing all failed mappings at some point. As-is,
        # the preferred interpretation will be determined by order in the event
        # of all mappings failing
        reasons = "\n".join(exceptions)
        raise ValueError(f"Possible variants\n{reasons}")

    type_view = _as_type_view(typ)
    mappers: list[tuple[TypeView[T], Callable[..., Any]]] = [
        (t, parse_value(t))
        for t in sorted(type_view.inner_types, key=type_priority_key)
    ]

    return union_mapper


def parse_none(value: Any) -> None:
    """Create a value parser for None."""
    if value is None:
        return
    raise ValueError(value)


def parse_file_io(typ: MaybeTypeView[T]) -> Parser[T]:
    type_view = _as_type_view(typ)

    def file_io_mapper(value: str) -> T:
        try:
            file_mode: FileMode = next(
                f for f in type_view.metadata if isinstance(f, FileMode)
            )
        except StopIteration:
            file_mode = FileMode()

            if type_view.is_subclass_of(BinaryIO):
                file_mode.mode += "b"

        return file_mode(value)  # type: ignore

    return file_io_mapper


def evaluate_parse(
    parsers: Parser[T] | Sequence[Parser[Any]],
    type_view: TypeView[T],
    state: State[S] | None = None,
) -> Callable[..., Any]:
    import inspect

    from cappa.invoke.base import fulfill_deps

    state = State.ensure(state)  # type: ignore

    if callable(parsers):
        parsers = [parsers]

    filled_parsers: list[Callable[..., Any]] = []
    for parser in parsers:
        if inspect.isfunction(parser) and not parser.__annotations__:
            # A plain function without annotations cannot request State/TypeView/Dep injection.
            filled_parsers.append(parser)
        else:
            extra_kwargs = fulfill_deps(
                parser,
                {TypeView: type_view, State: state},
                allow_empty=True,
            ).kwargs
            filled_parsers.append(
                functools.partial(parser, **extra_kwargs) if extra_kwargs else parser
            )

    if len(parsers) == 1:
        return filled_parsers[0]

    # Check if any parser is async
    has_async_parser = any(
        inspect.iscoroutinefunction(getattr(p, "func", p)) for p in filled_parsers
    )

    if has_async_parser:

        async def async_sequence_parsers(value: Any) -> T:
            result = value
            for parser in filled_parsers:
                result = parser(result)
                # If the result is a coroutine, await it
                if inspect.iscoroutine(result):
                    result = await result

            return result  # pyright: ignore[reportReturnType]

        return async_sequence_parsers

    def sequence_parsers(value: Any) -> T:
        result = value
        for parser in filled_parsers:
            result = parser(result)

        return result

    return sequence_parsers


def choices_error(choices: Sequence[Any], value: Any) -> Exception:
    options = ", ".join(f"{t!r}" for t in choices)
    return ValueError(f"Invalid choice: '{value}' (choose from {options})")


@contextlib.contextmanager
def apply_parse(
    parse_fn: Callable[..., Any],
    prog: str,
    value: Any,
    is_parsed: bool,
    names_str: str,
) -> Generator[Any, None, None]:
    if not is_parsed:
        try:
            value = parse_fn(value)
        except Exception as e:
            raise Exit(
                f"Invalid value for '{names_str}': {e}",
                code=2,
                prog=prog,
            )
    yield value


def parse_handler(
    parse_fn: Callable[..., Any],
    prog: str,
    value: Any,
    names_str: str,
) -> Callable[[Any, bool], Any]:
    is_async_value = inspect.iscoroutine(value)
    is_async_parse = inspect.iscoroutinefunction(
        parse_fn
    ) or inspect.isasyncgenfunction(parse_fn)

    if is_async_value or is_async_parse:

        async def async_parse(raw_value: Any, is_parsed: bool) -> Any:
            if inspect.iscoroutine(raw_value):
                raw_value = await raw_value

            with apply_parse(parse_fn, prog, raw_value, is_parsed, names_str) as parsed:
                if inspect.iscoroutine(parsed):
                    try:
                        return await parsed
                    except Exception as e:
                        raise Exit(
                            f"Invalid value for '{names_str}': {e}",
                            code=2,
                            prog=prog,
                        )
                return parsed

        return async_parse

    def sync_parse(raw_value: Any, is_parsed: bool) -> Any:
        with apply_parse(parse_fn, prog, raw_value, is_parsed, names_str) as parsed:
            return parsed

    return sync_parse
