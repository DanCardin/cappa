from __future__ import annotations

import contextlib
import os
import subprocess
import sys
from pathlib import Path

import pytest

from benchmarks.comparison._cyclopts_app import build_app
from benchmarks.comparison._shape import (
    ARGV_CLONE,
    ARGV_COMMIT,
    ARGV_HELP,
    ARGV_LOG,
    ARGV_STATUS,
)

_app = build_app()
_devnull = open(os.devnull, "w")

_E2E_SCRIPT = Path(__file__).parent / "_e2e" / "cyclopts_script.py"


def _run_e2e(argv):
    subprocess.run(
        [sys.executable, str(_E2E_SCRIPT), *argv], check=True, capture_output=True
    )


@pytest.mark.parametrize(
    "invoke",
    [
        pytest.param(
            lambda: _app.meta(ARGV_STATUS, exit_on_error=False), id="cyclopts-warm"
        ),
        pytest.param(
            lambda: build_app().meta(ARGV_STATUS, exit_on_error=False),
            id="cyclopts-cold",
        ),
        pytest.param(lambda: _run_e2e(ARGV_STATUS), id="cyclopts-e2e"),
    ],
)
def test_bench_status(benchmark, invoke):
    benchmark(invoke)


@pytest.mark.parametrize(
    "invoke",
    [
        pytest.param(
            lambda: _app.meta(ARGV_COMMIT, exit_on_error=False), id="cyclopts-warm"
        ),
        pytest.param(
            lambda: build_app().meta(ARGV_COMMIT, exit_on_error=False),
            id="cyclopts-cold",
        ),
        pytest.param(lambda: _run_e2e(ARGV_COMMIT), id="cyclopts-e2e"),
    ],
)
def test_bench_commit(benchmark, invoke):
    benchmark(invoke)


@pytest.mark.parametrize(
    "invoke",
    [
        pytest.param(
            lambda: _app.meta(ARGV_LOG, exit_on_error=False), id="cyclopts-warm"
        ),
        pytest.param(
            lambda: build_app().meta(ARGV_LOG, exit_on_error=False), id="cyclopts-cold"
        ),
        pytest.param(lambda: _run_e2e(ARGV_LOG), id="cyclopts-e2e"),
    ],
)
def test_bench_log(benchmark, invoke):
    benchmark(invoke)


@pytest.mark.parametrize(
    "invoke",
    [
        pytest.param(
            lambda: _app.meta(ARGV_CLONE, exit_on_error=False), id="cyclopts-warm"
        ),
        pytest.param(
            lambda: build_app().meta(ARGV_CLONE, exit_on_error=False),
            id="cyclopts-cold",
        ),
        pytest.param(lambda: _run_e2e(ARGV_CLONE), id="cyclopts-e2e"),
    ],
)
def test_bench_clone(benchmark, invoke):
    benchmark(invoke)


def _help_cyclopts():
    with contextlib.redirect_stdout(_devnull), contextlib.redirect_stderr(_devnull):
        try:
            _app.meta(["--help"])
        except SystemExit:
            pass


@pytest.mark.parametrize(
    "invoke",
    [
        pytest.param(_help_cyclopts, id="cyclopts-warm"),
        pytest.param(lambda: _run_e2e(ARGV_HELP), id="cyclopts-e2e"),
    ],
)
def test_bench_help(benchmark, invoke):
    benchmark(invoke)
