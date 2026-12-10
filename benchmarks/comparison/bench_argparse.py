from __future__ import annotations

import argparse
import contextlib
import os
import subprocess
import sys
from pathlib import Path

import pytest
from rich_argparse import RichHelpFormatter

from benchmarks.comparison._shape import ARGV_CLONE, ARGV_COMMIT, ARGV_HELP, ARGV_LOG, ARGV_STATUS


def _build_parser(formatter_class: type[argparse.HelpFormatter] = argparse.HelpFormatter) -> argparse.ArgumentParser:
    p = argparse.ArgumentParser(prog="vcs", formatter_class=formatter_class)
    p.add_argument("--verbose", "-v", action="store_true")
    p.add_argument("--config", "-c")
    p.add_argument("--work-tree")
    subs = p.add_subparsers(dest="subcommand")

    init_p = subs.add_parser("init", formatter_class=formatter_class)
    init_p.add_argument("path", nargs="?")
    init_p.add_argument("--bare", action="store_true")
    init_p.add_argument("--branch", "-b")
    init_p.add_argument("--template")

    clone_p = subs.add_parser("clone", formatter_class=formatter_class)
    clone_p.add_argument("url")
    clone_p.add_argument("path", nargs="?")
    clone_p.add_argument("--branch", "-b")
    clone_p.add_argument("--depth", type=int)
    clone_p.add_argument("--recurse-submodules", action="store_true")
    clone_p.add_argument("--no-tags", action="store_true")
    clone_p.add_argument("--shallow-since")

    add_p = subs.add_parser("add", formatter_class=formatter_class)
    add_p.add_argument("files", nargs="+")
    add_p.add_argument("--all", "-A", action="store_true")
    add_p.add_argument("--update", "-u", action="store_true")
    add_p.add_argument("--force", "-f", action="store_true")
    add_p.add_argument("--patch", "-p", action="store_true")

    commit_p = subs.add_parser("commit", formatter_class=formatter_class)
    commit_p.add_argument("--message", "-m")
    commit_p.add_argument("--amend", action="store_true")
    commit_p.add_argument("--no-edit", action="store_true")
    commit_p.add_argument("--author")
    commit_p.add_argument("--allow-empty", action="store_true")
    commit_p.add_argument("--file", "-F")

    push_p = subs.add_parser("push", formatter_class=formatter_class)
    push_p.add_argument("remote", nargs="?", default="origin")
    push_p.add_argument("refspec", nargs="?")
    push_p.add_argument("--force", "-f", action="store_true")
    push_p.add_argument("--tags", action="store_true")
    push_p.add_argument("--set-upstream", "-u", action="store_true")
    push_p.add_argument("--dry-run", "-n", action="store_true")
    push_p.add_argument("--all", action="store_true")

    pull_p = subs.add_parser("pull", formatter_class=formatter_class)
    pull_p.add_argument("remote", nargs="?")
    pull_p.add_argument("refspec", nargs="?")
    pull_p.add_argument("--rebase", action="store_true")
    pull_p.add_argument("--ff-only", action="store_true")
    pull_p.add_argument("--no-commit", action="store_true")

    status_p = subs.add_parser("status", formatter_class=formatter_class)
    status_p.add_argument("pathspec", nargs="*")
    status_p.add_argument("--short", "-s", action="store_true")
    status_p.add_argument("--branch", "-b", action="store_true")
    status_p.add_argument("--porcelain", action="store_true")

    log_p = subs.add_parser("log", formatter_class=formatter_class)
    log_p.add_argument("paths", nargs="*")
    log_p.add_argument("--oneline", action="store_true")
    log_p.add_argument("--graph", action="store_true")
    log_p.add_argument("--all", action="store_true")
    log_p.add_argument("--max-count", "-n", type=int)
    log_p.add_argument("--author")
    log_p.add_argument("--since")
    log_p.add_argument("--until")

    diff_p = subs.add_parser("diff", formatter_class=formatter_class)
    diff_p.add_argument("args", nargs="*")
    diff_p.add_argument("--staged", "--cached", action="store_true")
    diff_p.add_argument("--stat", action="store_true")
    diff_p.add_argument("--name-only", action="store_true")

    checkout_p = subs.add_parser("checkout", formatter_class=formatter_class)
    checkout_p.add_argument("treeish")
    checkout_p.add_argument("--track", action="store_true")
    checkout_p.add_argument("--detach", action="store_true")
    checkout_p.add_argument("--branch", "-b")

    return p


