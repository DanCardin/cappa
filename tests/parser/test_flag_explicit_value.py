import sys
from dataclasses import dataclass
from typing import Annotated

import pytest

import cappa
from cappa import argparse
from tests.utils import Backend, backends, parse


@dataclass
class Args:
    flag: Annotated[bool, cappa.Arg(short="-f", long=True)] = False
    count: Annotated[int, cappa.Arg(short="-c", long=True, count=True)] = 0
    name: Annotated[str, cappa.Arg(short="-n", long=True)] = ""


@backends
@pytest.mark.parametrize(
    "arg", ["--flag=false", "--flag=", "-f=0", "--count=2", "--help=foo"]
)
def test_explicit_value_for_option_without_value(backend: Backend, arg: str):
    with pytest.raises(cappa.Exit) as e:
        parse(Args, arg, backend=backend)
    assert e.value.code == 2


@backends
def test_explicit_value_after_concatenated_flag(backend: Backend):
    if backend is argparse.backend and sys.version_info < (3, 11):
        pytest.skip(
            reason="3.10's argparse lacks a backported fix that leads to 3.10 alone having '=foo'."
        )

    args = parse(Args, "-fn=foo", backend=backend)
    assert args == Args(flag=True, name="foo")
