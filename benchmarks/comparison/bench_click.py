from __future__ import annotations

import contextlib
import os
import subprocess
import sys
from pathlib import Path
from typing import Optional, Tuple

import click
import pytest
import rich_click

from benchmarks.comparison._shape import ARGV_CLONE, ARGV_COMMIT, ARGV_HELP, ARGV_LOG, ARGV_STATUS


def _build_cli(click=click) -> click.Group:  # noqa: F811
    @click.group()
    @click.option("--verbose", "-v", is_flag=True)
    @click.option("--config", "-c", default=None)
    @click.option("--work-tree", default=None)
    @click.pass_context
    def cli(ctx: click.Context, verbose: bool, config: Optional[str], work_tree: Optional[str]) -> None:
        ctx.ensure_object(dict)

    @cli.command()
    @click.argument("path", required=False, default=None)
    @click.option("--bare", is_flag=True)
    @click.option("--branch", "-b", default=None)
    @click.option("--template", default=None)
    def init(path: Optional[str], bare: bool, branch: Optional[str], template: Optional[str]) -> None:
        pass

    @cli.command()
    @click.argument("url")
    @click.argument("path", required=False, default=None)
    @click.option("--branch", "-b", default=None)
    @click.option("--depth", type=int, default=None)
    @click.option("--recurse-submodules", is_flag=True)
    @click.option("--no-tags", is_flag=True)
    @click.option("--shallow-since", default=None)
    def clone(
        url: str, path: Optional[str], branch: Optional[str], depth: Optional[int],
        recurse_submodules: bool, no_tags: bool, shallow_since: Optional[str],
    ) -> None:
        pass

    @cli.command()
    @click.argument("files", nargs=-1, required=True)
    @click.option("--all", "-A", "all_files", is_flag=True)
    @click.option("--update", "-u", is_flag=True)
    @click.option("--force", "-f", is_flag=True)
    @click.option("--patch", "-p", is_flag=True)
    def add(files: Tuple[str, ...], all_files: bool, update: bool, force: bool, patch: bool) -> None:
        pass

    @cli.command()
    @click.option("--message", "-m", default=None)
    @click.option("--amend", is_flag=True)
    @click.option("--no-edit", is_flag=True)
    @click.option("--author", default=None)
    @click.option("--allow-empty", is_flag=True)
    @click.option("--file", "-F", "file_path", default=None)
    def commit(
        message: Optional[str], amend: bool, no_edit: bool, author: Optional[str],
        allow_empty: bool, file_path: Optional[str],
    ) -> None:
        pass

    @cli.command()
    @click.argument("remote", required=False, default="origin")
    @click.argument("refspec", required=False, default=None)
    @click.option("--force", "-f", is_flag=True)
    @click.option("--tags", is_flag=True)
    @click.option("--set-upstream", "-u", is_flag=True)
    @click.option("--dry-run", "-n", is_flag=True)
    @click.option("--all", "all_refs", is_flag=True)
    def push(
        remote: str, refspec: Optional[str], force: bool, tags: bool,
        set_upstream: bool, dry_run: bool, all_refs: bool,
    ) -> None:
        pass

    @cli.command()
    @click.argument("remote", required=False, default=None)
    @click.argument("refspec", required=False, default=None)
    @click.option("--rebase", is_flag=True)
    @click.option("--ff-only", is_flag=True)
    @click.option("--no-commit", is_flag=True)
    def pull(remote: Optional[str], refspec: Optional[str], rebase: bool, ff_only: bool, no_commit: bool) -> None:
        pass

    @cli.command()
    @click.argument("pathspec", nargs=-1)
    @click.option("--short", "-s", is_flag=True)
    @click.option("--branch", "-b", is_flag=True)
    @click.option("--porcelain", is_flag=True)
    def status(pathspec: Tuple[str, ...], short: bool, branch: bool, porcelain: bool) -> None:
        pass

    @cli.command()
    @click.argument("paths", nargs=-1)
    @click.option("--oneline", is_flag=True)
    @click.option("--graph", is_flag=True)
    @click.option("--all", "all_commits", is_flag=True)
    @click.option("--max-count", "-n", type=int, default=None)
    @click.option("--author", default=None)
    @click.option("--since", default=None)
    @click.option("--until", default=None)
    def log(
        paths: Tuple[str, ...], oneline: bool, graph: bool, all_commits: bool,
        max_count: Optional[int], author: Optional[str], since: Optional[str], until: Optional[str],
    ) -> None:
        pass

    @cli.command()
    @click.argument("args", nargs=-1)
    @click.option("--staged", "--cached", is_flag=True)
    @click.option("--stat", is_flag=True)
    @click.option("--name-only", is_flag=True)
    def diff(args: Tuple[str, ...], staged: bool, stat: bool, name_only: bool) -> None:
        pass

    @cli.command()
    @click.argument("treeish")
    @click.option("--track", is_flag=True)
    @click.option("--detach", is_flag=True)
    @click.option("--branch", "-b", "new_branch", default=None)
    def checkout(treeish: str, track: bool, detach: bool, new_branch: Optional[str]) -> None:
        pass

    return cli


