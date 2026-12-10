"""The shared git-like CLI, described with cyclopts. See `_shape.py` for the shape."""

from __future__ import annotations

from typing import Annotated, List, Optional

from cyclopts import App, Parameter


def build_app() -> App:
    app = App(name="vcs", result_action="return_value")

    @app.meta.default
    def _main(
        *tokens: Annotated[str, Parameter(show=False, allow_leading_hyphen=True)],
        verbose: bool = False,
        config: Annotated[Optional[str], Parameter(name=["--config", "-c"])] = None,
        work_tree: Optional[str] = None,
    ) -> None:
        app(tokens)

    @app.command
    def init(
        path: Optional[str] = None,
        /,
        *,
        bare: bool = False,
        branch: Annotated[Optional[str], Parameter(name=["--branch", "-b"])] = None,
        template: Optional[str] = None,
    ) -> None:
        pass

    @app.command
    def clone(
        url: str,
        path: Optional[str] = None,
        /,
        *,
        branch: Annotated[Optional[str], Parameter(name=["--branch", "-b"])] = None,
        depth: Optional[int] = None,
        recurse_submodules: bool = False,
        no_tags: bool = False,
        shallow_since: Optional[str] = None,
    ) -> None:
        pass

    @app.command
    def add(
        files: List[str],
        /,
        *,
        all_files: Annotated[bool, Parameter(name=["--all", "-A"])] = False,
        update: Annotated[bool, Parameter(name=["--update", "-u"])] = False,
        force: Annotated[bool, Parameter(name=["--force", "-f"])] = False,
        patch: Annotated[bool, Parameter(name=["--patch", "-p"])] = False,
    ) -> None:
        pass

    @app.command
    def commit(
        *,
        message: Annotated[Optional[str], Parameter(name=["--message", "-m"])] = None,
        amend: bool = False,
        no_edit: bool = False,
        author: Optional[str] = None,
        allow_empty: bool = False,
        file_path: Annotated[Optional[str], Parameter(name=["--file", "-F"])] = None,
    ) -> None:
        pass

    @app.command
    def push(
        remote: Optional[str] = None,
        refspec: Optional[str] = None,
        /,
        *,
        force: Annotated[bool, Parameter(name=["--force", "-f"])] = False,
        tags: bool = False,
        set_upstream: Annotated[bool, Parameter(name=["--set-upstream", "-u"])] = False,
        dry_run: Annotated[bool, Parameter(name=["--dry-run", "-n"])] = False,
        all_refs: Annotated[bool, Parameter(name="--all")] = False,
    ) -> None:
        pass

    @app.command
    def pull(
        remote: Optional[str] = None,
        refspec: Optional[str] = None,
        /,
        *,
        rebase: bool = False,
        ff_only: bool = False,
        no_commit: bool = False,
    ) -> None:
        pass

    @app.command
    def status(
        pathspec: Optional[List[str]] = None,
        /,
        *,
        short: Annotated[bool, Parameter(name=["--short", "-s"])] = False,
        branch: Annotated[bool, Parameter(name=["--branch", "-b"])] = False,
        porcelain: bool = False,
    ) -> None:
        pass

    @app.command
    def log(
        paths: Optional[List[str]] = None,
        /,
        *,
        oneline: bool = False,
        graph: bool = False,
        all_commits: Annotated[bool, Parameter(name="--all")] = False,
        max_count: Annotated[
            Optional[int], Parameter(name=["--max-count", "-n"])
        ] = None,
        author: Optional[str] = None,
        since: Optional[str] = None,
        until: Optional[str] = None,
    ) -> None:
        pass

    @app.command
    def diff(
        args: Optional[List[str]] = None,
        /,
        *,
        staged: bool = False,
        stat: bool = False,
        name_only: bool = False,
    ) -> None:
        pass

    @app.command
    def checkout(
        treeish: str,
        /,
        *,
        track: bool = False,
        detach: bool = False,
        branch: Annotated[Optional[str], Parameter(name=["--branch", "-b"])] = None,
    ) -> None:
        pass

    return app
