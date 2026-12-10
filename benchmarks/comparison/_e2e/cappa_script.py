from __future__ import annotations

import sys
from dataclasses import dataclass
from typing import Optional, Tuple, Union

from typing_extensions import Annotated

import cappa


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
class Commit:
    message: Annotated[Optional[str], cappa.Arg(short="-m", long=True)] = None
    amend: bool = False
    no_edit: bool = False
    author: Annotated[Optional[str], cappa.Arg(long=True)] = None
    allow_empty: bool = False
    file: Annotated[Optional[str], cappa.Arg(short="-F", long=True)] = None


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
class Vcs:
    verbose: bool = False
    sub: Annotated[Union[Clone, Commit, Status, Log, None], cappa.Subcommand] = None


if __name__ == "__main__":
    cappa.parse(Vcs, argv=sys.argv[1:])
