"""Rendering extensions shared by the docutils and mkdocs extensions."""

from __future__ import annotations

import importlib
import io
from dataclasses import dataclass
from typing import Any

from rich.console import Console

import cappa
from cappa.default import Default
from cappa.help import ArgGroup, HelpFormatter
from cappa.output import Displayable
from cappa.themes import default_theme

FONT_FAMILY = (
    """font-family:Menlo,"DejaVu Sans Mono",consolas,"Courier New",monospace"""
)


def parse_bool(value: str | None, *, default: bool) -> bool:
    if value is None:
        return default
    if value.lower() not in ("true", "false"):
        raise ValueError(f"Expected 'true' or 'false', got {value!r}")
    return value.lower() == "true"


def include_by_default(style: str) -> bool:
    """Return whether the style includes the help/completion arguments, absent an explicit option.

    The `terminal` style mirrors the real `--help` output, so it does. The `native` style is a
    reference listing, where repeating them for every command is noise.
    """
    return style == "terminal"


def collect_command(
    path: str, *, help: bool = True, completion: bool = True
) -> cappa.FinalCommand[Any]:
    """Import the object at the `module.path.Object` path, and collect it into a command."""
    module_path, item_name = path.rsplit(".", 1)
    module = importlib.import_module(module_path)
    return cappa.collect(getattr(module, item_name), help=help, completion=completion)


def terminal_html(command: cappa.FinalCommand[Any], terminal_width: int) -> str:
    """Render the `--help` text, as it would appear in a terminal, to HTML."""
    raw_help: list[Displayable] = HelpFormatter.default.long(
        command, command.real_name()
    )

    line_wrap = ""
    if terminal_width == 0:
        line_wrap = "white-space: pre-wrap;"
        terminal_width = 99999

    console = Console(
        record=True,
        theme=default_theme,
        file=io.StringIO(),
        soft_wrap=True,
        width=terminal_width,
    )
    console.print(*raw_help)

    style = " ".join([line_wrap, FONT_FAMILY])

    code_format = f'<pre style="{style}"><code>{{code}}</code></pre>'
    return console.export_html(inline_styles=True, code_format=code_format)


def description(command: cappa.FinalCommand[Any]) -> str:
    parts = [part for part in (command.help, command.description) if part]
    return "\n\n".join(parts)


def arg_names(arg: cappa.FinalArg[Any]) -> list[str]:
    names = arg.names()
    if names:
        return list(names)
    return [f"{arg.field_name} {arg.value_name.upper()}"]


def arg_default(arg: cappa.FinalArg[Any]) -> str | None:
    assert isinstance(arg.default, Default)
    return arg.show_default.format_default(arg.default, "{default}") or None


@dataclass
class Group:
    """The args and subcommands of one `ArgGroup`, split apart."""

    name: str
    options: list[cappa.FinalArg[Any]]
    subcommands: list[cappa.FinalSubcommand]

    @classmethod
    def collect(cls, command: cappa.FinalCommand[Any]) -> list[Group]:
        groups: list[Group] = []
        for group in ArgGroup.collect(command):
            options: list[cappa.FinalArg[Any]] = []
            subcommands: list[cappa.FinalSubcommand] = []
            for field_group in group.field_groups:
                if field_group.args:
                    options.extend(field_group.args)
                else:
                    assert field_group.subcommand
                    subcommands.append(field_group.subcommand)
            groups.append(cls(group.name, options, subcommands))
        return groups


def render_markdown(command: cappa.FinalCommand[Any], level: int = 2) -> str:
    """Render the CLI structure as native markdown sections, mirroring the docutils "native" style."""
    lines = [f"{'#' * level} {command.real_name()}", ""]

    text = description(command)
    if text:
        lines += [text, ""]

    for group in Group.collect(command):
        if group.options:
            lines += [f"**{group.name}**", ""]
            for arg in group.options:
                item = ", ".join(f"`{name}`" for name in arg_names(arg))

                default = arg_default(arg)
                if default is not None:
                    item += f" (`{default}`)"
                if arg.help:
                    item += f": {arg.help}"
                lines.append(f"- {item}")
            lines.append("")

        for subcommand in group.subcommands:
            for option in subcommand.options.values():
                lines += [render_markdown(option, level + 1)]

    return "\n".join(lines)
