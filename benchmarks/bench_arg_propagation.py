from __future__ import annotations

from dataclasses import dataclass
from typing import Union

from typing_extensions import Annotated

import cappa


@dataclass
class SubA:
    value: str


@dataclass
class SubB:
    label: str = "default"


@dataclass
class Cmd:
    # These args propagate down into subcommands so they can appear before or
    # after the subcommand name on the CLI.
    verbose: Annotated[bool, cappa.Arg(long=True, propagate=True)] = False
    log_level: Annotated[str, cappa.Arg(long=True, propagate=True)] = "info"
    sub: Annotated[Union[SubA, SubB, None], cappa.Subcommand] = None


_ARGV_NO_SUB = ["--verbose", "--log-level", "debug"]
_ARGV_WITH_SUB = ["sub-a", "--verbose", "--log-level", "debug", "myvalue"]


def test_bench_parse_no_sub(benchmark):
    benchmark(cappa.parse, Cmd, argv=_ARGV_NO_SUB)


def test_bench_parse_with_sub(benchmark):
    """Propagated args resolved after subcommand dispatch."""
    benchmark(cappa.parse, Cmd, argv=_ARGV_WITH_SUB)
