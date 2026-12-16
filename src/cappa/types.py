from __future__ import annotations

from collections.abc import Hashable
from dataclasses import dataclass
from typing import (
    TYPE_CHECKING,
    Any,
    Generic,
    Protocol,
    TypeVar,
    Union,
)

from cappa.state import S, State

if TYPE_CHECKING:
    from cappa.command import Command, FinalCommand
    from cappa.invoke.types import InvokeCallable, Resolved
    from cappa.output import Output


T = TypeVar("T")
U = TypeVar("U")

CappaCapable = Union["InvokeCallable[T]", type[T], "Command[T]"]


class Backend(Protocol):
    """A callable which parses `argv` into the raw (field name to value) result.

    A backend which cannot support completion may set a `supports_completion = False`
    attribute on itself, which disables the `--completion` flag. Absent, it defaults to `True`.
    """

    def __call__(
        self,
        command: FinalCommand[T],
        argv: list[str],
        output: Output,
        prog: str,
        provide_completions: bool = False,
    ) -> tuple[Any, Command[T], dict[str, Any]]: ...  # pragma: no cover


@dataclass(kw_only=True)
class ParseResult(Generic[T, S]):
    """Result of parsing a command with all collected metadata.

    Attributes:
        root_command: The root command that was parsed.
        parsed_command: The selected command (may be a subcommand if one was invoked).
        instance: The deferred instantiated command object.
        implicit_deps: Mapping of command classes to their deferred instances, collected during parsing.
        output: The output handler for the command.
        state: The state object for the command.
    """

    root_command: Command[T]
    parsed_command: Command[T]
    instance: Resolved[T]
    implicit_deps: dict[Hashable, Any]
    state: State[S]
    output: Output
