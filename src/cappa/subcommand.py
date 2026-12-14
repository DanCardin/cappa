from __future__ import annotations

import dataclasses
from collections.abc import Callable, Iterable, Mapping
from typing import TYPE_CHECKING, Annotated, Any, TextIO, TypeAlias, cast

from cappa.arg import Group
from cappa.class_inspect import Field, extract_dataclass_metadata
from cappa.completion.types import Completion
from cappa.invoke.types import Resolved
from cappa.registry import Registry, default_registry
from cappa.state import State
from cappa.type_view import Empty, EmptyType, TypeView
from cappa.typing import T, assert_type, find_annotations

if TYPE_CHECKING:
    from cappa.arg import FinalArg
    from cappa.command import Alias, Command, FinalCommand
    from cappa.help import HelpFormattable
    from cappa.output import Output


DEFAULT_SUBCOMMAND_GROUP = Group(3, "Subcommands", section=1)


@dataclasses.dataclass(kw_only=True)
class Subcommand:
    """Describe a CLI subcommand.

    Arguments:
        field_name: Defaults to the name of the class, converted to dash case, but
            can be overridden here.
        required: Defaults to automatically inferring requiredness, based on whether the
            class's value has a default. By setting this, you can force a particular value.
        group: The subcommand group, for use in controlling help text for the subcommand, and
            where it is displayed. This can be any of: the string name (``'Subcommands'``),
            a 2-tuple of the `order` and the name (``(3, "Subcommands")``), or a :class:`Group`
            instance (``Group(3, 'Subcommands')``)
        hidden: Whether the argument should be hidden in help text. Defaults to False.
        options: A mapping of the subcommand names to the corresponding `Command` to which
            the subcommands refer. Unless imperatively constructing the CLI structure, this
            field should generally always be inferred automatically.
        types: Defaults to the class's annotated types, but can be overridden here.
    """

    field_name: str | EmptyType = Empty
    required: bool | None = None
    group: str | tuple[int, str] | Group = DEFAULT_SUBCOMMAND_GROUP
    hidden: bool = False
    has_value: bool = True

    options: Mapping[str, Command[Any]] = dataclasses.field(default_factory=lambda: {})
    types: Iterable[type | Callable[..., Any]] | EmptyType = Empty

    # Mapping of alias name -> (canonical name in `options`, Alias metadata).
    # Populated during `normalize` from each Command's `aliases` field; collisions raise.
    alias_map: dict[str, tuple[str, Alias]] = dataclasses.field(
        default_factory=lambda: {}
    )

    @classmethod
    def normalize_all(
        cls,
        *sources: tuple[Subcommand, TypeView[Any] | None]
        | type
        | Callable[..., Any]
        | None,
        registry: Registry,
        help_formatter: HelpFormattable | None = None,
        propagated_arguments: list[FinalArg[Any]] | None = None,
        state: State[Any] | None = None,
    ) -> FinalSubcommand | None:
        """Merge every source of subcommands into a single `FinalSubcommand`.

        `sources` is a mix of:
          - `(Subcommand, TypeView | None)`: an attribute source (a `Subcommand`-annotated
            field, or an explicit `Subcommand` in `Command.arguments`). At most one may be
            present, and its result is stored back onto the field/constructor arg.
          - a bare `type`/`Callable`: a method- or kwarg-declared subcommand option, which
            never stores a value.
          - `None`: marks the merged subcommand as optional (from the `Command.subcommands`
            kwarg's `None`-means-optional convention).

        When an attribute source coexists with valueless options, the merged subcommand
        becomes optional, since the field is left at its default whenever a valueless
        option is selected.
        """
        merged: Subcommand | None = None
        type_view: TypeView[Any] | None = None
        all_types: list[type | Callable[..., Any]] = []
        value_types: set[type | Callable[..., Any]] = set()
        has_none = False

        for source in sources:
            if source is None:
                has_none = True
            elif isinstance(source, tuple):
                subcommand, type_view = cast(
                    "tuple[Subcommand, TypeView[Any] | None]", source
                )
                if merged is not None:
                    raise ValueError(
                        "Only one subcommand field or argument is allowed per command."
                    )
                merged = subcommand
                types = list(
                    infer_types(
                        subcommand,
                        type_view if type_view is not None else TypeView(Any),
                    )
                )
                all_types.extend(types)
                value_types.update(types)
            else:
                all_types.append(source)

        if not all_types:
            return None

        has_mixed = bool(value_types) and len(all_types) != len(value_types)
        if merged is None:
            merged = Subcommand(
                field_name="subcommand",
                required=not has_none,
                has_value=False,
                types=all_types,
            )
        else:
            merged = dataclasses.replace(
                merged,
                types=all_types,
                required=False if (has_mixed or has_none) else merged.required,
            )

        return merged.normalize(
            type_view,
            registry=registry,
            help_formatter=help_formatter,
            propagated_arguments=propagated_arguments,
            state=state,
            value_types=frozenset(value_types) if has_mixed else None,
        )

    @classmethod
    def detect(cls, field: Field, type_view: TypeView[Any]) -> Subcommand | None:
        subcommands = find_annotations(type_view, Subcommand) or None

        field_metadata = extract_dataclass_metadata(field, Subcommand)
        if field_metadata:
            subcommands = field_metadata

        if not subcommands:
            return None

        assert len(subcommands) == 1
        return subcommands[0]

    def normalize(
        self,
        type_view: TypeView[Any] | None = None,
        field_name: str | None = None,
        *,
        registry: Registry,
        help_formatter: HelpFormattable | None = None,
        propagated_arguments: list[FinalArg[Any]] | None = None,
        state: State[Any] | None = None,
        value_types: frozenset[type | Callable[..., Any]] | None = None,
    ) -> FinalSubcommand:
        if type_view is None:
            type_view = TypeView(Any)

        field_name = field_name or assert_type(self.field_name, str)
        types = infer_types(self, type_view)
        required = infer_required(self, type_view)
        options = infer_options(
            self,
            types,
            registry=registry,
            help_formatter=help_formatter,
            propagated_arguments=propagated_arguments,
            state=state,
        )
        alias_map = build_alias_map(options)
        group = infer_group(self)
        value_options = _build_value_options(self, options, value_types)

        return FinalSubcommand(
            hidden=self.hidden,
            field_name=field_name,
            types=types,
            required=required,
            options=options,
            alias_map=alias_map,
            group=group,
            has_value=bool(value_options)
            if value_types is not None
            else self.has_value,
            value_options=value_options,
        )


