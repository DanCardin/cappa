from __future__ import annotations

from dataclasses import dataclass
from typing import Annotated

import pytest

import cappa
from tests.utils import Backend, backends, parse


@backends
def test_arg_name_disallowed(backend: Backend):
    @dataclass
    class ArgTest:
        bad: Annotated[bool, cappa.Arg(field_name="oops")] = False

    with pytest.raises(
        ValueError, match="Arg 'name' cannot be set when using automatic inference."
    ):
        parse(ArgTest, backend=backend)
