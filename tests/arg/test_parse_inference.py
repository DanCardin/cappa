from __future__ import annotations

import json
from dataclasses import dataclass

from typing_extensions import Annotated

import cappa
from tests.utils import Backend, backends, parse


@dataclass
class Args:
    numbers: Annotated[str, cappa.Arg(parse=int, parse_inference=False)]


@backends
def test_disable_default_parser(backend: Backend):
    test = parse(Args, "1", backend=backend)
    assert test.numbers == 1


@dataclass
class GenericArgs:
    todo: Annotated[dict[str, int], cappa.Arg(parse=json.loads)]


@backends
def test_custom_parse_with_parameterized_generic(backend: Backend):
    test = parse(GenericArgs, '{"foo": 1}', backend=backend)
    assert test.todo == {"foo": 1}
