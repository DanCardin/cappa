from __future__ import annotations

from dataclasses import dataclass
from typing import Annotated

import pytest

import cappa
from tests.utils import Backend, backends, parse


@backends
def test_negative_int_positional(backend: Backend):
    @dataclass
    class Args:
        value: int

    result = parse(Args, "-5", backend=backend)
    assert result == Args(value=-5)


@backends
def test_negative_float_positional(backend: Backend):
    @dataclass
    class Args:
        value: float

    result = parse(Args, "-2.718", backend=backend)
    assert result == Args(value=-2.718)


@pytest.mark.parametrize("value", ["-1e5", "-1.5e-3", "-.5E+2"])
def test_negative_scientific_positional(value: str):
    @dataclass
    class Args:
        value: float

    assert parse(Args, value) == Args(value=float(value))


@pytest.mark.parametrize("value", ["-e5", "-1e", "-1x"])
def test_not_a_negative_number(value: str):
    @dataclass
    class Args:
        value: str

    with pytest.raises(cappa.Exit) as e:
        parse(Args, value)
    assert e.value.message == f"Unrecognized arguments: {value}"


@backends
def test_negative_positional_with_option(backend: Backend):
    @dataclass
    class Args:
        verbose: Annotated[bool, cappa.Arg(short=True, default=False)]
        value: int

    result = parse(Args, "-v", "-42", backend=backend)
    assert result == Args(verbose=True, value=-42)
