from __future__ import annotations

import re
import string
import sys
from dataclasses import dataclass
from functools import cache
from typing import TYPE_CHECKING, Any, TextIO, Union

if TYPE_CHECKING:
    from rich.console import Console, RenderableType
    from rich.text import Text
    from rich.theme import Theme

    from cappa.command import FinalCommand

    Displayable = RenderableType
    Outputable = Union[list[Displayable], Displayable, "Exit", str, Any, None]  # noqa: UP007  # "Exit" forward reference

__all__ = [
    "Displayable",
    "Exit",
    "HelpExit",
    "Output",
    "error_format",
    "error_format_without_short_help",
    "output_format",
    "theme",  # noqa: F822  # pyright: ignore[reportUnsupportedDunderAll]
]


class Exit(SystemExit):
    def __init__(
        self,
        message: list[Displayable] | Displayable | None = None,
        *,
        command: FinalCommand[Any] | None = None,
        code: str | int | None = 0,
        prog: str | None = None,
    ):
        self.message = message
        self.prog = prog
        self.command = command
        super().__init__(code)


class HelpExit(Exit):
    def __init__(
        self,
        message: list[Displayable] | Displayable,
        *,
        code: str | int | None = 0,
        prog: str | None = None,
    ):
        super().__init__(code=code, prog=prog)
        self.message = message


class RawExit(Exit):
    """An `Exit` whose message is written verbatim.

    Unlike a plain `Exit`, the message is not subject to rich markup, wrapping, or styling, which
    would otherwise corrupt output that is consumed by a program (e.g. shell completion source).
    """


output_format: str = "{message}"
error_format: str = "{short_help}\n\n[red]Error[/red]: {message}"
error_format_without_short_help: str = "[red]Error[/red]: {message}"


@dataclass(init=False)
class Output:
    """Output sink for CLI std out and error streams.

    For simple customization (namely disabling color and overriding the theme),
    `invoke` and `parse` accept `color` and `theme` arguments, which internally
    configure the `output_console` and `error_console` fields.

    For more involved customization, an Output object can be supplied into either `invoke`
    or `parse` functions as well.

    Note, all input arguments to Output are optional.

    Arguments:
        output_console: Output sink, defaults to printing to stdout.
        error_console: Error sink, defaults to printing to stderr.
        output_format: Format string through which output_console output will be
            formatted. The following format string named format arguments can be used
            in `output_format`: prog, code, message.
        error_format: Format string through which output_console error will be
            formatted. The following format string named format arguments can be used
            in `error_format`: prog, code, message, help, short_help.

    Examples:
        >>> output = Output()
        >>> output = Output(error_format="{prog}: error: {message}")
    """

    def __init__(
        self,
        output_console: Console | None = None,
        error_console: Console | None = None,
        output_format: str = output_format,
        error_format: str = error_format,
    ):
        self._output_console = output_console
        self._error_console = error_console
        self.output_format = output_format
        self.error_format = error_format

    @property
    def output_console(self) -> Console:
        if self._output_console is None:
            self._output_console = _make_console(sys.stdout)
        return self._output_console

    @output_console.setter
    def output_console(self, value: Console) -> None:
        self._output_console = value

    @property
    def error_console(self) -> Console:
        if self._error_console is None:
            self._error_console = _make_console(sys.stderr)
        return self._error_console

    @error_console.setter
    def error_console(self, value: Console) -> None:
        self._error_console = value

    def color(self, value: bool = True):
        """Override the default `color` setting (None), to an explicit True/False value."""
        self.output_console.no_color = not value
        self.error_console.no_color = not value
        return self

    def theme(self, t: Theme | None):
        """Override the default Theme, or reset the theme back to default (with `None`)."""
        if t is None and self._output_console is None and self._error_console is None:
            # Lazily created consoles already use the default theme.
            return

        from cappa.themes import default_theme

        self.output_console.push_theme(t or default_theme)
        self.error_console.push_theme(t or default_theme)

    def exit(
        self,
        e: Exit,
        help: list[Displayable] | None = None,
        short_help: Displayable | None = None,
    ):
        """Print a `cappa.Exit` object to the appropriate console."""
        if isinstance(e, RawExit):
            if e.message is not None:
                self.output_console.out(str(e.message), highlight=False)
            return

        if e.code == 0:
            self.output(e, help=help, short_help=short_help)
        else:
            self.error(e, help=help, short_help=short_help)

    def __call__(
        self,
        message: Outputable,
        **context: Displayable | list[Displayable] | None,
    ):
        """Output a message to the `output_console`, exactly equivalent to `Output.output`."""
        self.output(message, **context)

    def output(
        self,
        message: Outputable,
        **context: Displayable | list[Displayable] | None,
    ):
        """Output a message to the `output_console`.

        Additional `**context` can be supplied into the `output_format` string template.
        """
        message = self._format_message(
            self.output_console, message, self.output_format, **context
        )
        self.write(self.output_console, message)

    def error(
        self,
        message: Outputable,
        **context: Displayable | list[Displayable] | None,
    ):
        """Output a message to the `error_console`.

        Additional `**context` can be supplied into the `error_format` string template.
        """
        message = self._format_message(
            self.error_console, message, self.error_format, **context
        )
        self.write(self.error_console, message)

    def _format_message(
        self,
        console: Console,
        message: Outputable,
        format: str,
        **context: Displayable | list[Displayable] | None,
    ) -> Text | str | None:
        from rich.text import Text

        code: int | str | None = None
        prog = None
        if isinstance(message, Exit):
            code = message.code
            prog = message.prog
            message = message.message

        if message is None:
            return None

        text = rich_to_ansi(console, message)

        inner_context = {
            "code": code or 0,
            "prog": prog,
            "message": text,
        }

        context = {"short_help": None, "help": None, **context}

        # Rendering is expensive (`help`, in particular, is the full help table), so
        # only render the values that the format string actually references.
        used = _format_fields(format)
        rendered_context = {
            k: rich_to_ansi(console, v) if v else ""
            for k, v in context.items()
            if k in used
        }
        final_context = {**inner_context, **rendered_context}

        return Text.from_markup(format.format(**final_context).strip())

    def write(self, console: Console, message: Text | str | None):
        if message is None:
            return

        console.print(message, overflow="ignore", crop=False)


@cache
def _format_fields(format: str) -> frozenset[str]:
    return frozenset(
        re.split(r"[.\[]", name, maxsplit=1)[0]
        for _, name, _, _ in string.Formatter().parse(format)
        if name
    )


def _make_console(file: TextIO) -> Console:
    from rich.console import Console

    from cappa.themes import default_theme

    return Console(file=file, theme=default_theme)


def rich_to_ansi(console: Console, message: Outputable) -> str:
    from rich.markup import escape

    with console.capture() as capture:
        if isinstance(message, list):
            for m in message:  # pyright: ignore
                console.print(m)
        else:
            console.print(message)

    return escape(capture.get().strip())


def __getattr__(name: str) -> object:
    if name == "theme":
        from cappa.themes import default_theme

        return default_theme
    if name == "Displayable":
        from rich.console import RenderableType

        return RenderableType
    raise AttributeError(f"module {__name__!r} has no attribute {name!r}")
