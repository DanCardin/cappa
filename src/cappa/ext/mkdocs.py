"""A python-markdown extension, for rendering cappa CLIs in mkdocs.

Enable it with `markdown_extensions: [cappa.ext.mkdocs]` in `mkdocs.yml`, then use:

    ::: cappa-cli module.path.Object
        style: terminal
        terminal-width: 0
        heading-level: 2
"""

from __future__ import annotations

import importlib.util
import re
from typing import Any
from xml.etree import ElementTree

from cappa.ext._render import (
    collect_command,
    include_by_default,
    parse_bool,
    render_markdown,
    terminal_html,
)

try:
    importlib.util.find_spec("markdown")
except ImportError:  # pragma: no cover
    raise ImportError(
        "The ext.mkdocs package can only be used if 'markdown' is installed."
    )

from markdown import Markdown
from markdown.blockprocessors import BlockProcessor
from markdown.extensions import Extension

DIRECTIVE_RE = re.compile(r"^::: cappa-cli (?P<path>\S+)[ \t]*(?:\n|$)")
OPTION_RE = re.compile(r"^[ \t]+(?P<key>[\w-]+):[ \t]*(?P<value>.*?)[ \t]*$")
OPTIONS = {"style", "terminal-width", "heading-level", "help", "completion"}


class CappaBlockProcessor(BlockProcessor):
    def test(self, parent: ElementTree.Element, block: str) -> bool:
        return bool(DIRECTIVE_RE.match(block))

    def run(self, parent: ElementTree.Element, blocks: list[str]) -> None:
        block = blocks.pop(0)
        match = DIRECTIVE_RE.match(block)
        assert match

        options = parse_options(block[match.end() :])
        style = options.get("style", "terminal")
        terminal_width = int(options.get("terminal-width", "0"))
        heading_level = int(options.get("heading-level", "2"))

        default = include_by_default(style)
        command = collect_command(
            match["path"],
            help=parse_bool(options.get("help"), default=default),
            completion=parse_bool(options.get("completion"), default=default),
        )
        if style == "terminal":
            html = terminal_html(command, terminal_width)
            placeholder = self.parser.md.htmlStash.store(html)
            ElementTree.SubElement(parent, "p").text = placeholder
        elif style == "native":
            self.parser.parseBlocks(
                parent, render_markdown(command, heading_level).split("\n\n")
            )
        else:
            raise ValueError(f"Unrecognized style {style}")


def parse_options(text: str) -> dict[str, str]:
    options: dict[str, str] = {}
    for line in text.splitlines():
        match = OPTION_RE.match(line)
        if not match or match["key"] not in OPTIONS:
            raise ValueError(f"Unrecognized cappa-cli option: {line!r}")
        options[match["key"]] = match["value"]
    return options


class CappaExtension(Extension):
    def extendMarkdown(self, md: Markdown) -> None:
        # Must outrank mkdocstrings' `:::` processor (75), whose pattern would otherwise
        # also match `::: cappa-cli ...` and treat the whole line as an import path.
        md.parser.blockprocessors.register(
            CappaBlockProcessor(md.parser), "cappa-cli", 80
        )


def makeExtension(**kwargs: Any) -> CappaExtension:
    return CappaExtension(**kwargs)
