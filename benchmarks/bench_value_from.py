from __future__ import annotations

from dataclasses import dataclass

from typing_extensions import Annotated

import cappa
from cappa import ValueFrom


def _compute_count() -> int:
    return 42


def _compute_label() -> str:
    return "auto"


@dataclass
class Cmd:
    name: str
    count: Annotated[int, cappa.Arg(long=True, default=ValueFrom(_compute_count))] = 0
    label: Annotated[str, cappa.Arg(long=True, default=ValueFrom(_compute_label))] = ""


# Defaults not exercised: ValueFrom not called.
_ARGV_WITH_VALUES = ["myname", "--count", "5", "--label", "custom"]
# Defaults exercised: ValueFrom functions called at parse time.
_ARGV_USE_DEFAULTS = ["myname"]


def test_bench_parse_explicit(benchmark):
    """CLI values provided; ValueFrom defaults not evaluated."""
    benchmark(cappa.parse, Cmd, argv=_ARGV_WITH_VALUES)


def test_bench_parse_value_from(benchmark):
    """No CLI values; ValueFrom functions called to compute defaults."""
    benchmark(cappa.parse, Cmd, argv=_ARGV_USE_DEFAULTS)
