import pytest
from markdown import Markdown


def render(text: str) -> str:
    return Markdown(extensions=["cappa.ext.mkdocs"]).convert(text)


def directive(path: str = "Foo", **options: str) -> str:
    lines = [f"::: cappa-cli tests.ext.test_docutils.{path}"]
    lines += [f"    {key}: {value}" for key, value in options.items()]
    return "\n".join(lines)


def test_invalid_style():
    with pytest.raises(ValueError, match="Unrecognized style wat"):
        render(directive(style="wat"))


def test_invalid_option():
    with pytest.raises(ValueError, match="Unrecognized cappa-cli option"):
        render(directive(wat="1"))


def test_terminal_is_default():
    result = render(directive())
    assert "Usage: foo" in result
    assert "BAR" in result
    assert "Show this message and exit." in result
    assert "asdf" in result
    assert "<p><pre" not in result


def test_terminal_width():
    result = render(directive(style="terminal", **{"terminal-width": "60"}))
    assert "white-space: pre-wrap" not in result


def test_native():
    result = render(directive(style="native"))
    assert "<h2>foo</h2>" in result
    assert "<strong>Arguments</strong>" in result
    assert "<code>bar BAR</code>" in result
    assert "asdf" in result
    assert "Help" not in result
    assert "--help" not in result
    assert "--completion" not in result


def test_native_help_and_completion():
    result = render(directive(style="native", help="true", completion="true"))
    assert "<strong>Help</strong>" in result
    assert "<code>--help</code>: Show this message and exit." in result
    assert "--completion" in result

    result = render(directive(style="native", completion="true"))
    assert "--completion" in result
    assert "--help" not in result


def test_native_default():
    result = render(directive("Bar", style="native"))
    assert "<code>bar BAR</code> (<code>4</code>)" in result


def test_heading_level():
    result = render(directive("Subcommand", style="native", **{"heading-level": "3"}))
    assert "<h3>subcommand</h3>" in result
    assert "<h4>bar</h4>" in result
    assert "<h2>" not in result


def test_has_help_desc():
    result = render(directive("Bar", style="native"))
    assert "has help" in result
    assert "has description" in result


def test_subcommand():
    result = render(directive("Subcommand", style="native"))
    assert "<h2>subcommand</h2>" in result
    assert "<h3>bar</h3>" in result
    assert "<h3>foo</h3>" in result


def test_surrounding_markdown_preserved():
    result = render(f"before\n\n{directive(style='native')}\n\nafter")
    assert result.startswith("<p>before</p>")
    assert result.endswith("<p>after</p>")