@dataclasses.dataclass(kw_only=True)
class FinalSubcommand(Subcommand):
    """Post-normalization form of :class:`Subcommand` with narrowed field types.

    Produced exclusively by :meth:`Subcommand.normalize`.
    """

    field_name: str = ""  # pyright: ignore
    required: bool = False  # pyright: ignore
    group: Group = dataclasses.field(default_factory=lambda: DEFAULT_SUBCOMMAND_GROUP)  # pyright: ignore
    types: Iterable[type | Callable[..., Any]] = dataclasses.field(  # pyright: ignore[reportIncompatibleVariableOverride]
        default_factory=tuple
    )
    has_value: bool = True  # pyright: ignore
    options: Mapping[str, FinalCommand[Any]] = dataclasses.field(  # pyright: ignore
        default_factory=dict
    )
    value_options: frozenset[str] = dataclasses.field(
        default_factory=lambda: frozenset()
    )

    def resolve_name(self, name: str) -> str | None:
        """Return the canonical name for a typed-in name (canonical or alias).

        Returns `None` when `name` matches neither.
        """
        if name in self.options:
            return name
        if name in self.alias_map:
            return self.alias_map[name][0]
        return None

    def map_result(
        self,
        prog: str,
        parsed_args: dict[str, Any],
        *,
        output: Output,
        state: State[Any] | None = None,
        input: TextIO | None = None,
        registry: Registry = default_registry,
    ) -> tuple[Resolved[Any], dict[Any, Any]]:
        canonical = parsed_args.pop("__name__")
        option = self.options[canonical]
        return option.map_result(
            option,
            prog,
            parsed_args,
            output=output,
            state=state,
            input=input,
            registry=registry,
        )

    def available_options(self) -> list[FinalCommand[Any]]:
        return [o for o in self.options.values() if not o.hidden]

    def names(self) -> list[str]:
        return [n for n, o in self.options.items() if not o.hidden]

    def visible_aliases_for(self, canonical: str) -> list[Alias]:
        """Visible (non-hidden) aliases for the given canonical subcommand name."""
        command = self.options.get(canonical)
        if command is None:
            return []
        return [a for a in command.resolved_aliases() if not a.hidden]

    def all_visible_names(self) -> list[str]:
        """Canonical names plus visible aliases, in declaration order."""
        result: list[str] = []
        for name in self.names():
            result.append(name)
            for alias in self.visible_aliases_for(name):
                result.append(alias.name)
        return result

    def names_str(self, delimiter: str = ", ") -> str:
        return delimiter.join(self.names())

    def completion(self, partial: str):
        completions: list[Completion] = []
        for name in self.names():
            help = self.options[name].help
            candidates = [name, *(a.name for a in self.visible_aliases_for(name))]
            completions.extend(
                Completion(candidate, help=help)
                for candidate in candidates
                if partial in candidate
            )
        return completions


