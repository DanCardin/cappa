from __future__ import annotations

import subprocess
from dataclasses import dataclass
from pathlib import Path
from typing import Any
from unittest.mock import patch

import pytest

import cappa
from cappa.completion.base import ancestor_process_names
from cappa.parser import backend
from tests.utils import parse


def _no_ancestors() -> list[str]:
    return []


def test_unknown_shell(monkeypatch: pytest.MonkeyPatch):
    @dataclass
    class Args:
        value: str

    monkeypatch.setattr("cappa.completion.base.ancestor_process_names", _no_ancestors)

    with patch("os.environ", new={"SHELL": "notbash"}):
        with pytest.raises(cappa.Exit) as e:
            parse(Args, "--completion", "generate", backend=backend)

    assert e.value.code == 1
    assert e.value.message == "Unknown shell"


def test_generate_completions():
    @dataclass
    class Args:
        value: str

    with pytest.raises(cappa.Exit) as e:
        parse(Args, "--completion", "generate", backend=backend)

    assert e.value.code == 0
    assert e.value.message
    assert "_args_completion" in str(e.value.message)


def test_complete_does_not_need_a_known_shell():
    @dataclass
    class Args:
        value: str

    with patch("os.environ", new={"SHELL": "notbash"}):
        with pytest.raises(cappa.Exit) as e:
            parse(Args, "--completion", "complete", backend=backend)

    assert e.value.code == 0


def test_invalid_setup():
    @dataclass
    class Args:
        value: str

    with pytest.raises(cappa.Exit) as e:
        parse(Args, "--completion", "complete", backend=backend)

    assert e.value.code == 0
    assert not e.value.message


def test_no_completion():
    @dataclass
    class Example: ...

    result = cappa.parse(Example, argv=[], backend=backend, completion=False)
    assert result == Example()

    with pytest.raises(cappa.Exit) as e:
        cappa.parse(
            Example,
            argv=["--completion", "generate"],
            backend=backend,
            completion=False,
        )
    assert e.value.code == 2


def test_arg_completion(capsys: Any):
    @dataclass
    class Example: ...

    completion: cappa.Arg[Any] = cappa.Arg(short="-p", long="--pompletion")

    result = cappa.parse(Example, argv=[], completion=completion, backend=backend)
    assert result == Example()

    with pytest.raises(SystemExit) as e:
        cappa.parse(
            Example,
            argv=["-p", "generate"],
            completion=completion,
            backend=backend,
        )
    assert e.value.code == 0

    out = capsys.readouterr().out
    assert "_example_completion" in out

    with pytest.raises(SystemExit) as e:
        cappa.parse(
            Example,
            argv=["--help"],
            completion=completion,
            backend=backend,
        )
    assert e.value.code == 0

    out = capsys.readouterr().out
    assert "-p, --pompletion" in out


@pytest.mark.parametrize(
    ("shell", "relative"),
    [
        ("bash", ".local/share/bash-completion/completions/args"),
        ("zsh", ".zfunc/_args"),
        ("fish", ".config/fish/completions/args.fish"),
    ],
)
def test_install_completions(
    shell: str, relative: str, tmp_path: Path, monkeypatch: pytest.MonkeyPatch
):
    @dataclass
    class Args:
        value: str

    monkeypatch.setattr("cappa.completion.base.ancestor_process_names", _no_ancestors)
    monkeypatch.setenv("SHELL", f"/bin/{shell}")
    monkeypatch.setenv("HOME", str(tmp_path))
    monkeypatch.delenv("XDG_DATA_HOME", raising=False)
    monkeypatch.delenv("XDG_CONFIG_HOME", raising=False)

    with pytest.raises(cappa.Exit) as e:
        parse(Args, "--completion", "install", backend=backend)

    path = tmp_path / relative
    assert e.value.code == 0
    assert str(path) in str(e.value.message)
    assert "_args_completion" in path.read_text()


def test_install_completions_respects_xdg(
    tmp_path: Path, monkeypatch: pytest.MonkeyPatch
):
    @dataclass
    class Args:
        value: str

    monkeypatch.setattr("cappa.completion.base.ancestor_process_names", _no_ancestors)
    monkeypatch.setenv("SHELL", "/usr/bin/fish")
    monkeypatch.setenv("XDG_CONFIG_HOME", str(tmp_path))

    with pytest.raises(cappa.Exit) as e:
        parse(Args, "--completion", "install", backend=backend)

    assert e.value.code == 0
    assert (tmp_path / "fish" / "completions" / "args.fish").exists()


def test_install_completions_failure(tmp_path: Path, monkeypatch: pytest.MonkeyPatch):
    @dataclass
    class Args:
        value: str

    blocker = tmp_path / "blocker"
    blocker.write_text("")

    monkeypatch.setattr("cappa.completion.base.ancestor_process_names", _no_ancestors)
    monkeypatch.setenv("SHELL", "/usr/bin/fish")
    monkeypatch.setenv("XDG_CONFIG_HOME", str(blocker))

    with pytest.raises(cappa.Exit) as e:
        parse(Args, "--completion", "install", backend=backend)

    assert e.value.code == 1
    assert "Could not install fish completion" in str(e.value.message)


def test_detects_running_shell_over_login_shell(monkeypatch: pytest.MonkeyPatch):
    """`$SHELL` is the login shell (zsh), but the user is actually running fish."""

    @dataclass
    class Args:
        value: str

    monkeypatch.setattr(
        "cappa.completion.base.ancestor_process_names", lambda: ["uv", "fish", "zsh"]
    )
    monkeypatch.setenv("SHELL", "/bin/zsh")

    with pytest.raises(cappa.Exit) as e:
        parse(Args, "--completion", "generate", backend=backend)

    assert e.value.code == 0
    assert "complete --no-files" in str(e.value.message)


def test_falls_back_to_login_shell(monkeypatch: pytest.MonkeyPatch):
    @dataclass
    class Args:
        value: str

    monkeypatch.setattr(
        "cappa.completion.base.ancestor_process_names", lambda: ["make", "python"]
    )
    monkeypatch.setenv("SHELL", "/bin/zsh")

    with pytest.raises(cappa.Exit) as e:
        parse(Args, "--completion", "generate", backend=backend)

    assert e.value.code == 0
    assert "compdef" in str(e.value.message)


def test_ancestor_process_names(monkeypatch: pytest.MonkeyPatch):
    table = "\n".join(
        [
            "  1     0 /sbin/launchd",
            "  garbage line",
            "  50    1 /Applications/Some App.app/Contents/MacOS/app",
            " 100  300 /usr/bin/uv",
            " 200  100 -zsh",
            " 300    1 /sbin/cycle-back",
        ]
    )

    def run(cmd: list[str], **_: Any):
        return subprocess.CompletedProcess(cmd, 0, stdout=table)

    monkeypatch.setattr("os.getppid", lambda: 200)
    monkeypatch.setattr("subprocess.run", run)

    # zsh -> uv -> cycle-back -> launchd, and each process is visited once.
    assert list(ancestor_process_names()) == ["zsh", "uv", "cycle-back", "launchd"]


def test_ancestor_process_names_without_ps(monkeypatch: pytest.MonkeyPatch):
    def run(*_: Any, **__: Any):
        raise FileNotFoundError("ps")

    monkeypatch.setattr("subprocess.run", run)

    assert list(ancestor_process_names()) == []
