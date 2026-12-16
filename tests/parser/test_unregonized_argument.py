from __future__ import annotations

from dataclasses import dataclass

import pytest

import cappa
from tests.utils import Backend, backends, parse


@backends
def test_unrecognized_post_dash_arg(backend: Backend):
    @dataclass
    class Args:
        foo: str
        raw: str | None = None

    with pytest.raises(cappa.Exit) as e:
        parse(Args, "foovalue", "raw", "raw2", backend=backend)

    assert e.value.code == 2
    assert "unrecognized arguments: raw2" in str(e.value.message).lower()
