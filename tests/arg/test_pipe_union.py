from __future__ import annotations

from dataclasses import dataclass
from typing import Literal

from tests.utils import Backend, backends, parse


@backends
def test_valid(backend: Backend):
    @dataclass
    class ArgTest:
        name: Literal["one"] | Literal["two"] | Literal["three"] | Literal[4]

    test = parse(ArgTest, "two", backend=backend)
    assert test.name == "two"
