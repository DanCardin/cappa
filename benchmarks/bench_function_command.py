from __future__ import annotations

from typing_extensions import Annotated

import cappa
from cappa import argparse as cappa_argparse


def cmd(
    name: str,
    count: Annotated[int, cappa.Arg(long=True)] = 0,
    verbose: bool = False,
) -> str:
    return name


_ARGV = ["hello", "--count", "3", "--verbose"]


def test_bench_invoke(benchmark):
    benchmark(cappa.invoke, cmd, argv=_ARGV)


def test_bench_invoke_argparse(benchmark):
    benchmark(cappa.invoke, cmd, argv=_ARGV, backend=cappa_argparse.backend)
