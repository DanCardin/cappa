# Rich

## Color

Colored output, including help-text generation, is automatically enabled.
[invoke](cappa.invoke) or [parse](cappa.parse) both accept a
`color: bool = True` argument which can be used to enable/disable the colored
output directly. Alternatively, rich automatically respects the `NO_COLOR`
environment variable for disabling colored output.

By default, help text is interpreted as Markdown, so rich markup like `[bold]...[/bold]`
is not interpreted. To use rich markup in help text, supply an `arg_format` that is a
`Text` or string to the `HelpFormatter`. See
[help formatting](help.md#argument-help-formatting).

### Theming

You can define your own rich `Theme` object and supply it into
[invoke](cappa.invoke) or [parse](cappa.parse), which will used when rendering
help-text output (and error messaging).

Cappa's theme defines and uses the following style groups, which you would need
to also supply:

- `cappa.prog`
- `cappa.group`
- `cappa.arg`
- `cappa.arg.name`
- `cappa.subcommand`
- `cappa.help`

## Prompt/Confirm

Cappa integrates directly with `rich.prompt.Prompt`/`rich.prompt.Confirm`.

You can directly make use of confirm/prompt from within your code anywhere, and
it should "just work"

```python notest
from rich.prompt import Prompt

name = Prompt.ask("Enter your name")
```

Alternatively, a `Prompt` object can be used as a `default=` value for a
[cappa.Arg](cappa.Arg) instance (see also
[`cappa.Prompt`/`cappa.Confirm`](arg.md#promptconfirm)).

```python
import cappa
from io import StringIO
from rich.prompt import Prompt

@dataclass
class Test:
    name: Annotated[str, cappa.Arg(default=Prompt("Enter one of these", choices=['one', 'two', 'three']))]

result = parse(Test, input=StringIO("one\n"))
```

In the event the value for that argument was omitted at the command-line, the
prompt will be evaluated.

```{note}
Input prompts can be a hazard for testing. As such, you can supply `input=StringIO(...)` to
either of `parse`/`invoke` as a way to write tests that exercise the prompt code.
```

## Pretty Tracebacks

Pretty tracebacks can be a UX improvement for your CLI. Cappa does
not define any specific integration with rich for tracebacks, given that you
simply install rich's native traceback handler before calling parse/invoke.

```python
import cappa
from rich.traceback import install

def main():
    install(show_locals=True)
    cappa.invoke(...)
```
