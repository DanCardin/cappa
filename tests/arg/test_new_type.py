from __future__ import annotations

from dataclasses import dataclass
from typing import NewType

import pytest

import cappa
from tests.utils import Backend, backends, parse

UserId = NewType("UserId", int)
AdminId = NewType("AdminId", UserId)
Name = NewType("Name", str)


@backends
def test_new_type(backend: Backend):
    @dataclass
    class ArgTest:
        admin: AdminId
        name: Name | None = None

    test = parse(ArgTest, "1", "bob", backend=backend)
    assert test == ArgTest(AdminId(UserId(1)), Name("bob"))

    test = parse(ArgTest, "1", backend=backend)
    assert test == ArgTest(AdminId(UserId(1)), None)


@backends
def test_new_type_items(backend: Backend):
    @dataclass
    class ArgTest:
        user: tuple[UserId, Name]
        members: list[UserId]

    test = parse(ArgTest, "1", "bob", "2", "3", backend=backend)
    assert test == ArgTest((UserId(1), Name("bob")), [UserId(2), UserId(3)])


@backends
def test_new_type_invalid_value(backend: Backend):
    @dataclass
    class ArgTest:
        user: UserId

    with pytest.raises(cappa.Exit) as e:
        parse(ArgTest, "bob", backend=backend)

    assert e.value.code == 2
    assert "invalid literal for int()" in str(e.value.message)
