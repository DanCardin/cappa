from __future__ import annotations

import io
import subprocess
import sys
import textwrap

import pytest
from rich.console import Console

import cappa
import cappa.output
from cappa.base import (
    _coalesce_output as coalesce_output,  # pyright: ignore[reportPrivateUsage]
)
from cappa.default import Default
from cappa.typing import lazy_isinstance


def run_python(code: str) -> str:
    result = subprocess.run(  # noqa: S603
        [sys.executable, "-I", "-c", textwrap.dedent(code)],
        capture_output=True,
        text=True,
        check=True,
    )
    return result.stdout.strip()


def test_import_cappa_does_not_import_rich():
    assert (
        run_python("""
        import sys
        import cappa
        print(any(m == "rich" or m.startswith("rich.") for m in sys.modules))
    """)
        == "False"
    )


def test_successful_parse_does_not_import_rich():
    assert (
        run_python("""
        import sys
        from dataclasses import dataclass

        import cappa

        @dataclass
        class Command:
            value: int

        result = cappa.parse(Command, argv=["4"])
        assert result.value == 4
        print(any(m == "rich" or m.startswith("rich.") for m in sys.modules))
    """)
        == "False"
    )


def test_prompt_and_confirm_are_lazily_exported():
    from cappa.inputs import Confirm, Prompt

    assert cappa.Prompt is Prompt
    assert cappa.Confirm is Confirm


def test_unknown_cappa_attribute():
    with pytest.raises(AttributeError, match="no attribute 'nope'"):
        cappa.nope


def test_output_console_setters():
    output = cappa.Output()
    out = Console(file=io.StringIO())
    err = Console(file=io.StringIO())

    output.output_console = out
    output.error_console = err

    assert output.output_console is out
    assert output.error_console is err


def test_output_module_lazy_attributes():
    from rich.console import RenderableType

    from cappa.themes import default_theme

    assert cappa.output.theme is default_theme
    assert cappa.output.Displayable is RenderableType
    with pytest.raises(AttributeError, match="no attribute 'nope'"):
        cappa.output.nope


def test_fallback_to_plain_value_when_rich_prompt_not_imported(
    monkeypatch: pytest.MonkeyPatch,
):
    monkeypatch.delitem(sys.modules, "rich.prompt")

    assert Default().fallback_to(5).default == 5


def test_custom_theme_is_applied_to_new_output():
    from rich.style import Style
    from rich.theme import Theme

    output = coalesce_output(None, Theme({"cappa.group": "red"}))

    assert output.output_console.get_style("cappa.group") == Style(color="red")


def test_lazy_isinstance():
    assert lazy_isinstance("abc", "builtins.str")
    assert not lazy_isinstance(1, "builtins.str")
    assert not lazy_isinstance("abc", "not_imported_module_xyz.Thing")


def test_output_theme_none_does_not_create_consoles():
    output = cappa.Output()
    output.theme(None)

    assert output._output_console is None  # pyright: ignore[reportPrivateUsage]
    assert output._error_console is None  # pyright: ignore[reportPrivateUsage]


def test_default_help_does_not_import_markdown():
    output = run_python("""
        import sys
        from dataclasses import dataclass

        import cappa

        @cappa.command(help="Some help.", description="A plain description.")
        @dataclass
        class Args:
            foo: int = 1
            \"\"\"The `--foo` option.\"\"\"

        try:
            cappa.parse(Args, argv=["--help"])
        except cappa.Exit:
            pass

        print(any(m in sys.modules for m in ("rich.markdown", "markdown_it", "pygments")))
    """)
    assert output.splitlines()[-1] == "False"


def test_import_and_parse_do_not_import_annotated_types():
    assert (
        run_python("""
        import sys
        from dataclasses import dataclass

        import cappa

        @dataclass
        class Args:
            foo: int = 1

        cappa.parse(Args, argv=["2"])
        print("annotated_types" in sys.modules)
    """)
        == "False"
    )


def test_argparse_backend_is_imported_lazily():
    assert (
        run_python("""
        import sys
        import cappa
        before = "argparse" in sys.modules or "cappa.argparse" in sys.modules
        backend = cappa.argparse.backend
        print(before, "cappa.argparse" in sys.modules, backend.__module__)
    """)
        == "False True cappa.argparse"
    )
