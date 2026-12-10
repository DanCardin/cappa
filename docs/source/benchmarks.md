# Benchmarks

These benchmarks exist to give cappa a feedback loop on its own performance, and a rough
sense of where it sits relative to argparse, click, typer, and cyclopts. They are
microbenchmarks. In real life all of these libraries parse and dispatch "instantly" as far
as a human is concerned, so the interesting numbers are the relative ones, and what
causes them.

Each library implements the same git-like CLI (a root command plus ten subcommands) and
parses the same realistic argv, exercising a mix of positional arguments, short flags, and
string options.

```{include} _bench_table.md
```

## Reading the table

Rows are grouped by how the measurement was taken, so each group compares like with like.
Each library is measured in up to three ways:

- `warm`: the CLI definition is already built, and only the parse is timed.
- `cold`: the CLI definition is built inside the timed call, then parsed, in the same
  process.
- `e2e`: running the CLI in a fresh Python subprocess, which includes interpreter
  startup and imports. This is closest to what a user experiences.

What "building the definition" costs differs between libraries, which is why cold numbers
vary so much. Argparse eagerly constructs a full parser for the root command and for every
subcommand, whereas click's decorators only create lightweight objects, and it builds the
parser for just the command that was invoked. So click's cold numbers are far smaller than
argparse's. Either way, they are microseconds to a few milliseconds, which is small next to
the interpreter startup and imports that dominate the e2e rows.

`--help` is included because it is the one place where rendering, rather than parsing,
dominates.

Plain argparse and click do not render rich help, which makes them look better on
startup and `--help` than libraries that do. So `argparse-rich` (rich-argparse) and
`click-rich` (rich-click) are included as like-for-like comparisons. Typer renders its help
with rich already, so it plays that role itself, and, since it offers a comparable set of
features, it is the closest comparison to cappa.

The rich variants only differ where help is rendered, so they only have `--help` rows for
warm (and e2e rows, which include importing rich). Note that rich-argparse styles argparse's
existing text layout, rather than building a rich table or panel layout like click-rich,
typer, and cappa do, so its warm `--help` is cheaper by construction.

To regenerate the table after running the benchmarks locally:

```bash
make bench-docs
```

## Takeaways

### Argparse and click

Argparse is the fastest, unsurprisingly. It has no dependencies and does exactly as much
as you ask of it, which is also why it lacks many of the features that draw people to
click, typer, or cappa. Adding rich help rendering to it (or to click) moves it
noticeably closer to the rest of the pack.

### Typer and cappa

Cappa and typer provide a comparable feature set, so they are the most direct comparison.
Typer is click plus a type-annotation layer. Cappa is faster end-to-end and cold, while
typer is somewhat faster on warm parses and warm `--help`.

The cold and warm rows are small next to the interpreter startup and imports in the
end-to-end rows, which is what a user actually waits on, so the end-to-end numbers are the
fairest summary. Typer's cold row includes converting its annotations into click commands,
and cappa's includes introspecting types, signatures, and docstrings for the whole command
tree. Those are the costs of the type-driven declaration style that both provide.

### Cyclopts

Cyclopts is another library aiming at the same niche as typer, but with its own parser
rather than one built on click, which provides a sort of neat point of comparison with cappa
because most **other** options in the space are built on top of argparse or click.
It's pretty much on par/competitive with the other rich-using variants.

The design of this particular CLI includes root-level flags (`--verbose`, `--config`, and so on)
through a cyclopts "meta app" (which is the documented way to options that apply before the
subcommand). This causes parsing to happen twice, which makes up a majority of the warm cost
(~5ms, vs ~1ms for the same CLI without the meta app), so this particular benchmark is just not
particularly kind to Cyclopts (right now).

### Where cappa's time goes

Cappa does more than argparse does: type introspection, docstring and attribute-docstring
inference, dependency resolution, async and context-manager support, and rich-rendered
help. Those features have a cost, and these benchmarks are how that cost is kept
in check rather than something to hide.

For an end-to-end run, most of the time is Python itself and the standard library
modules every one of these libraries imports. Rich is only imported when there is output
to render, so a successful parse does not pay for it, whereas `--help` does. Help
rendering is then dominated by rich laying out the help table.

### What the benchmarks don't measure

These benchmarks use a CLI that is entirely self-contained. Cappa is also designed for
CLIs spread across many modules, where describing the CLI should not require importing
all of the code it might eventually call. With click, describing the CLI usually imports
the handlers too, so avoiding that means manually inlining imports. Cappa's
[`invoke` imports](invoke.md#implicit-invoke-imports) handle this by design, and the
[comparison](comparison.md) page covers the other differences. That kind of
startup saving grows with the size of your project, and is not something a
single-file benchmark can show.
