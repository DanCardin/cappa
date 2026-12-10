from __future__ import annotations

from dataclasses import dataclass

from typing_extensions import Annotated

import cappa
from cappa import argparse as cappa_argparse


@dataclass
class Cmd:
    name: str
    count: Annotated[int, cappa.Arg(long=True)] = 0
    verbose: bool = False
    output: Annotated[str, cappa.Arg(long=True)] = "stdout"
    fmt: Annotated[str, cappa.Arg(long=True)] = "text"
    timeout: Annotated[float, cappa.Arg(long=True)] = 30.0
    retries: Annotated[int, cappa.Arg(long=True)] = 3
    dry_run: bool = False


_ARGV = ["myname", "--count", "5", "--verbose", "--fmt", "json", "--timeout", "60.0"]


def test_bench_parse(benchmark):
    benchmark(cappa.parse, Cmd, argv=_ARGV)


def test_bench_parse_argparse(benchmark):
    benchmark(cappa.parse, Cmd, argv=_ARGV, backend=cappa_argparse.backend)
