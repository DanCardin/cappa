from typing import TYPE_CHECKING

from cappa.base import collect, command, invoke, invoke_async, parse, parse_async
from cappa.command import Alias, Command, FinalCommand
from cappa.completion.types import Completion
from cappa.default import Default, Env, ValueFrom
from cappa.file_io import FileMode
from cappa.help import HelpFormattable, HelpFormatter
from cappa.invoke.types import Dep, Self
from cappa.output import Exit, HelpExit, Output
from cappa.parse import default_parse, unpack_arguments
from cappa.registry import Registry, default_registry
from cappa.state import State
from cappa.subcommand import FinalSubcommand, Subcommand, Subcommands
from cappa.type_view import Empty, EmptyType

# isort: split
from cappa.arg import Arg, ArgAction, FinalArg, Group, NumArgs
from cappa.destructure import Destructured

# isort: split
from cappa.parser import RawOption, Value, backend

if TYPE_CHECKING:
    from cappa import argparse as argparse
    from cappa.inputs import Confirm as Confirm
    from cappa.inputs import Prompt as Prompt

# `Prompt` and `Confirm` subclass `rich.prompt` types, and `argparse` is only needed
# for the argparse backend, so they are imported on first access to avoid paying for
# them as a side effect of `import cappa`.
_LAZY_IMPORTS = {
    "Prompt": ("cappa.inputs", "Prompt"),
    "Confirm": ("cappa.inputs", "Confirm"),
    "argparse": ("cappa.argparse", None),
}


def __getattr__(name: str) -> object:
    if name in _LAZY_IMPORTS:
        import importlib

        module_name, attr = _LAZY_IMPORTS[name]
        module = importlib.import_module(module_name)
        value = module if attr is None else getattr(module, attr)
        globals()[name] = value
        return value
    raise AttributeError(f"module 'cappa' has no attribute {name!r}")


__all__ = [
    "Alias",
    "Arg",
    "ArgAction",
    "Command",
    "Completion",
    "Confirm",
    "Default",
    "Dep",
    "Destructured",
    "Empty",
    "EmptyType",
    "Env",
    "Exit",
    "FileMode",
    "FinalArg",
    "FinalCommand",
    "FinalSubcommand",
    "Group",
    "HelpExit",
    "HelpFormattable",
    "HelpFormatter",
    "NumArgs",
    "Output",
    "Prompt",
    "RawOption",
    "Registry",
    "Self",
    "State",
    "Subcommand",
    "Subcommands",
    "Value",
    "ValueFrom",
    "argparse",
    "backend",
    "collect",
    "command",
    "default_parse",
    "default_registry",
    "invoke",
    "invoke_async",
    "parse",
    "parse_async",
    "unpack_arguments",
]
