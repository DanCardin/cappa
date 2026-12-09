from __future__ import annotations

import typing
from dataclasses import dataclass, replace
from itertools import groupby
from typing import TYPE_CHECKING, Any, List, cast

from typing_extensions import Self, TypeAlias

from cappa.arg import Arg, FinalArg
from cappa.subcommand import FinalSubcommand

if TYPE_CHECKING:
    from cappa.command import FinalCommand
    from cappa.output import Displayable

Dimension: TypeAlias = typing.Tuple[int, int, int, int]


@dataclass(frozen=True)
class FieldGroup:
    """A group of arguments or a subcommand sharing the same field_name.

    Either `args` or `subcommand` will be set, never both.
    """

    field_name: str | None
    required: bool
    args: list[FinalArg[Any]] | None = None
    subcommand: FinalSubcommand | None = None


@dataclass(frozen=True)
class ArgGroup:
    """A group of arguments/subcommands organized by their Group."""

    name: str
    field_groups: list[FieldGroup]

    @staticmethod
    def _by_group_key(
        arg: FinalArg[Any] | FinalSubcommand,
    ) -> tuple[int, int, str, bool]:
        return arg.group.key

    @staticmethod
    def _by_group(arg: FinalArg[Any] | FinalSubcommand) -> str:
        return arg.group.name

    @classmethod
    def collect(
        cls, command: FinalCommand[Any], include_hidden: bool = False
    ) -> list[ArgGroup]:
        """Collect and group arguments from a command by their Group."""
        sorted_args = sorted(command.all_arguments, key=cls._by_group_key)

        result: list[ArgGroup] = []
        for name, args in groupby(sorted_args, key=cls._by_group):
            items = [a for a in args if include_hidden or not a.hidden]

            field_grouped: dict[str | None, list[FinalArg[Any] | FinalSubcommand]] = {}
            for item in items:
                field_name = item.field_name or None
                if field_name not in field_grouped:
                    field_grouped[field_name] = []
                field_grouped[field_name].append(item)

            field_groups: list[FieldGroup] = []
            for field_name, items in field_grouped.items():
                first_item = items[0]
                if isinstance(first_item, FinalArg):
                    if not all(isinstance(item, FinalArg) for item in items):
                        raise ValueError(  # pragma: no cover
                            f"FieldGroup with field_name={field_name!r} contains mixed types: "
                            f"Args and Subcommands cannot share the same field_name"
                        )
                    group_args = cast(List[FinalArg[Any]], items)

                    required_values = {arg.required for arg in group_args}
                    assert len(required_values) == 1, (
                        f"All items with field_name={field_name!r} must have the same "
                        f"required value, got: {required_values}"
                    )
                    required = required_values.pop()
                    field_groups.append(
                        FieldGroup(field_name, required, args=group_args)
                    )
                else:
                    assert len(items) == 1
                    assert isinstance(first_item, FinalSubcommand)
                    field_groups.append(
                        FieldGroup(
                            field_name,
                            first_item.required,
                            subcommand=first_item,
                        )
                    )

            result.append(cls(name=name, field_groups=field_groups))

        return result


if TYPE_CHECKING:
    from rich.markdown import Markdown
    from rich.text import Text

    TextComponent = typing.Union[Text, Markdown, str]
    ArgFormat: TypeAlias = typing.Union[
        TextComponent,
        typing.Callable[[Arg[Any]], typing.Union[TextComponent, None]],
    ]
    ArgFormats: TypeAlias = typing.Sequence[ArgFormat]


class HelpFormattable(typing.Protocol):
    left_padding: Dimension
    arg_format: ArgFormat | ArgFormats | None
    default_format: str

    def long(
        self, command: FinalCommand[Any], prog: str
    ) -> list[Displayable]: ...  # pragma: no cover

    def short(
        self, command: FinalCommand[Any], prog: str
    ) -> Displayable: ...  # pragma: no cover


@dataclass(frozen=True)
class HelpFormatter(HelpFormattable):
    left_padding: Dimension = (0, 0, 0, 2)
    arg_format: ArgFormat | ArgFormats | None = None
    default_format: str = "(Default: {default})"

    default: typing.ClassVar[HelpFormatter]

    def long(self, command: FinalCommand[Any], prog: str) -> list[Displayable]:
        from cappa.help.rich import render_formatter_long

        return render_formatter_long(self, command, prog)

    def short(self, command: FinalCommand[Any], prog: str) -> Displayable:
        from cappa.help.rich import render_formatter_short

        return render_formatter_short(self, command, prog)

    def with_arg_format(
        self, _format: ArgFormat | tuple[ArgFormat, ...], *formats: ArgFormat
    ) -> Self:
        fmt = cast(
            "tuple[ArgFormat, ...]",
            _format if isinstance(_format, tuple) else (_format,),
        )
        return replace(self, arg_format=(*fmt, *formats))

    def with_default_format(self, format: str) -> Self:
        return replace(self, default_format=format)


HelpFormatter.default = HelpFormatter()
