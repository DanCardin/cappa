# Completion

```{note}
This feature is only supported when using the [cappa.backend](./backends.md).
```

Completion support is enabled by default. You can disable completion by sending
`completion=False` into your [parse](cappa.parse) or [invoke](cappa.invoke)
call.

By default, this adds a `--completion [generate/complete]` argument to the
resultant CLI. You can customize the name/visibility/help/etc of that argument
by supplying an [Arg](cappa.Arg) to the same argument (`completion=Arg(...)`).

## Enabling Completions

```{note}
Currently supported shells for completions include:

- Zsh
- Bash
- Fish

Submissions for additional shell support is very welcome.
```

### Shell detection

`generate` and `install` target the shell you are currently running, which is found by
inspecting the parent processes of the CLI (using `ps`). Where that is unavailable, or no
known shell is found, `$SHELL` (your login shell) is used instead.
Completion **requests** (`--completion complete`) do not detect a shell at all.

### Installing

```bash
mycli --completion install
```

`--completion install` writes the `$SHELL`-specific completion source to that
shell's conventional per-user location, and prints where it went:

- Bash: `$XDG_DATA_HOME/bash-completion/completions/mycli` (defaults to
  `~/.local/share`). Requires the `bash-completion` package.
- Zsh: `~/.zfunc/_mycli`. `~/.zfunc` must be on your `fpath` before `compinit`
  runs, e.g. `fpath+=~/.zfunc` in `~/.zshrc`.
- Fish: `$XDG_CONFIG_HOME/fish/completions/mycli.fish` (defaults to
  `~/.config`).

Installation never edits your shell-rc files. Re-running it overwrites the
previously installed file. Restart your shell afterwards.

### Generating

`--completion generate` instead outputs the `$SHELL`-specific source to stdout,
if you would rather put it somewhere else yourself.

```bash
mycli --completion generate > ~/.mycli.sh
```

## Completable Values

Currently cappa supports completions for

- `--option` long/short names
- Subcommand names
- Argument values

  By default this does local file completion for most argument types.

  If the argument defines logical "choices" (Enum, Union of Literals), those
  choices will be completed instead.

## Custom Completions

Any [Arg](cappa.Arg) can supply a `completion=function` argument to produce
arbitrary completions for that field. `function` (in this case) should be a
function which accepts a string (the partial string to complete), and returns a
list of [Completion](cappa.Completion)

```python
import cappa

def names(partial: str) -> list[cappa.Completion]:
    names = ['Lucy', 'Bob', 'Ron']
    return [
        cappa.Completion(name, help='Available Names')
        for name in names
        if name.startswith(partial)
    ]

cappa.Arg(..., completion=names)
```
