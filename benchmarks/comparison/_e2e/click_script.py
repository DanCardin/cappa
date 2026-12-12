from __future__ import annotations

import os
import sys
from typing import Optional, Tuple

if os.environ.get("BENCH_RICH"):
    import rich_click as click
else:
    import click


@click.group()
@click.option("--verbose", "-v", is_flag=True)
def cli(verbose: bool) -> None:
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


if __name__ == "__main__":
    cli.main(args=sys.argv[1:], standalone_mode=False)
