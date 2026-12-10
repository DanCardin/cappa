"""Guards the python code blocks in the docs against basic breakage.

Most snippets are intentionally fragments (they elide bodies, or reference names
defined elsewhere), so they cannot all be executed. Instead, each one is required to
at least be valid python syntax.
"""

from __future__ import annotations

import ast
import re
import textwrap
from dataclasses import dataclass
from pathlib import Path

import pytest

ROOT = Path(__file__).parent.parent

FENCE = re.compile(
    r"^(?P<indent>[ \t]*)(?P<ticks>`{3,})(?P<lang>python)[^\n]*\n"
    r"(?P<body>.*?)^(?P=indent)(?P=ticks)\s*$",
    re.MULTILINE | re.DOTALL,
)


@dataclass
class Snippet:
    id: str
    code: str


def collect_snippets() -> list[Snippet]:
    paths = [*sorted((ROOT / "docs" / "source").glob("*.md")), ROOT / "README.md"]

    snippets: list[Snippet] = []
    for path in paths:
        if path.name == "changelog.md":
            continue

        source = path.read_text()
        for match in FENCE.finditer(source):
            line = source[: match.start()].count("\n") + 1
            snippets.append(
                Snippet(
                    id=f"{path.relative_to(ROOT)}:{line}",
                    code=textwrap.dedent(match["body"]),
                )
            )
    return snippets


SNIPPETS = collect_snippets()


def test_snippets_are_collected():
    assert len(SNIPPETS) > 50


@pytest.mark.parametrize("snippet", SNIPPETS, ids=lambda s: s.id)
def test_docs_snippet_is_valid_syntax(snippet: Snippet):
    ast.parse(snippet.code)
