from __future__ import annotations

from dataclasses import dataclass
from typing import Union

from typing_extensions import Annotated

import cappa
from cappa import argparse as cappa_argparse


@dataclass
class Leaf:
    value: str
    count: Annotated[int, cappa.Arg(long=True)] = 1


@dataclass
class Mid:
    flag: bool = False
    sub: Annotated[Union[Leaf, None], cappa.Subcommand] = None


@dataclass
class Root:
    verbose: bool = False
    sub: Annotated[Union[Mid, None], cappa.Subcommand] = None


_ARGV_SHALLOW = ["mid"]
_ARGV_DEEP = ["mid", "leaf", "myval", "--count", "3"]


def test_bench_parse_shallow(benchmark):
    """One level of dispatch."""
    benchmark(cappa.parse, Root, argv=_ARGV_SHALLOW)


def test_bench_parse_deep(benchmark):
    """Three levels of dispatch with arg parsing at the leaf."""
    benchmark(cappa.parse, Root, argv=_ARGV_DEEP)


def test_bench_parse_argparse_deep(benchmark):
    benchmark(cappa.parse, Root, argv=_ARGV_DEEP, backend=cappa_argparse.backend)
