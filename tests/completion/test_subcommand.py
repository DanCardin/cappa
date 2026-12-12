from __future__ import annotations

from dataclasses import dataclass
from typing import Union

from typing_extensions import Annotated

import cappa
from tests.utils import parse_completion


@dataclass
class Foo: ...


@dataclass
class Bar:
    nested_opt: Annotated[str, cappa.Arg(long=True)]


@dataclass
class Args:
    value: cappa.Subcommands[Union[Foo, Bar]]


def test_subcommand_name_no_partial():
    result = parse_completion(Args, "")
    assert result == "foo:\nbar:"


def test_subcommand_name_with_partial():
    result = parse_completion(Args, "f")
    assert result
    assert result == "foo:"


def test_subcommand_args():
    result = parse_completion(Args, "bar", "--n")
    assert result
    assert result == "--nested-opt:<nested_opt>"


@cappa.command(help="Check things.", aliases=["verify"])
@dataclass
class Check: ...


@cappa.command(help="Serve things.\n\nAt length.")
@dataclass
class Serve: ...


@dataclass
class HelpfulArgs:
    value: cappa.Subcommands[Union[Check, Serve]]


def test_subcommand_help_is_the_description():
    result = parse_completion(HelpfulArgs, "")
    assert result == (
        "check:Check things.\nverify:Check things.\nserve:Serve things. At length."
    )


def test_subcommand_alias_matches_partial():
    result = parse_completion(HelpfulArgs, "ver")
    assert result == "verify:Check things."
