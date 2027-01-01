from __future__ import annotations

import enum
from dataclasses import dataclass

import pytest

import cappa
from tests.utils import Backend, backends, parse


class Options(enum.Enum):
    one = "one"
    two = "two"
    three = "three"


@dataclass
class ArgTest:
    options: Options


@backends
def test_valid(backend: Backend):
    test = parse(ArgTest, "two", backend=backend)
    assert test.options is Options.two


@backends
def test_invalid(backend: Backend):
    with pytest.raises(cappa.Exit) as e:
        parse(ArgTest, "thename", backend=backend)

    message = str(e.value.message).lower()
    assert "invalid choice: 'thename' (choose from 'one', 'two', 'three')" in message


class Level(enum.IntEnum):
    low = 1
    high = 2


@backends
def test_int_enum(backend: Backend):
    @dataclass
    class Args:
        level: Level

    assert parse(Args, "2", backend=backend).level is Level.high
    with pytest.raises(cappa.Exit) as exc:
        parse(Args, "3", backend=backend)
    assert "choose from 1, 2" in str(exc.value.message)


class Mixed(enum.Enum):
    one = 1
    two = 2
    text = "2"


@backends
def test_enum_prefers_exact_value(backend: Backend):
    @dataclass
    class Args:
        option: Mixed

    assert parse(Args, "1", backend=backend).option is Mixed.one
    assert parse(Args, "2", backend=backend).option is Mixed.text
