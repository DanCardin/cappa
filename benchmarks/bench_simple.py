from __future__ import annotations

from dataclasses import dataclass

import cappa
from cappa import argparse as cappa_argparse


@dataclass
class Cmd:
    name: str

    def __call__(self) -> str:
        return self.name


def test_bench_parse(benchmark):
    benchmark(cappa.parse, Cmd, argv=["hello"])


def test_bench_invoke(benchmark):
    benchmark(cappa.invoke, Cmd, argv=["hello"])


def test_bench_parse_argparse(benchmark):
    benchmark(cappa.parse, Cmd, argv=["hello"], backend=cappa_argparse.backend)
