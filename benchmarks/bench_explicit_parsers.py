from __future__ import annotations

from dataclasses import dataclass

from typing_extensions import Annotated

import cappa
from cappa import argparse as cappa_argparse


def _parse_range(value: str) -> tuple[int, int]:
    lo, hi = value.split("-", 1)
    return int(lo), int(hi)


def _parse_csv(value: str) -> list[str]:
    return [v.strip() for v in value.split(",")]


@dataclass
class Cmd:
    name: str
    span: Annotated[tuple[int, int], cappa.Arg(long=True, parse=_parse_range)] = (0, 10)
    tags: Annotated[list[str], cappa.Arg(long=True, parse=_parse_csv)] = ()  # type: ignore[assignment]


_ARGV = ["myname", "--span", "5-20", "--tags", "foo,bar,baz"]


def test_bench_parse(benchmark):
    benchmark(cappa.parse, Cmd, argv=_ARGV)


def test_bench_parse_argparse(benchmark):
    benchmark(cappa.parse, Cmd, argv=_ARGV, backend=cappa_argparse.backend)
