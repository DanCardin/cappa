from __future__ import annotations

import functools
from dataclasses import dataclass
from typing import Annotated, Any

import pytest

import cappa
from cappa.command import FinalCommand
from tests.utils import Backend, backends


@pytest.fixture(params=[False, True], ids=["default", "custom"])
def registry(request: pytest.FixtureRequest) -> cappa.Registry:
    return cappa.Registry() if request.param else cappa.default_registry


def make_command(use_first: bool, registry: cappa.Registry) -> type:
    @cappa.command(registry=registry)
    class Root:
        if use_first:

            @cappa.command(help="First application only", registry=registry)
            def first(self) -> None:
                pass

        else:

            @cappa.command(help="Second application only", registry=registry)
            def second(self) -> None:
                pass

    return Root


@backends
def test_factory_commands_stay_separate(
    backend: Backend, registry: cappa.Registry, capsys: Any
):
    first = make_command(True, registry)
    first_command: FinalCommand[Any] = cappa.collect(first, registry=registry)
    assert first_command.subcommand is not None
    assert list(first_command.subcommand.options) == ["first"]

    second = make_command(False, registry)
    for cls, own_name, other_name in (
        (first, "first", "second"),
        (second, "second", "first"),
        (make_command(True, registry), "first", "second"),
    ):
        command: FinalCommand[Any] = cappa.collect(cls, registry=registry)
        assert command.subcommand is not None
        assert list(command.subcommand.options) == [own_name]
        assert isinstance(
            cappa.parse(cls, argv=[own_name], backend=backend, registry=registry), cls
        )
        with pytest.raises(cappa.Exit):
            cappa.parse(cls, argv=[other_name], backend=backend, registry=registry)
        capsys.readouterr()
        with pytest.raises(cappa.Exit):
            cappa.parse(cls, argv=["--help"], backend=backend, registry=registry)
        help_text = capsys.readouterr().out
        assert own_name in help_text
        assert other_name not in help_text


@backends
def test_same_named_static_commands_invoke_their_own_function(
    backend: Backend, registry: cappa.Registry
):
    def factory(value: str) -> type:
        @cappa.command(registry=registry)
        class Root:
            @staticmethod
            @cappa.command(registry=registry)
            def show() -> str:
                return value

        return Root

    first = factory("first")
    second = factory("second")
    for cls, expected in ((first, "first"), (second, "second"), (first, "first")):
        assert (
            cappa.invoke(cls, argv=["show"], backend=backend, registry=registry)
            == expected
        )


@backends
def test_descriptor_and_alias_members(backend: Backend, registry: cappa.Registry):
    @cappa.command(registry=registry)
    class Root:
        @staticmethod
        @cappa.command(registry=registry)
        def static(value: int) -> int:
            return value

        @classmethod
        @cappa.command(registry=registry)
        def class_method(cls, value: int) -> int:
            return value

        @cappa.command(registry=registry)
        def original(self) -> None:
            pass

        alias = original
        del original

    command = cappa.collect(Root, registry=registry)
    assert command.subcommand is not None
    assert list(command.subcommand.options) == ["static", "class-method", "original"]
    for argv in (["static", "1"], ["class-method", "1"], ["original"]):
        assert isinstance(
            cappa.parse(Root, argv=argv, backend=backend, registry=registry), Root
        )


@backends
def test_subclasses_keep_their_own_method_declarations(
    backend: Backend, registry: cappa.Registry
):
    @cappa.command(registry=registry)
    class Parent:
        @cappa.command(help="Parent implementation", registry=registry)
        def action(self) -> None:
            pass

    @cappa.command(registry=registry)
    class Child(Parent):
        @cappa.command(help="Child implementation", registry=registry)
        def action(self) -> None:
            pass

    parent_command = cappa.collect(Parent, registry=registry)
    child_command = cappa.collect(Child, registry=registry)
    assert parent_command.subcommand is not None
    assert child_command.subcommand is not None
    assert parent_command.subcommand.options["action"].help == "Parent implementation"
    assert child_command.subcommand.options["action"].help == "Child implementation"
    assert isinstance(
        cappa.parse(Child, argv=["action"], backend=backend, registry=registry), Child
    )


@backends
def test_wrapped_methods_are_collected(backend: Backend, registry: cappa.Registry):
    def decorate(fn: Any) -> Any:
        @functools.wraps(fn)
        def wrapper(*args: Any, **kwargs: Any) -> Any:
            return fn(*args, **kwargs)

        return wrapper

    @cappa.command(registry=registry)
    class Root:
        @decorate
        @cappa.command(registry=registry)
        def wrapped(self) -> None:
            pass

        @cappa.command(registry=registry)
        def plain(self) -> None:
            pass

    command = cappa.collect(Root, registry=registry)
    assert command.subcommand is not None
    assert list(command.subcommand.options) == ["wrapped", "plain"]
    for argv in (["wrapped"], ["plain"]):
        assert isinstance(
            cappa.parse(Root, argv=argv, backend=backend, registry=registry), Root
        )


@dataclass
class PassThroughInner:
    color: Annotated[str, cappa.Arg(long=True)]


@dataclass
class PassThroughSub:
    pass


@dataclass
class PassThroughRoot:
    inner: Annotated[PassThroughInner, cappa.Arg(destructure=True)]
    sub: cappa.Subcommands[PassThroughSub]


class SpyRegistry(cappa.Registry):
    """Records every lookup so tests can prove nothing bypassed it."""

    def __init__(self) -> None:
        super().__init__()
        self.gets: list[Any] = []

    def get(self, obj: Any) -> Any:
        self.gets.append(obj)
        return super().get(obj)


def test_command_get_and_collect_default_to_default_registry():
    @cappa.command
    class Root:
        @cappa.command(help="Registered in default")
        def action(self) -> None:
            pass

    assert Root in cappa.default_registry
    command: FinalCommand[Any] = cappa.Command.get(Root).collect()  # pyright: ignore
    assert command.subcommand is not None
    assert command.subcommand.options["action"].help == "Registered in default"


def test_command_get_and_collect_pass_explicit_registry_through():
    spy = SpyRegistry()
    cappa.Command.get(PassThroughRoot, registry=spy).collect(registry=spy)  # pyright: ignore

    # Root, the destructured Inner, and the subcommand Sub all resolved via `spy`.
    assert {PassThroughRoot, PassThroughInner, PassThroughSub} <= set(spy.gets)