def _build_value_options(
    subcmd: Subcommand,
    options: dict[str, FinalCommand[Any]],
    value_types: frozenset[type | Callable[..., Any]] | None,
) -> frozenset[str]:
    if value_types is not None:
        return frozenset(
            name for name, cmd in options.items() if cmd.cmd_cls in value_types
        )
    if subcmd.has_value:
        return frozenset(options.keys())
    return frozenset()


def infer_types(
    arg: Subcommand, type_view: TypeView[Any]
) -> Iterable[type | Callable[..., Any]]:
    if arg.types is not Empty:
        return arg.types

    if type_view.is_union:
        return tuple(t.annotation for t in type_view.inner_types if not t.is_none_type)

    return (type_view.annotation,)


def infer_required(arg: Subcommand, annotation: TypeView[Any]) -> bool:
    if arg.required is not None:
        return arg.required

    return not annotation.is_optional


def infer_options(
    arg: Subcommand,
    types: Iterable[type | Callable[..., Any]],
    registry: Registry,
    help_formatter: HelpFormattable | None = None,
    propagated_arguments: list[FinalArg[Any]] | None = None,
    state: State[Any] | None = None,
) -> dict[str, FinalCommand[Any]]:
    from cappa.command import Command

    if arg.options:
        return {
            name: type_command.collect(
                registry=registry,
                propagated_arguments=propagated_arguments,
                state=state,
            )
            for name, type_command in arg.options.items()
        }

    options: dict[str, FinalCommand[Any]] = {}
    for type_ in types:
        type_command: Command[Any] = Command.get(  # pyright: ignore[reportUnknownVariableType,reportUnknownMemberType]
            type_, registry=registry, help_formatter=help_formatter
        )
        type_name = type_command.real_name()
        options[type_name] = type_command.collect(
            registry=registry,
            propagated_arguments=propagated_arguments,
        )

    return options


def build_alias_map(
    options: dict[str, FinalCommand[Any]],
) -> dict[str, tuple[str, Alias]]:
    """Build alias name -> (canonical, Alias) for a set of subcommand options.

    Raises `ValueError` on collisions: an alias matching another command's
    canonical name, an alias colliding with another alias, or an alias that
    duplicates its own canonical name.
    """
    alias_map: dict[str, tuple[str, Alias]] = {}
    for canonical, command in options.items():
        for alias in command.resolved_aliases():
            if alias.name == canonical:
                raise ValueError(
                    f"Subcommand '{canonical}' has an alias matching its own name."
                )
            if alias.name in options:
                raise ValueError(
                    f"Subcommand alias '{alias.name}' (for '{canonical}') "
                    f"collides with another subcommand's name."
                )
            if alias.name in alias_map:
                other_canonical, _ = alias_map[alias.name]
                raise ValueError(
                    f"Subcommand alias '{alias.name}' is declared on both "
                    f"'{other_canonical}' and '{canonical}'."
                )
            alias_map[alias.name] = (canonical, alias)
    return alias_map


def infer_group(arg: Subcommand) -> Group:
    name = None
    order = 3

    if isinstance(arg.group, Group):
        return arg.group

    if isinstance(arg.group, str):
        name = arg.group

    if isinstance(arg.group, tuple):
        order, name = arg.group

    assert name
    return Group(name=name, order=order)


Subcommands: TypeAlias = Annotated[T, Subcommand]
DEFAULT_SUBCOMMAND = Subcommand()
