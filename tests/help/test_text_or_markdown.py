# pyright: reportPrivateUsage=false
from __future__ import annotations

import pytest
from rich.console import Console
from rich.markdown import Markdown
from rich.padding import Padding
from rich.text import Text

from cappa.help.rich import (
    _markdown_to_text,
    text_or_markdown,
)

plain_texts = [
    "Enables default",
    "I'm an option",
    "Valid options: a, b, c.",
    "(Default: False)",
    "Use `--completion generate` to print it.",
    "`a` and `b c`",
]

markdown_texts = [
    "**bold**",
    "some `code with  spaces`",
    "a [link](http://example.com)",
    "two  spaces",
    "line one\nline two",
    " leading space",
    "trailing space ",
    "- a list item",
    "1. numbered",
    "an_underscore",
    "tab\tseparated",
    "",
]


def styled_chars(console: Console, text: Text):
    return [text.get_style_at_offset(console, i) for i in range(len(text.plain))]


@pytest.mark.parametrize("text", plain_texts)
def test_plain_text_stays_plain(text: str):
    assert isinstance(text_or_markdown(text), Text)


@pytest.mark.parametrize("text", [t for t in markdown_texts if t])
def test_markdown_syntax_is_markdown(text: str):
    assert isinstance(text_or_markdown(text), Markdown)


@pytest.mark.parametrize("style", ["", "dim italic"])
@pytest.mark.parametrize("text", plain_texts + markdown_texts)
def test_renders_same_as_markdown(text: str, style: str):
    console = Console()
    expected = _markdown_to_text(console, [Markdown(text, style=style or "none")])
    actual = _markdown_to_text(console, [text_or_markdown(text, style=style)])

    assert actual.plain == expected.plain
    assert styled_chars(console, actual) == styled_chars(console, expected)


@pytest.mark.parametrize("text", plain_texts)
def test_bold_renders_same_as_markdown(text: str):
    def render(renderable: Text | Markdown):
        # Per character, since rich versions differ in how they split segments.
        console = Console(width=40, force_terminal=True, color_system="truecolor")
        segments = console.render(Padding(renderable, (0, 0, 0, 2)))
        return [
            (char, segment.style or None)
            for segment in segments
            for char in segment.text
        ]

    assert render(text_or_markdown(text, bold=True)) == render(Markdown(f"**{text}**"))
