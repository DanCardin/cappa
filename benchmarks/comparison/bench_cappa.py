from __future__ import annotations

import os
import subprocess
import sys
from dataclasses import dataclass
from pathlib import Path
from typing import Optional, Tuple, Union

import pytest
from rich.console import Console as _Console
from typing_extensions import Annotated

import cappa
from cappa.output import theme as _cappa_theme

from benchmarks.comparison._shape import ARGV_CLONE, ARGV_COMMIT, ARGV_HELP, ARGV_LOG, ARGV_STATUS


@dataclass
class Init:
    path: Annotated[Optional[str], cappa.Arg(default=None)] = None
    bare: bool = False
    branch: Annotated[Optional[str], cappa.Arg(short="-b", long=True)] = None
    template: Annotated[Optional[str], cappa.Arg(long=True)] = None


@dataclass
class Clone:
    url: str
    path: Annotated[Optional[str], cappa.Arg(default=None)] = None
    branch: Annotated[Optional[str], cappa.Arg(short="-b", long=True)] = None
    depth: Annotated[Optional[int], cappa.Arg(long=True)] = None
    recurse_submodules: bool = False
    no_tags: bool = False
    shallow_since: Annotated[Optional[str], cappa.Arg(long=True)] = None


@dataclass
class Add:
    files: Annotated[Tuple[str, ...], cappa.Arg(default=())]
    all: Annotated[bool, cappa.Arg(short="-A", long=True)] = False  # noqa: A003
    update: Annotated[bool, cappa.Arg(short="-u", long=True)] = False
    force: Annotated[bool, cappa.Arg(short="-f", long=True)] = False
    patch: Annotated[bool, cappa.Arg(short="-p", long=True)] = False


@dataclass
class Commit:
    message: Annotated[Optional[str], cappa.Arg(short="-m", long=True)] = None
    amend: bool = False
    no_edit: bool = False
    author: Annotated[Optional[str], cappa.Arg(long=True)] = None
    allow_empty: bool = False
    file: Annotated[Optional[str], cappa.Arg(short="-F", long=True)] = None


@dataclass
class Push:
    remote: Annotated[Optional[str], cappa.Arg(default=None)] = None
    refspec: Annotated[Optional[str], cappa.Arg(default=None)] = None
    force: Annotated[bool, cappa.Arg(short="-f", long=True)] = False
    tags: bool = False
    set_upstream: Annotated[bool, cappa.Arg(short="-u", long=True)] = False
    dry_run: Annotated[bool, cappa.Arg(short="-n", long=True)] = False
    all: bool = False  # noqa: A003


@dataclass
class Pull:
    remote: Annotated[Optional[str], cappa.Arg(default=None)] = None
    refspec: Annotated[Optional[str], cappa.Arg(default=None)] = None
    rebase: bool = False
    ff_only: bool = False
    no_commit: bool = False


@dataclass
class Status:
    pathspec: Annotated[Tuple[str, ...], cappa.Arg(default=())]
    short: Annotated[bool, cappa.Arg(short="-s", long=True)] = False
    branch: Annotated[bool, cappa.Arg(short="-b", long=True)] = False
    porcelain: bool = False


@dataclass
class Log:
    paths: Annotated[Tuple[str, ...], cappa.Arg(default=())]
    oneline: bool = False
    graph: bool = False
    all: bool = False  # noqa: A003
    max_count: Annotated[Optional[int], cappa.Arg(short="-n", long=True)] = None
    author: Annotated[Optional[str], cappa.Arg(long=True)] = None
    since: Annotated[Optional[str], cappa.Arg(long=True)] = None
    until: Annotated[Optional[str], cappa.Arg(long=True)] = None


@dataclass
class Diff:
    args: Annotated[Tuple[str, ...], cappa.Arg(default=())]
    staged: bool = False
    stat: bool = False
    name_only: bool = False


@dataclass
class Checkout:
    treeish: str
    track: bool = False
    detach: bool = False
    branch: Annotated[Optional[str], cappa.Arg(short="-b", long=True)] = None


@dataclass
class Vcs:
    verbose: bool = False
    config: Annotated[Optional[str], cappa.Arg(short="-c", long=True)] = None
    work_tree: Annotated[Optional[str], cappa.Arg(long=True)] = None
    sub: Annotated[
        Union[Init, Clone, Add, Commit, Push, Pull, Status, Log, Diff, Checkout, None],
        cappa.Subcommand,
    ] = None


_command = cappa.collect(Vcs)
_output = cappa.Output()

_devnull_file = open(os.devnull, "w")
_silent_output = cappa.Output(
    output_console=_Console(file=_devnull_file, no_color=True, theme=_cappa_theme),
    error_console=_Console(file=_devnull_file, no_color=True, theme=_cappa_theme),
)

_E2E_SCRIPT = Path(__file__).parent / "_e2e" / "cappa_script.py"


def _run(argv):
    return cappa.parse(Vcs, argv=argv)


def _run_prebuilt(argv):
    result = _command.parse_command(argv=argv, backend=cappa.backend, output=_output)
    return result.instance.call(output=result.output, managed=False)


def _run_help_prebuilt():
    try:
        _command.parse_command(argv=["--help"], backend=cappa.backend, output=_silent_output)
    except SystemExit:
        pass


def _run_e2e(argv, rich=False):
    env = {**os.environ, "BENCH_RICH": "1"} if rich else None
    subprocess.run([sys.executable, str(_E2E_SCRIPT), *argv], check=True, capture_output=True, env=env)


@pytest.mark.parametrize(
    "invoke",
    [
        pytest.param(lambda: _run(ARGV_STATUS), id="cappa-cold"),
        pytest.param(lambda: _run_prebuilt(ARGV_STATUS), id="cappa-warm"),
        pytest.param(lambda: _run_e2e(ARGV_STATUS), id="cappa-e2e"),
    ],
)
def test_bench_status(benchmark, invoke):
    benchmark(invoke)


@pytest.mark.parametrize(
    "invoke",
    [
        pytest.param(lambda: _run(ARGV_COMMIT), id="cappa-cold"),
        pytest.param(lambda: _run_prebuilt(ARGV_COMMIT), id="cappa-warm"),
        pytest.param(lambda: _run_e2e(ARGV_COMMIT), id="cappa-e2e"),
    ],
)
def test_bench_commit(benchmark, invoke):
    benchmark(invoke)


@pytest.mark.parametrize(
    "invoke",
    [
        pytest.param(lambda: _run(ARGV_LOG), id="cappa-cold"),
        pytest.param(lambda: _run_prebuilt(ARGV_LOG), id="cappa-warm"),
        pytest.param(lambda: _run_e2e(ARGV_LOG), id="cappa-e2e"),
    ],
)
def test_bench_log(benchmark, invoke):
    benchmark(invoke)


@pytest.mark.parametrize(
    "invoke",
    [
        pytest.param(lambda: _run(ARGV_CLONE), id="cappa-cold"),
        pytest.param(lambda: _run_prebuilt(ARGV_CLONE), id="cappa-warm"),
        pytest.param(lambda: _run_e2e(ARGV_CLONE), id="cappa-e2e"),
    ],
)
def test_bench_clone(benchmark, invoke):
    benchmark(invoke)


@pytest.mark.parametrize(
    "invoke",
    [
        pytest.param(lambda: _run_help_prebuilt(), id="cappa-warm"),
        pytest.param(lambda: _run_e2e(ARGV_HELP), id="cappa-e2e"),
    ],
)
def test_bench_help(benchmark, invoke):
    benchmark(invoke)
