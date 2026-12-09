from __future__ import annotations

import enum
import sys
from dataclasses import dataclass
from typing import Any, Protocol, TypeVar

from typing_extensions import assert_never

from cappa.type_view import TypeView


class DocType(Protocol):
    documentation: str


try:
    from typing_extensions import Doc as TypingExtensionsDoc

    Doc: type[DocType] = TypingExtensionsDoc
except ImportError:  # pragma: no cover

    @dataclass
    class InternalDoc:
        documentation: str

    Doc = InternalDoc


__all__ = [
    "Doc",
    "T",
    "assert_never",
    "assert_type",
    "detect_choices",
    "find_annotations",
    "lazy_isinstance",
]


T = TypeVar("T")


def lazy_isinstance(obj: object, qualified_name: str) -> bool:
    """Check `isinstance` against a class by dotted name, without importing its module.

    If the module has not already been imported, `obj` cannot be an instance of
    one of its classes, so this returns `False` rather than paying for the import.
    """
    module_name, _, class_name = qualified_name.rpartition(".")
    module = sys.modules.get(module_name)
    return module is not None and isinstance(obj, getattr(module, class_name))


def find_annotations(type_view: TypeView[Any], kind: type[T]) -> list[T]:
    result: list[T] = []
    for annotation in type_view.metadata:
        if isinstance(annotation, kind):
            result.append(annotation)

        if isinstance(annotation, type) and issubclass(annotation, kind):
            result.append(annotation())

    return result


def assert_type(value: Any, typ: type[T]) -> T:
    assert isinstance(value, typ), value
    return value


def detect_choices(type_view: TypeView[Any]) -> list[str] | None:
    if type_view.is_optional:
        type_view = type_view.strip_optional()

    if type_view.is_subclass_of(enum.Enum):
        return [v.value for v in type_view.annotation]

    if type_view.is_subclass_of((list, set)) or type_view.is_variadic_tuple:
        type_view = type_view.inner_types[0]

    if type_view.is_union:
        if all(t.is_literal for t in type_view.inner_types):
            return [str(t.args[0]) for t in type_view.inner_types]

    if type_view.is_literal:
        return [str(t) for t in type_view.args]

    return None
