# Documenting Your CLI (Sphinx/MkDocs)

Cappa can render your CLI directly into your project's documentation, so the docs
cannot drift from the code. It ships integrations for
[Sphinx](https://www.sphinx-doc.org/) (via docutils, as of version 0.16.0) and
[MkDocs](https://www.mkdocs.org/) (via [python-markdown](https://python-markdown.github.io/)).
Both take the module path to the CLI object as their only required argument, and
share the same two styles and options.

## Styles and options

- style: "native" or "terminal" (defaults to "terminal"). "terminal" renders the
  `--help` text as it would have rendered at the terminal. "native" renders the
  CLI structure as native sections/lists, which take on the styling of your theme.

- terminal-width: The fixed-width at which to render the terminal-style help
  text. Defaults to 0, which utilizes browser line-wrapping, although it will not
  look identical to the line-wrapping in the terminal. Set to e.g. 80 to render at
  a fixed width.

- help / completion: Whether to include the `-h/--help` and `--completion`
  arguments. Defaults to true for the "terminal" style, which mirrors the real
  `--help` output, and false for the "native" style, where repeating them under
  every command is just noise. Set like `:help: true` (Sphinx) or `help: true`
  (MkDocs) to include them, or `false` to omit them.

- heading-level (MkDocs only): The markdown heading level (1-6) of the CLI's own
  heading, for the "native" style. Defaults to 2. Subcommands nest one level
  below. Set it to one deeper than the heading the block sits under, like 3.
  (Sphinx nests sections automatically, so it has no equivalent.)

## Sphinx/Docutils

Load the extension in `conf.py`, by adding `"cappa.ext.docutils"` to the list of
extensions:

```python
extensions = [
    ...,
    "cappa.ext.docutils",
]
```

The default configuration is equivalent to:

```rst
.. cappa:: <required.module.path.to.Object>
   :style: terminal
   :terminal-width: 0
```

or with MyST:

````md
```{cappa} <required.module.path.to.Object>
:style: terminal
:terminal-width: 0
```
````

## MkDocs

Load the extension in `mkdocs.yml`, by adding `cappa.ext.mkdocs` to the list of
markdown extensions (this requires `markdown`, which MkDocs already depends on):

```yaml
markdown_extensions:
  - cappa.ext.mkdocs
```

The default configuration is equivalent to:

```md
::: cappa-cli <required.module.path.to.Object>
    style: terminal
    terminal-width: 0
    heading-level: 2
```

```{note}
The directive is named `cappa-cli`, rather than `cappa`, to stay unambiguous relative
to [mkdocstrings](https://mkdocstrings.github.io/), which could be used to document
cappa itself.
```
