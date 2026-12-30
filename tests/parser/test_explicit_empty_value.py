from __future__ import annotations

from dataclasses import dataclass
from typing import Annotated

import pytest

import cappa
from tests.utils import Backend, backends, parse


@dataclass
class Args:
    name: Annotated[str | None, cappa.Arg(short=True, long=True)] = None
    items: Annotated[list[str] | None, cappa.Arg(long=True)] = None
    many: Annotated[list[str] | None, cappa.Arg(long=True, num_args=-1)] = None
    pos: str | None = None


@backends
@pytest.mark.parametrize("arg", ["--name=", "-n="])
def test_empty_value(backend: Backend, arg: str):
    assert parse(Args, arg, backend=backend) == Args(name="")


@backends
@pytest.mark.parametrize("arg", ["--name=", "-n="])
def test_does_not_consume_next_argument(backend: Backend, arg: str):
    assert parse(Args, arg, "foo", backend=backend) == Args(name="", pos="foo")


@backends
def test_append(backend: Backend):
    args = parse(Args, "--items=", "--items=a", "foo", backend=backend)
    assert args == Args(items=["", "a"], pos="foo")


@backends
def test_unbounded_num_args(backend: Backend):
    args = parse(Args, "--many=", "foo", backend=backend)
    assert args == Args(many=[""], pos="foo")


@dataclass
class RequiredPos:
    pos: str
    name: Annotated[str | None, cappa.Arg(long=True)] = None


@backends
def test_empty_value_does_not_satisfy_required_positional(backend: Backend):
    with pytest.raises(cappa.Exit) as e:
        parse(RequiredPos, "--name=", backend=backend)

    assert e.value.code == 2


@dataclass
class Number:
    num: Annotated[int, cappa.Arg(long=True)]
    pos: str | None = None


@backends
@pytest.mark.parametrize("argv", [["--num="], ["--num=", "5"]])
def test_empty_value_for_non_string_type_fails(backend: Backend, argv: list[str]):
    with pytest.raises(cappa.Exit) as e:
        parse(Number, *argv, backend=backend)

    assert e.value.code == 2
    assert "Invalid value for '--num'" in str(e.value.message)
