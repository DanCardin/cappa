from __future__ import annotations

import importlib.util
import logging
from collections.abc import Sequence
from typing import TYPE_CHECKING, Any, ClassVar

import cappa
from cappa.command import FinalCommand
from cappa.ext._render import (
    Group,
    arg_default,
    arg_names,
    collect_command,
    description,
    include_by_default,
    parse_bool,
    terminal_html,
)

try:
    importlib.util.find_spec("docutils")
except ImportError:  # pragma: no cover
    raise ImportError(
        "The ext.docutils package can only be used if 'docutils' is installed."
    )

from docutils import nodes
from docutils.parsers.rst import Directive, directives

if TYPE_CHECKING:
    from sphinx.application import Sphinx

log = logging.getLogger(__name__)


def setup(app: Sphinx) -> dict[str, Any]:  # pragma: no cover
    app.add_directive("cappa", CappaDirective)
    return {"parallel_read_safe": True}


class CappaDirective(Directive):
    has_content = False
    required_arguments = 1
    option_spec: ClassVar[dict[str, Any] | None] = {
        "style": directives.unchanged,
        "terminal-width": directives.unchanged,
        "help": directives.unchanged,
        "completion": directives.unchanged,
    }

    def run(self) -> Sequence[nodes.Node]:
        path = self.arguments[0]
        style = self.options.get("style", "terminal")
        terminal_width = int(self.options.get("terminal-width", "0"))

        default = include_by_default(style)
        command: FinalCommand[Any] = collect_command(
            path,
            help=parse_bool(self.options.get("help"), default=default),
            completion=parse_bool(self.options.get("completion"), default=default),
        )
        if style == "terminal":
            return render_to_terminal(command, terminal_width)

        if style == "native":
            return render_to_docutils(command, self.state.document)

        raise ValueError(f"Unrecognized style {style}")


def render_to_terminal(command: cappa.FinalCommand[Any], terminal_width: int):
    html = terminal_html(command, terminal_width)
    return [nodes.raw(text=html, format="html")]


def render_to_docutils(command: cappa.FinalCommand[Any], document: nodes.document):
    section = nodes.section()
    document.note_implicit_target(section)

    section += nodes.title(text=command.real_name())

    command_content = nodes.paragraph()
    section += command_content

    section += nodes.paragraph(text=description(command))

    for group in Group.collect(command):
        if group.options:
            section += nodes.subtitle(text=group.name)

            option = nodes.bullet_list()
            section += option

            for arg in group.options:
                option_content = nodes.list_item()
                option += option_content

                for name in arg_names(arg):
                    option_content += nodes.literal(text=name)

                default = arg_default(arg)
                if default is not None:
                    option_content += nodes.inline(text=" (")
                    option_content += nodes.literal(text=default)
                    option_content += nodes.inline(text=")")

                if arg.help:
                    option_content += nodes.inline(text=f": {arg.help}")

        for subcmd in group.subcommands:
            for o in subcmd.options.values():
                section += render_to_docutils(o, document)

    return [section]
