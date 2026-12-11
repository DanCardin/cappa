from __future__ import annotations

import ast
import inspect
import textwrap
import typing
from collections.abc import Callable
from dataclasses import dataclass
from functools import lru_cache
from inspect import cleandoc
from types import ModuleType

from typing_extensions import Self

try:
    import docstring_parser as _docstring_parser

    docstring_parser: ModuleType | None = _docstring_parser
except ImportError:  # pragma: no cover
    docstring_parser = None


@dataclass
class ClassHelpText:
    summary: str | None
    body: str | None
    args: dict[str, str]

    @classmethod
    def collect(cls, command: type | Callable[..., typing.Any]) -> Self:
        return _collect_help_text(command)  # type: ignore[return-value]


@lru_cache(maxsize=None)
def _collect_help_text(command: type | Callable[..., typing.Any]) -> ClassHelpText:
    args: dict[str, str] = {}

    doc = get_doc(command)
    if docstring_parser and not doc:
        # Parsing an empty docstring is not free (it compiles regexes), and yields nothing.
        summary = None
        body = None
    elif docstring_parser:
        parsed_help = docstring_parser.parse(doc)
        for param in parsed_help.params:
            args[param.arg_name] = param.description
        summary = parsed_help.short_description
        body = parsed_help.long_description
    else:
        doc_lines = inspect.cleandoc(doc).split("\n", 1)
        if len(doc_lines) == 1:
            summary = doc_lines[0]
            body = ""
        else:
            summary, body = doc_lines
            body = body.strip()

    try:
        ast_args = get_attribute_docstrings(command)
    except Exception:
        ast_args = {}

    args.update(ast_args)

    return ClassHelpText(summary=summary, body=body, args=args)


@lru_cache(maxsize=None)
def get_doc(cls: type | Callable[..., typing.Any]) -> str:
    """Lifted from dataclasses source."""
    doc = cls.__doc__ or ""

    # Dataclasses will set the doc attribute to the below value if there was no
    # explicit docstring. This is just annoying for us, so we treat that as though
    # there wasn't one.
    try:
        # In some cases fetching a signature is not possible.
        # But, we surely should not fail in this case.
        text_sig = str(inspect.signature(cls)).replace(" -> None", "")
    except (TypeError, ValueError):  # pragma: no cover
        text_sig = ""

    dataclasses_docstring = cls.__name__ + text_sig  # pyright: ignore

    if doc == dataclasses_docstring:
        return ""
    return doc


@lru_cache(maxsize=None)
def get_attribute_docstrings(
    command: type | Callable[..., typing.Any],
) -> dict[str, str]:
    result: dict[str, str] = {}

    raw_source = inspect.getsource(command)
    source = textwrap.dedent(raw_source)
    module = ast.parse(source)

    cls_node = module.body[-1]
    assert isinstance(cls_node, ast.ClassDef)

    last_assignment: ast.AnnAssign | None = None
    for node in cls_node.body:
        if isinstance(node, ast.Expr):
            if last_assignment:
                name = typing.cast(ast.Name, last_assignment.target).id
                value = typing.cast(ast.Constant, node.value).value
                result[name] = cleandoc(str(value))
                continue

        last_assignment = node if isinstance(node, ast.AnnAssign) else None

    return result
