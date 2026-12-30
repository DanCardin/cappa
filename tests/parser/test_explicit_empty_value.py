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
