from __future__ import annotations

from dataclasses import dataclass

from cappa.docstring import ClassHelpText, get_attribute_docstrings


def test_attribute_docstring_single_line():
    @dataclass
    class SingleLineArgs:
        foo: int
        """A simple description."""

    result = get_attribute_docstrings(SingleLineArgs)
    assert result == {"foo": "A simple description."}


def test_attribute_docstring_indented_multiline():
    @dataclass
    class IndentedMultilineArgs:
        foo: int
        """First paragraph.

        Second paragraph.
        """

    result = get_attribute_docstrings(IndentedMultilineArgs)
    assert result == {"foo": "First paragraph.\n\nSecond paragraph."}


def test_attribute_docstring_indented_multiline_dedented():
    """Indented attribute docstrings must not be treated as Markdown code blocks."""

    @dataclass
    class IndentedDedentedArgs:
        foo: int
        """Summary line.

        Body paragraph that would have 8 spaces of indent before cleandoc,
        with a long enough body to wrap.
        """

    result = get_attribute_docstrings(IndentedDedentedArgs)

    # No leading spaces on continuation lines
    assert not any(line.startswith("    ") for line in result["foo"].splitlines())


def test_attribute_docstring_multiple_fields():
    @dataclass
    class MultipleFieldArgs:
        foo: int
        """Foo help.

        Foo body.
        """

        bar: str
        """Bar help."""

    result = get_attribute_docstrings(MultipleFieldArgs)
    assert result["foo"] == "Foo help.\n\nFoo body."
    assert result["bar"] == "Bar help."


def test_collect_help_text_without_docstring():
    @dataclass
    class NoDoc:
        foo: int

    help_text = ClassHelpText.collect(NoDoc)
    assert not help_text.summary
    assert not help_text.body
    assert help_text.args == {}
