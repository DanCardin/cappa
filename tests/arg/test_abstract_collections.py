from __future__ import annotations

import typing
from collections.abc import (
    Collection,
    Iterable,
    MutableSequence,
    MutableSet,
    Sequence,
    Set,
)
from dataclasses import field, make_dataclass
from typing import Annotated, Any, Literal

import pytest

import cappa
from cappa.parse import parse_frozenset
from cappa.type_view import TypeView
from cappa.typing import collection_type
from tests.utils import Backend, backends, parse

collections = pytest.mark.parametrize(
    ("annotation", "expected"),
    [
        (frozenset[int], frozenset({1, 2})),
        (Sequence[int], [1, 2]),
        (MutableSequence[int], [1, 2]),
        (Collection[int], [1, 2]),
        (Iterable[int], [1, 2]),
        (Set[int], {1, 2}),
        (MutableSet[int], {1, 2}),
        (frozenset[int] | None, frozenset({1, 2})),
        (Sequence[int] | None, [1, 2]),
        (Sequence[int] | frozenset[int], [1, 2]),
        (typing.Sequence[int], [1, 2]),
        (typing.AbstractSet[int], {1, 2}),
    ],
)


@backends
@collections
def test_positional(backend: Backend, annotation: Any, expected: Any):
    command = make_dataclass("ArgTest", [("numbers", annotation)])

    test: Any = parse(command, "1", "2", backend=backend)
    assert test.numbers == expected
    assert type(test.numbers) is type(expected)


@backends
@collections
def test_option(backend: Backend, annotation: Any, expected: Any):
    annotated = Annotated[annotation, cappa.Arg(long=True)]
    command = make_dataclass("ArgTest", [("numbers", annotated)])

    test: Any = parse(command, "--numbers", "1", "--numbers", "2", backend=backend)
    assert test.numbers == expected
    assert type(test.numbers) is type(expected)


@backends
def test_choices(backend: Backend):
    command = make_dataclass("ArgTest", [("names", Sequence[Literal["a", "b"]])])

    test: Any = parse(command, "a", "b", backend=backend)
    assert test.names == ["a", "b"]

    with pytest.raises(cappa.Exit) as e:
        parse(command, "c", backend=backend)
    assert e.value.code == 2


@backends
def test_option_choices(backend: Backend):
    annotated = Annotated[Sequence[Literal["a", "b"]], cappa.Arg(long=True)]
    command = make_dataclass("ArgTest", [("names", annotated)])

    test: Any = parse(command, "--names", "a", "--names", "b", backend=backend)
    assert test.names == ["a", "b"]

    with pytest.raises(cappa.Exit) as e:
        parse(command, "--names", "c", backend=backend)
    assert e.value.code == 2


@backends
def test_frozenset_default(backend: Backend):
    annotated = Annotated[frozenset[int], cappa.Arg(long=True)]
    command = make_dataclass(
        "ArgTest", [("numbers", annotated, field(default=frozenset({3})))]
    )

    test: Any = parse(command, backend=backend)
    assert test.numbers == frozenset({3})

    test = parse(command, "--numbers", "1", backend=backend)
    assert test.numbers == frozenset({1})


def test_parse_frozenset():
    mapper = parse_frozenset(frozenset[int])
    assert mapper(["1", "2", "2"]) == frozenset({1, 2})


@pytest.mark.parametrize(
    ("annotation", "expected"),
    [
        (list[int], list),
        (frozenset[int], frozenset),
        (Sequence[int], list),
        (typing.AbstractSet[int], set),
        (tuple[int, ...], tuple),
        (int, None),
    ],
)
def test_collection_type(annotation: Any, expected: Any):
    assert collection_type(TypeView(annotation)) is expected