_parser = _build_parser()
_rich_parser = _build_parser(RichHelpFormatter)
_devnull = open(os.devnull, "w")

_E2E_SCRIPT = Path(__file__).parent / "_e2e" / "argparse_script.py"


def _run_e2e(argv, rich=False):
    env = {**os.environ, "BENCH_RICH": "1"} if rich else None
    subprocess.run([sys.executable, str(_E2E_SCRIPT), *argv], check=True, capture_output=True, env=env)


@pytest.mark.parametrize(
    "invoke",
    [
        pytest.param(lambda: _parser.parse_args(ARGV_STATUS), id="argparse-warm"),
        pytest.param(lambda: _build_parser().parse_args(ARGV_STATUS), id="argparse-cold"),
        pytest.param(lambda: _run_e2e(ARGV_STATUS), id="argparse-e2e"),
        pytest.param(lambda: _run_e2e(ARGV_STATUS, rich=True), id="argparse-rich-e2e"),
    ],
)
def test_bench_status(benchmark, invoke):
    benchmark(invoke)


@pytest.mark.parametrize(
    "invoke",
    [
        pytest.param(lambda: _parser.parse_args(ARGV_COMMIT), id="argparse-warm"),
        pytest.param(lambda: _build_parser().parse_args(ARGV_COMMIT), id="argparse-cold"),
        pytest.param(lambda: _run_e2e(ARGV_COMMIT), id="argparse-e2e"),
        pytest.param(lambda: _run_e2e(ARGV_COMMIT, rich=True), id="argparse-rich-e2e"),
    ],
)
def test_bench_commit(benchmark, invoke):
    benchmark(invoke)


@pytest.mark.parametrize(
    "invoke",
    [
        pytest.param(lambda: _parser.parse_args(ARGV_LOG), id="argparse-warm"),
        pytest.param(lambda: _build_parser().parse_args(ARGV_LOG), id="argparse-cold"),
        pytest.param(lambda: _run_e2e(ARGV_LOG), id="argparse-e2e"),
        pytest.param(lambda: _run_e2e(ARGV_LOG, rich=True), id="argparse-rich-e2e"),
    ],
)
def test_bench_log(benchmark, invoke):
    benchmark(invoke)


@pytest.mark.parametrize(
    "invoke",
    [
        pytest.param(lambda: _parser.parse_args(ARGV_CLONE), id="argparse-warm"),
        pytest.param(lambda: _build_parser().parse_args(ARGV_CLONE), id="argparse-cold"),
        pytest.param(lambda: _run_e2e(ARGV_CLONE), id="argparse-e2e"),
        pytest.param(lambda: _run_e2e(ARGV_CLONE, rich=True), id="argparse-rich-e2e"),
    ],
)
def test_bench_clone(benchmark, invoke):
    benchmark(invoke)


def _help_argparse(parser=_parser):
    with contextlib.redirect_stdout(_devnull), contextlib.redirect_stderr(_devnull):
        try:
            parser.parse_args(["--help"])
        except SystemExit:
            pass


@pytest.mark.parametrize(
    "invoke",
    [
        pytest.param(_help_argparse, id="argparse-warm"),
        pytest.param(lambda: _help_argparse(_rich_parser), id="argparse-rich-warm"),
        pytest.param(lambda: _run_e2e(ARGV_HELP), id="argparse-e2e"),
        pytest.param(lambda: _run_e2e(ARGV_HELP, rich=True), id="argparse-rich-e2e"),
    ],
)
def test_bench_help(benchmark, invoke):
    benchmark(invoke)
