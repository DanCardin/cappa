from __future__ import annotations

from dataclasses import dataclass

from typing_extensions import Annotated

import cappa


@dataclass
class StyleOptions:
    color: Annotated[str, cappa.Arg(long=True)] = "red"
    size: Annotated[int, cappa.Arg(long=True)] = 12
    bold: bool = False


@dataclass
class LayoutOptions:
    width: Annotated[int, cappa.Arg(long=True)] = 80
    height: Annotated[int, cappa.Arg(long=True)] = 24
    margin: Annotated[int, cappa.Arg(long=True)] = 0


@dataclass
class Cmd:
    name: str
    style: cappa.Destructured[StyleOptions]
    layout: cappa.Destructured[LayoutOptions]


_ARGV_DEFAULTS = ["myname"]
_ARGV_FULL = ["myname", "--color", "blue", "--size", "14", "--bold", "--width", "100", "--height", "50"]


def test_bench_parse_defaults(benchmark):
    """All destructured fields resolved from defaults."""
    benchmark(cappa.parse, Cmd, argv=_ARGV_DEFAULTS)


def test_bench_parse_full(benchmark):
    """All destructured fields provided on CLI."""
    benchmark(cappa.parse, Cmd, argv=_ARGV_FULL)
