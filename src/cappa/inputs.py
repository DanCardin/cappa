from __future__ import annotations

from typing import TYPE_CHECKING, Any, ClassVar, TextIO

import rich.prompt
from typing_extensions import Self

from cappa.type_view import Empty

if TYPE_CHECKING:
    pass


class Prompt(rich.prompt.Prompt):
    """Prompt the user for a value, returning the response.

    Examples:
        >>> from cappa import Arg, Prompt
        >>> arg = Arg(default=Prompt("Ask user for value"))
    """

    is_parsed: ClassVar[bool] = False
    accepts_input: ClassVar[bool] = True

    @classmethod
    def from_prompt(cls, prompt: Prompt | rich.prompt.Prompt) -> Self:
        if isinstance(prompt, cls):
            return prompt
        return cls(
            console=prompt.console,
            prompt=prompt.prompt,
            password=prompt.password,
            choices=prompt.choices,
            show_default=prompt.show_default,
            show_choices=prompt.show_choices,
        )

    def __call__(self, input: TextIO | None = None) -> Any:  # type: ignore[override]
        return super().__call__(default=Empty, stream=input)


class Confirm(rich.prompt.Confirm):
    """Prompt the user for a confirmation, returning `True`/`False`.

    Examples:
        >>> from cappa import Arg, Confirm
        >>> arg = Arg(default=Confirm("Confirm with user"))
    """

    is_parsed: ClassVar[bool] = False
    accepts_input: ClassVar[bool] = True

    @classmethod
    def from_confirm(cls, confirm: Confirm | rich.prompt.Confirm) -> Self:
        if isinstance(confirm, cls):
            return confirm
        return cls(
            console=confirm.console,
            prompt=confirm.prompt,
            password=confirm.password,
            choices=confirm.choices,
            show_default=confirm.show_default,
            show_choices=confirm.show_choices,
        )

    def __call__(self, input: TextIO | None = None) -> Any:  # type: ignore[override]
        return super().__call__(default=Empty, stream=input)
