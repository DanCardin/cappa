from collections.abc import Sequence
from dataclasses import dataclass
from typing import Annotated
from unittest.mock import Mock, patch

import pytest
from docutils import nodes
from docutils.core import publish_from_doctree  # pyright: ignore
from docutils.parsers.rst.states import Body, RSTStateMachine
from docutils.utils import new_document

import cappa
from cappa.ext.docutils import CappaDirective


@dataclass
class Foo:
    bar: int
    baz: Annotated[int, cappa.Arg(help="asdf")]


@cappa.command(help="has help", description="has description")
@dataclass
class Bar:
    bar: int = 4


@dataclass
class Subcommand:
    subcmd: cappa.Subcommands[Bar | Foo]


def create_directive(
    *,
    style: str,
    cls_name: str = "Foo",
    terminal_width: int = 0,
    **options: str,
):
    with patch("docutils.parsers.rst.states.Body.build_table"):
        state = Body(RSTStateMachine([], ""))

    state.document = new_document("<rst-doc>", None)
    return CappaDirective(
        "cappa",
        [f"tests.ext.test_docutils.{cls_name}"],
        {"style": style, "terminal-width": terminal_width, **options},
        [],  # type: ignore
        0,
        0,
        "",
        state,
        Mock(),
    )


def render(nodes: Sequence[nodes.Node]) -> str:
    doc = new_document("<rst-doc>", None)
    doc += nodes
    return publish_from_doctree(doc, writer_name="html").decode()  # pyright: ignore


def test_invalid():
    directive = create_directive(style="wat")
    with pytest.raises(ValueError):
        directive.run()


def test_terminal():
    directive = create_directive(style="terminal")
    nodes = directive.run()
    result = render(nodes)
    assert "Usage: foo" in result
    assert "BAR" in result
    assert "Show this message and exit." in result
    assert "asdf" in result


def test_terminal_help_opt_out():
    result = render(create_directive(style="terminal", help="false").run())
    assert "Show this message and exit." not in result


def test_native():
    directive = create_directive(style="native")
    nodes = directive.run()
    result = render(nodes)
    assert "<h1>foo</h1>" in result
    assert '<span class="section-subtitle">Arguments</span>' in result
    assert '<tt class="first docutils literal">bar BAR</tt>' in result
    assert "asdf" in result
    assert "Help" not in result
    assert "--help" not in result
    assert "--completion" not in result


def test_native_help_and_completion():
    directive = create_directive(style="native", help="true", completion="true")
    result = render(directive.run())
    assert '<span class="section-subtitle">Help</span>' in result
    assert (
        '<span class="pre">--help</span></tt><span>: Show this message and exit.</span>'
        in result
    )
    assert "--completion" in result

    result = render(create_directive(style="native", completion="true").run())
    assert "--completion" in result
    assert "--help" not in result


def test_invalid_bool():
    with pytest.raises(ValueError, match="Expected 'true' or 'false'"):
        create_directive(style="native", help="yes").run()


def test_has_help_desc():
    directive = create_directive(style="native", cls_name="Bar")
    nodes = directive.run()
    result = render(nodes)
    assert "has help" in result
    assert "has description" in result


def test_subcommand():
    directive = create_directive(style="native", cls_name="Subcommand")
    nodes = directive.run()
    result = render(nodes)
    assert "subcommand" in result


def test_terminal_width():
    directive = create_directive(style="terminal", terminal_width=60)
    nodes = directive.run()
    render(nodes)


def test_native_default():
    directive = create_directive(style="native", cls_name="Bar")
    result = render(directive.run())
    assert '<tt class="docutils literal">4</tt><span>)</span>' in result
