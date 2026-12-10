from __future__ import annotations

import sys
from typing import List, Optional

import typer
import typer.main

app = typer.Typer(name="vcs")


@app.callback()
def _main(verbose: bool = False) -> None:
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


cmd = typer.main.get_command(app)

if __name__ == "__main__":
    cmd.main(args=sys.argv[1:], standalone_mode=False)
