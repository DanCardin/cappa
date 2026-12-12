from __future__ import annotations

from dataclasses import dataclass

from typing_extensions import Annotated

import cappa


@dataclass
class Cmd:
    """Process a named resource.

    Args:
        name: The resource name to process.
        count: How many times to repeat the operation.
        verbose: Emit verbose logging.
        output: Destination path for output.
        fmt: Output format (text, json, csv).
        timeout: Per-operation timeout in seconds.
        retries: Retry attempts on transient failure.
        dry_run: Validate without applying changes.
    """

    name: str
    count: Annotated[int, cappa.Arg(long=True)] = 0
    verbose: bool = False
    output: Annotated[str, cappa.Arg(long=True)] = "stdout"
    fmt: Annotated[str, cappa.Arg(long=True)] = "text"
    timeout: Annotated[float, cappa.Arg(long=True)] = 30.0
    retries: Annotated[int, cappa.Arg(long=True)] = 3
    dry_run: bool = False


_ARGV = ["myname", "--count", "5", "--verbose"]


def test_bench_parse(benchmark):
    benchmark(cappa.parse, Cmd, argv=_ARGV)


def test_bench_help(benchmark):
    """Help generation triggers docstring parsing via docstring-parser."""

    def _help():
        try:
            cappa.parse(Cmd, argv=["--help"])
        except (SystemExit, cappa.Exit):
            pass

    benchmark(_help)
