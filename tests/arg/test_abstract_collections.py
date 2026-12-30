from __future__ import annotations

from collections.abc import (
    Collection,
    Iterable,
    MutableSequence,
    MutableSet,
    Sequence,
    Set,
)
from dataclasses import make_dataclass
from typing import Annotated, Any, Literal

import pytest

import cappa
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
