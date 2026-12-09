from __future__ import annotations

import re
import typing
from collections.abc import Iterable
from typing import Any, Sequence, cast

from rich.console import Console, NewLine
from rich.padding import Padding
from rich.table import Table
from rich.text import Text
from typing_extensions import TypeAlias, TypeIs

from cappa.arg import Arg, ArgAction, FinalArg
from cappa.help.base import ArgGroup, FieldGroup, HelpFormattable, HelpFormatter
from cappa.subcommand import FinalSubcommand
from cappa.typing import lazy_isinstance

if typing.TYPE_CHECKING:
    from rich.markdown import Markdown

    from cappa.command import FinalCommand
    from cappa.output import Displayable

TextComponent = typing.Union[Text, "Markdown", str]
ArgFormat: TypeAlias = typing.Union[
    TextComponent,
    typing.Callable[[Arg[Any]], typing.Union[TextComponent, None]],
]
ArgFormats: TypeAlias = typing.Sequence[ArgFormat]

# Text containing none of these renders identically as plain `Text`, which lets
# us avoid importing `rich.markdown` (and markdown_it/pygments) for `--help`.
_MARKDOWN_SYNTAX = re.compile(
    r"[\\`*_\[\]<>#~|&!]|[^\S ]|  |\A\s|\s\Z|^\s*(?:[-+=]|\d+[.)])", re.MULTILINE
)

# Simple inline code, such as the `--completion generate` in builtin help, is common
# enough that we render it ourselves, with the same style `Markdown` would use.
_CODE_SPAN = re.compile(r"`([\w\-./:=,]+(?: [\w\-./:=,]+)*)`")


def _code_span_text(text: str) -> Text | None:
    """Render `text` as `Text` if its only markdown is simple inline code, else `None`."""
    parts = _CODE_SPAN.split(text)
    if len(parts) == 1 or _MARKDOWN_SYNTAX.search("x".join(parts[::2])):
        return None

    return Text.assemble(
        *((part, "markdown.code" if i % 2 else "") for i, part in enumerate(parts))
    )


def text_or_markdown(
    text: str, *, style: str = "", bold: bool = False
) -> Text | Markdown:
    """Produce a `Text`, unless `text` has markdown syntax, in which case a `Markdown`."""
    if not style and not bold:
        code_text = _code_span_text(text)
        if code_text is not None:
            return code_text

    if _MARKDOWN_SYNTAX.search(text):
        from rich.markdown import Markdown

        return Markdown(f"**{text}**" if bold else text, style=style or "none")

    plain_style = f"bold {style}".strip() if bold else style
    return Text(text, style=plain_style)


def _default_arg_segments(
    help_formatter: HelpFormattable, arg: FinalArg[Any]
) -> list[TextComponent]:
    default = arg.show_default.format_default(
        arg.default, help_formatter.default_format
    )

    choices = ""
    if arg.choices:
        choices = "Valid options: " + ", ".join(arg.choices) + "."

    segments = (
        text_or_markdown(arg.help or ""),
        text_or_markdown(choices),
        text_or_markdown(default, style="dim italic"),
    )
    return [s for s, raw in zip(segments, (arg.help, choices, default)) if raw]


def format_arg_name(item: FieldGroup, delimiter: str, *, n: int = 0) -> str:
    """Format the name(s) of args/subcommands for display."""
    if item.args:
        parts: list[str] = []
        for arg in item.args:
            num_args = arg.num_args
            has_value = (
                not ArgAction.is_non_value_consuming(arg.action) and num_args.n != 0
            )

            arg_names = arg.names_str(delimiter, n=n)
            if not arg.is_option:
                arg_names = arg_names.upper()
                if num_args.n == -1:
                    arg_names = f"{arg_names} ..."

            text = f"[cappa.arg]{arg_names}[/cappa.arg]"

            if arg.is_option and has_value:
                name = arg.value_name.upper()
                if num_args.n == -1:
                    name = f"{name} ..."
                text = f"{text} [cappa.arg.name]{name}[/cappa.arg.name]"

            parts.append(text)
        combined = ", ".join(parts)
        return combined if item.required else f"[{combined}]"

    assert item.subcommand is not None
    arg_names = item.subcommand.names_str(",")
    return f"{{[cappa.subcommand]{arg_names}[/cappa.subcommand]}}"


def add_short_args(prog: str, arg_groups: list[ArgGroup]) -> str:
    segments: list[str] = [f"Usage: {prog}"]
    for group in arg_groups:
        for field_group in group.field_groups:
            segments.append(format_arg_name(field_group, ", ", n=1))
    return " ".join(segments)


def render_formatter_short(
    formatter: HelpFormatter, command: FinalCommand[Any], prog: str
) -> str:
    from cappa.help.base import ArgGroup

    arg_groups = ArgGroup.collect(command)
    return add_short_args(prog, arg_groups)


def format_subcommand_names(names: list[str]) -> str:
    return ", ".join(f"[cappa.subcommand]{a}[/cappa.subcommand]" for a in names)


