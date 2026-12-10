from __future__ import annotations

from dataclasses import dataclass

from typing_extensions import Annotated

import cappa


@dataclass
class Cmd:
    name: str
    """The resource name to process."""
    count: Annotated[int, cappa.Arg(long=True)] = 0
    """How many times to repeat the operation."""
    verbose: bool = False
    """Emit verbose logging."""
    output: Annotated[str, cappa.Arg(long=True)] = "stdout"
    """Destination path for output."""
    fmt: Annotated[str, cappa.Arg(long=True)] = "text"
    """Output format (text, json, csv)."""
    timeout: Annotated[float, cappa.Arg(long=True)] = 30.0
    """Per-operation timeout in seconds."""
    retries: Annotated[int, cappa.Arg(long=True)] = 3
    """Retry attempts on transient failure."""
    dry_run: bool = False
    """Validate without applying changes."""


_ARGV = ["myname", "--count", "5", "--verbose"]


def test_bench_parse(benchmark):
    benchmark(cappa.parse, Cmd, argv=_ARGV)


def test_bench_help(benchmark):
    """Help generation triggers attribute docstring inspection via AST."""

    def _help():
        try:
            cappa.parse(Cmd, argv=["--help"])
        except (SystemExit, cappa.Exit):
            pass

    benchmark(_help)
