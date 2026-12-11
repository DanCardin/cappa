"""Provides the names the docs snippets assume, so they can stay free of boilerplate.

Run with `make test-docs`.
"""

from __future__ import annotations

import dataclasses
import sys
import types
import typing

try:
    import pytest_markdown_docs.plugin as _plugin
except ImportError:  # pragma: no cover
    _plugin = None


class _SnippetModule(types.ModuleType):
    """Registers each snippet's module, so the classes it defines can resolve their own annotations."""

    def __init__(self, name: str):
        super().__init__(name)
        sys.modules[name] = self


if _plugin is not None:
    _plugin.types = types.SimpleNamespace(ModuleType=_SnippetModule)  # type: ignore


def pytest_markdown_docs_globals():
    import cappa

    # Snippets which parse without an explicit `argv` shouldn't see pytest's.
    sys.argv = ["example"]

    return {
        "cappa": cappa,
        "dataclass": dataclasses.dataclass,
        "dataclasses": dataclasses,
        "Annotated": typing.Annotated,
        "Optional": typing.Optional,
        "Literal": typing.Literal,
        "Arg": cappa.Arg,
        "Dep": cappa.Dep,
        "Group": cappa.Group,
        "Subcommand": cappa.Subcommand,
        "Subcommands": cappa.Subcommands,
        "command": cappa.command,
        "invoke": cappa.invoke,
        "parse": cappa.parse,
    }