def render_formatter_long(
    formatter: HelpFormatter,
    command: FinalCommand[Any],
    prog: str,
) -> list[Displayable]:
    from cappa.help.base import ArgGroup

    arg_groups = ArgGroup.collect(command)

    lines: list[Displayable] = []
    lines.append(add_short_args(prog, arg_groups))

    if command.help:
        lines.append(NewLine())
        lines.append(
            Padding(text_or_markdown(command.help, bold=True), formatter.left_padding)
        )
    if command.description:
        lines.append(NewLine())
        lines.append(
            Padding(text_or_markdown(command.description), formatter.left_padding)
        )

    console = Console()
    lines.extend(add_long_args(console, formatter, arg_groups))

    if command.epilog:
        lines.append(NewLine())
        lines.append(Padding(text_or_markdown(command.epilog), formatter.left_padding))

    return lines


def add_long_args(
    console: Console, help_formatter: HelpFormatter, arg_groups: list[ArgGroup]
) -> list[Table]:
    table = Table(box=None, expand=False, padding=help_formatter.left_padding)
    table.add_column(justify="left", ratio=1)
    table.add_column(style="cappa.help", ratio=2)

    for group in arg_groups:
        table.add_row(
            Text(group.name, style="cappa.group", justify="left"),
            Text(style="cappa.group"),
        )

        for field_group in group.field_groups:
            if field_group.args:
                combined = format_arg_name(field_group, ", ")

                help_text = format_args(console, help_formatter, *field_group.args)

                table.add_row(
                    Padding(combined, help_formatter.left_padding),
                    help_text,
                )

            else:
                assert field_group.subcommand
                subcommand = field_group.subcommand
                for option in subcommand.available_options():
                    table.add_row(
                        *format_subcommand(help_formatter, option, subcommand)
                    )

        table.add_row()

    return [table]


def format_args(
    console: Console, help_formatter: HelpFormattable, *args: FinalArg[Any]
) -> Displayable:
    """Format multiple args with the same field_name by concatenating their help texts."""
    segments: list[TextComponent] = []

    for arg in args:
        unknown_arg_format = help_formatter.arg_format
        if unknown_arg_format is None:
            segments.extend(_default_arg_segments(help_formatter, arg))
            continue

        if isinstance(unknown_arg_format, Iterable) and not isinstance(
            unknown_arg_format, str
        ):
            arg_format = cast(Sequence[ArgFormat], unknown_arg_format)
        else:
            arg_format = (unknown_arg_format,)

        for format_segment in arg_format:
            default = arg.show_default.format_default(
                arg.default, help_formatter.default_format
            )

            choices = ""
            if arg.choices:
                choices = "Valid options: " + ", ".join(arg.choices) + "."

            context: dict[str, Any] = {
                "help": arg.help or "",
                "default": default,
                "choices": choices,
                "arg": arg,
            }

            if callable(format_segment):
                format_segment = cast(TextComponent, format_segment(arg))

            format_segment_text = _get_text_component_text(format_segment)
            if not format_segment_text:
                continue

            formatted_text = format_segment_text.format(**context)
            segment = _replace_rich_text_component(format_segment, formatted_text)

            if segment:
                segments.append(segment)

    return _markdown_to_text(console, segments)


def _markdown_to_text(console: Console, renderables: Sequence[TextComponent]) -> Text:
    render_console = Console(soft_wrap=True)
    render_options = render_console.options.update(no_wrap=True, overflow="ignore")

    result = Text()
    for renderable in renderables:
        if _is_markdown(renderable):
            renderable_result = Text()
            for segment in render_console.render(renderable, render_options):
                text = segment.text
                if not text:
                    continue
                if text.startswith(" "):
                    text = " " + text.lstrip()
                if text.endswith(" "):
                    text = text.rstrip() + " "
                renderable_result.append(Text(text, style=segment.style or "", end=""))
            renderable_result.rstrip()
            if renderable_result:
                _append_to_text(result, renderable_result)
        else:
            if isinstance(renderable, str):
                renderable = Text.from_markup(renderable)

            _append_to_text(result, renderable)

    return result


def _is_markdown(c: object) -> TypeIs[Markdown]:
    return lazy_isinstance(c, "rich.markdown.Markdown")


def _append_to_text(text: Text, component: Text) -> None:
    if text:
        text.append("\n" if "\n" in text.plain else " ")
    text.append(component)


def _get_text_component_text(c: TextComponent) -> str:
    if isinstance(c, Text):
        return c.plain

    if _is_markdown(c):
        return c.markup

    return c


def _replace_rich_text_component(c: TextComponent, text: str) -> TextComponent:
    if isinstance(c, Text):
        return Text.from_markup(
            text,
            style=c.style,
            justify=c.justify,
            overflow=c.overflow,
            end=c.end,
        )

    if _is_markdown(c):
        from rich.markdown import Markdown

        return Markdown(
            text,
            code_theme=c.code_theme,
            justify=c.justify,
            style=c.style,
            hyperlinks=c.hyperlinks,
            inline_code_lexer=c.inline_code_lexer,
            inline_code_theme=c.inline_code_theme,
        )

    return text


def format_subcommand(
    help_formatter: HelpFormatter,
    command: FinalCommand[Any],
    subcommand: FinalSubcommand | None = None,
):
    canonical = command.real_name()
    parts = [f"[cappa.subcommand]{canonical}[/cappa.subcommand]"]
    if subcommand is not None:
        for alias in subcommand.visible_aliases_for(canonical):
            label = alias.name
            if alias.deprecated:
                label = f"{label} (deprecated)"
            parts.append(f"[cappa.subcommand]{label}[/cappa.subcommand]")
    return (
        Padding(", ".join(parts), help_formatter.left_padding),
        command.help,
    )
