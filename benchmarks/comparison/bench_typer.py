from __future__ import annotations

import contextlib
import os
import subprocess
import sys
from pathlib import Path
from typing import List, Optional

import pytest
import typer
import typer.main

from benchmarks.comparison._shape import ARGV_CLONE, ARGV_COMMIT, ARGV_HELP, ARGV_LOG, ARGV_STATUS


def _build_cmd() -> typer.main.click.BaseCommand:
    app = typer.Typer(name="vcs")

    @app.callback()
    def _main(
        verbose: bool = False,
        config: Optional[str] = typer.Option(None, "--config", "-c"),
        work_tree: Optional[str] = None,
    ) -> None:
        pass

    @app.command()
    def init(
        path: Optional[str] = typer.Argument(None),
        bare: bool = False,
        branch: Optional[str] = typer.Option(None, "--branch", "-b"),
        template: Optional[str] = None,
    ) -> None:
        pass

    @app.command(name="clone")
    def _clone(
        url: str,
        path: Optional[str] = typer.Argument(None),
        branch: Optional[str] = typer.Option(None, "--branch", "-b"),
        depth: Optional[int] = None,
        recurse_submodules: bool = typer.Option(False, "--recurse-submodules"),
        no_tags: bool = typer.Option(False, "--no-tags"),
        shallow_since: Optional[str] = None,
    ) -> None:
        pass

    @app.command(name="add")
    def _add(
        files: List[str],
        all_files: bool = typer.Option(False, "--all", "-A"),
        update: bool = typer.Option(False, "--update", "-u"),
        force: bool = typer.Option(False, "--force", "-f"),
        patch: bool = typer.Option(False, "--patch", "-p"),
    ) -> None:
        pass

    @app.command(name="commit")
    def _commit(
        message: Optional[str] = typer.Option(None, "--message", "-m"),
        amend: bool = False,
        no_edit: bool = typer.Option(False, "--no-edit"),
        author: Optional[str] = None,
        allow_empty: bool = typer.Option(False, "--allow-empty"),
        file_path: Optional[str] = typer.Option(None, "--file", "-F"),
    ) -> None:
        pass

    @app.command(name="push")
    def _push(
        remote: Optional[str] = typer.Argument(None),
        refspec: Optional[str] = typer.Argument(None),
        force: bool = typer.Option(False, "--force", "-f"),
        tags: bool = False,
        set_upstream: bool = typer.Option(False, "--set-upstream", "-u"),
        dry_run: bool = typer.Option(False, "--dry-run", "-n"),
        all_refs: bool = typer.Option(False, "--all"),
    ) -> None:
        pass

    @app.command(name="pull")
    def _pull(
        remote: Optional[str] = typer.Argument(None),
        refspec: Optional[str] = typer.Argument(None),
        rebase: bool = False,
        ff_only: bool = typer.Option(False, "--ff-only"),
        no_commit: bool = typer.Option(False, "--no-commit"),
    ) -> None:
        pass

    @app.command(name="status")
    def _status(
        pathspec: Optional[List[str]] = typer.Argument(None),
        short: bool = typer.Option(False, "--short", "-s"),
        branch: bool = typer.Option(False, "--branch", "-b"),
        porcelain: bool = False,
    ) -> None:
        pass

    @app.command(name="log")
    def _log(
        paths: Optional[List[str]] = typer.Argument(None),
        oneline: bool = False,
        graph: bool = False,
        all_commits: bool = typer.Option(False, "--all"),
        max_count: Optional[int] = typer.Option(None, "--max-count", "-n"),
        author: Optional[str] = None,
        since: Optional[str] = None,
        until: Optional[str] = None,
    ) -> None:
        pass

    @app.command(name="diff")
    def _diff(
        args: Optional[List[str]] = typer.Argument(None),
        staged: bool = typer.Option(False, "--staged"),
        stat: bool = False,
        name_only: bool = typer.Option(False, "--name-only"),
    ) -> None:
        pass

    @app.command(name="checkout")
    def _checkout(
        treeish: str,
        track: bool = False,
        detach: bool = False,
        branch: Optional[str] = typer.Option(None, "--branch", "-b"),
    ) -> None:
        pass

    return typer.main.get_command(app)


_cmd = _build_cmd()
_devnull = open(os.devnull, "w")

_E2E_SCRIPT = Path(__file__).parent / "_e2e" / "typer_script.py"


def _run_e2e(argv, rich=False):
    env = {**os.environ, "BENCH_RICH": "1"} if rich else None
    subprocess.run([sys.executable, str(_E2E_SCRIPT), *argv], check=True, capture_output=True, env=env)


@pytest.mark.parametrize(
    "invoke",
    [
        pytest.param(lambda: _cmd.main(args=ARGV_STATUS, standalone_mode=False), id="typer-warm"),
        pytest.param(lambda: _build_cmd().main(args=ARGV_STATUS, standalone_mode=False), id="typer-cold"),
        pytest.param(lambda: _run_e2e(ARGV_STATUS), id="typer-e2e"),
    ],
)
def test_bench_status(benchmark, invoke):
    benchmark(invoke)


@pytest.mark.parametrize(
    "invoke",
    [
        pytest.param(lambda: _cmd.main(args=ARGV_COMMIT, standalone_mode=False), id="typer-warm"),
        pytest.param(lambda: _build_cmd().main(args=ARGV_COMMIT, standalone_mode=False), id="typer-cold"),
        pytest.param(lambda: _run_e2e(ARGV_COMMIT), id="typer-e2e"),
    ],
)
def test_bench_commit(benchmark, invoke):
    benchmark(invoke)


@pytest.mark.parametrize(
    "invoke",
    [
        pytest.param(lambda: _cmd.main(args=ARGV_LOG, standalone_mode=False), id="typer-warm"),
        pytest.param(lambda: _build_cmd().main(args=ARGV_LOG, standalone_mode=False), id="typer-cold"),
        pytest.param(lambda: _run_e2e(ARGV_LOG), id="typer-e2e"),
    ],
)
def test_bench_log(benchmark, invoke):
    benchmark(invoke)


@pytest.mark.parametrize(
    "invoke",
    [
        pytest.param(lambda: _cmd.main(args=ARGV_CLONE, standalone_mode=False), id="typer-warm"),
        pytest.param(lambda: _build_cmd().main(args=ARGV_CLONE, standalone_mode=False), id="typer-cold"),
        pytest.param(lambda: _run_e2e(ARGV_CLONE), id="typer-e2e"),
    ],
)
def test_bench_clone(benchmark, invoke):
    benchmark(invoke)


def _help_typer():
    with contextlib.redirect_stdout(_devnull), contextlib.redirect_stderr(_devnull):
        try:
            _cmd.main(args=["--help"], standalone_mode=True)
        except SystemExit:
            pass


@pytest.mark.parametrize(
    "invoke",
    [
        pytest.param(_help_typer, id="typer-warm"),
        pytest.param(lambda: _run_e2e(ARGV_HELP), id="typer-e2e"),
    ],
)
def test_bench_help(benchmark, invoke):
    benchmark(invoke)
