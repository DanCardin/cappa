from __future__ import annotations

from dataclasses import dataclass
from typing import Annotated

import pytest

import cappa
from tests.utils import Backend, backends, parse


@dataclass
class RequiredMissingOne:
    foo: Annotated[str | None, cappa.Arg(long=True)] = None


@dataclass
class RequiredMissing:
    subcommand: Annotated[RequiredMissingOne, cappa.Subcommand]


@backends
def test_required_missing(backend: Backend):
    with pytest.raises(cappa.Exit) as e:
        parse(RequiredMissing, backend=backend)
    assert isinstance(e.value.message, str)

    message = e.value.message.lower()
    if backend:
        assert "the following arguments are required: {required-missing-one}" in message
    else:
        assert (
            "a command is required: {[cappa.subcommand]required-missing-one[/cappa.subcommand]}"
            in message
        )


@dataclass
class RequiredProvidedOne:
    foo: Annotated[str | None, cappa.Arg(long=True)] = None


@dataclass
class RequiredProvidedTwo:
    bar: Annotated[str | None, cappa.Arg(long=True)] = None


@dataclass
class RequiredProvided:
    subcommand: Annotated[RequiredProvidedOne | RequiredProvidedTwo, cappa.Subcommand()]


@backends
def test_required_provided(backend: Backend):
    test = parse(
        RequiredProvided, "required-provided-one", "--foo", "foo", backend=backend
    )
    assert isinstance(test.subcommand, RequiredProvidedOne)
    assert test.subcommand.foo == "foo"

    test = parse(RequiredProvided, "required-provided-two", backend=backend)
    assert isinstance(test.subcommand, RequiredProvidedTwo)
    assert test.subcommand.bar is None

    test = parse(
        RequiredProvided, "required-provided-two", "--bar", "bar", backend=backend
    )
    assert isinstance(test.subcommand, RequiredProvidedTwo)
    assert test.subcommand.bar == "bar"


@cappa.command(name="one")
@dataclass
class NamedSubcommandOne:
    pass


@dataclass
class NamedSubcommand:
    subcommand: Annotated[NamedSubcommandOne, cappa.Subcommand()]


@backends
def test_named_subcommand(backend: Backend):
    test = parse(NamedSubcommand, "one", backend=backend)
    assert isinstance(test.subcommand, NamedSubcommandOne)
