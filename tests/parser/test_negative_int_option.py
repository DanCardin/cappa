from __future__ import annotations

from dataclasses import dataclass
from typing import Annotated

import pytest

import cappa
from tests.utils import Backend, backends, parse


@backends
def test_negative_int_option(backend: Backend):
    @dataclass
    class Args:
        count: Annotated[int, cappa.Arg(long=True)]

    result = parse(Args, "--count", "-5", backend=backend)
    assert result == Args(count=-5)


@backends
def test_negative_float_option(backend: Backend):
    @dataclass
    class Args:
        value: Annotated[float, cappa.Arg(long=True)]

    result = parse(Args, "--value", "-3.14", backend=backend)
    assert result == Args(value=-3.14)


@pytest.mark.parametrize("value", ["-1e5", "-1.5e-3", "-.5E+2"])
def test_negative_scientific_option(value: str):
    @dataclass
    class Args:
        value: Annotated[float, cappa.Arg(long=True, short=True)]

    assert parse(Args, "--value", value) == Args(value=float(value))
    assert parse(Args, "-v", value) == Args(value=float(value))


@backends
def test_negative_int_short_option(backend: Backend):
    @dataclass
    class Args:
        count: Annotated[int, cappa.Arg(short=True)]

    result = parse(Args, "-c", "-10", backend=backend)
    assert result == Args(count=-10)
