from __future__ import annotations

import os
import subprocess
from collections.abc import Iterable
from pathlib import Path
from typing import Any, cast

from cappa.arg import Arg
from cappa.command import FinalCommand
from cappa.completion.shells import available_shells
from cappa.completion.types import ShellHandler
from cappa.output import Exit, Output, RawExit
from cappa.parser import Completion, FileCompletion, backend


def execute(
    command: FinalCommand[Any],
    prog: str,
    action: str,
    arg: Arg[Any],
    output: Output,
):
    if action in ("generate", "install"):
        shell = detect_shell()
        if shell is None:
            raise Exit("Unknown shell", code=1)

        if action == "generate":
            raise RawExit(shell.backend_template(prog, arg), code=0)

        raise install(shell, prog, arg)

    command_args = parse_incomplete_command()

    backend(
        command,
        command_args,
        output=output,
        prog=prog,
        provide_completions=True,
    )


def detect_shell() -> ShellHandler | None:
    """Find the shell that launched this process.

    `$SHELL` is the user's *login* shell, which is not necessarily the shell they are currently
    running (e.g. fish launched from a zsh login shell), so prefer the nearest shell ancestor
    process, and fall back to `$SHELL` where process inspection isn't available.
    """
    for name in ancestor_process_names():
        if name in available_shells:
            return available_shells[name]

    return available_shells.get(Path(os.environ.get("SHELL", "bash")).name)


def ancestor_process_names() -> Iterable[str]:
    """Yield the executable names of this process' ancestors, nearest first."""
    try:
        result = subprocess.run(
            ["ps", "-A", "-o", "pid=,ppid=,comm="],  # noqa: S607
            capture_output=True,
            text=True,
            check=True,
        )
    except (OSError, subprocess.SubprocessError):
        return

    processes: dict[int, tuple[int, str]] = {}
    for line in result.stdout.splitlines():
        try:
            raw_pid, raw_ppid, comm = line.split(None, 2)
            processes[int(raw_pid)] = (int(raw_ppid), comm)
        except ValueError:
            continue

    seen: set[int] = set()
    pid = os.getppid()
    while pid in processes and pid not in seen:
        seen.add(pid)
        pid, comm = processes[pid]
        # Login shells are reported with a leading dash (`-zsh`).
        yield Path(comm.strip().lstrip("-")).name


def install(shell: ShellHandler, prog: str, arg: Arg[Any]) -> Exit:
    path = shell.install_path(Path(prog).name)
    try:
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(shell.backend_template(prog, arg))
    except OSError as e:
        return Exit(f"Could not install {shell.name} completion to {path}: {e}", code=1)

    return Exit(
        f"Installed {shell.name} completion to {path}.\n{shell.install_note}", code=0
    )


def parse_incomplete_command() -> list[str]:
    raw_completion_line = os.environ.get("COMPLETION_LINE", "").replace("\n", " ")
    raw_completion_location = os.environ.get("COMPLETION_LOCATION")
    if not raw_completion_line or raw_completion_location is None:
        raise Exit(code=0)

    completion_line = list(split_incomplete_command(raw_completion_line))
    completion_index = int(raw_completion_location)

    return completion_line[1:completion_index]


def split_incomplete_command(string: str) -> Iterable[str]:
    import shlex

    lex = shlex.shlex(string, posix=True)
    lex.whitespace_split = True
    lex.commenters = ""

    try:
        yield from lex
    except ValueError:
        yield lex.token


def format_completions(*completions: Completion | FileCompletion) -> str | None:
    if not completions:
        return None

    if isinstance(completions[0], FileCompletion):
        return "file"

    result: list[str] = []
    for item in completions:
        item = cast(Completion, item)
        # Completions are line-oriented, so a multi-line description must be collapsed.
        description = " ".join(item.description.split())
        result.append(f"{item.value}:{description}")
    return "\n".join(result)