_cli = _build_cli()
_rich_cli = _build_cli(rich_click)
_devnull = open(os.devnull, "w")

_E2E_SCRIPT = Path(__file__).parent / "_e2e" / "click_script.py"


def _run_e2e(argv, rich=False):
    env = {**os.environ, "BENCH_RICH": "1"} if rich else None
    subprocess.run([sys.executable, str(_E2E_SCRIPT), *argv], check=True, capture_output=True, env=env)


@pytest.mark.parametrize(
    "invoke",
    [
        pytest.param(lambda: _cli.main(args=ARGV_STATUS, standalone_mode=False), id="click-warm"),
        pytest.param(lambda: _build_cli().main(args=ARGV_STATUS, standalone_mode=False), id="click-cold"),
        pytest.param(lambda: _run_e2e(ARGV_STATUS), id="click-e2e"),
        pytest.param(lambda: _run_e2e(ARGV_STATUS, rich=True), id="click-rich-e2e"),
    ],
)
def test_bench_status(benchmark, invoke):
    benchmark(invoke)


@pytest.mark.parametrize(
    "invoke",
    [
        pytest.param(lambda: _cli.main(args=ARGV_COMMIT, standalone_mode=False), id="click-warm"),
        pytest.param(lambda: _build_cli().main(args=ARGV_COMMIT, standalone_mode=False), id="click-cold"),
        pytest.param(lambda: _run_e2e(ARGV_COMMIT), id="click-e2e"),
        pytest.param(lambda: _run_e2e(ARGV_COMMIT, rich=True), id="click-rich-e2e"),
    ],
)
def test_bench_commit(benchmark, invoke):
    benchmark(invoke)


@pytest.mark.parametrize(
    "invoke",
    [
        pytest.param(lambda: _cli.main(args=ARGV_LOG, standalone_mode=False), id="click-warm"),
        pytest.param(lambda: _build_cli().main(args=ARGV_LOG, standalone_mode=False), id="click-cold"),
        pytest.param(lambda: _run_e2e(ARGV_LOG), id="click-e2e"),
        pytest.param(lambda: _run_e2e(ARGV_LOG, rich=True), id="click-rich-e2e"),
    ],
)
def test_bench_log(benchmark, invoke):
    benchmark(invoke)


@pytest.mark.parametrize(
    "invoke",
    [
        pytest.param(lambda: _cli.main(args=ARGV_CLONE, standalone_mode=False), id="click-warm"),
        pytest.param(lambda: _build_cli().main(args=ARGV_CLONE, standalone_mode=False), id="click-cold"),
        pytest.param(lambda: _run_e2e(ARGV_CLONE), id="click-e2e"),
        pytest.param(lambda: _run_e2e(ARGV_CLONE, rich=True), id="click-rich-e2e"),
    ],
)
def test_bench_clone(benchmark, invoke):
    benchmark(invoke)


def _help_click(cli=_cli):
    with contextlib.redirect_stdout(_devnull), contextlib.redirect_stderr(_devnull):
        try:
            cli.main(args=["--help"], standalone_mode=True)
        except SystemExit:
            pass


@pytest.mark.parametrize(
    "invoke",
    [
        pytest.param(_help_click, id="click-warm"),
        pytest.param(lambda: _help_click(_rich_cli), id="click-rich-warm"),
        pytest.param(lambda: _run_e2e(ARGV_HELP), id="click-e2e"),
        pytest.param(lambda: _run_e2e(ARGV_HELP, rich=True), id="click-rich-e2e"),
    ],
)
def test_bench_help(benchmark, invoke):
    benchmark(invoke)
