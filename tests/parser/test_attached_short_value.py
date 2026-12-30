from __future__ import annotations

from dataclasses import dataclass
from typing import Annotated

import pytest

import cappa
from tests.utils import Backend, backends, parse


@dataclass
class Args:
    pos: str | None = None
    verbose: Annotated[bool, cappa.Arg(short="-v")] = False
    define: Annotated[str | None, cappa.Arg(short="-D")] = None


@backends
@pytest.mark.parametrize(
    ("arg", "expected"),
    [
        ("-Dkey=value", Args(define="key=value")),
        ("-Dkey=", Args(define="key=")),
        ("-Dkey=a=b", Args(define="key=a=b")),
        ("-vDkey=value", Args(verbose=True, define="key=value")),
        ("-D=value", Args(define="value")),
    ],
)
def test_attached_value_containing_equals(backend: Backend, arg: str, expected: Args):
    assert parse(Args, arg, backend=backend) == expected
