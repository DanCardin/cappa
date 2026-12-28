"""A griffe extension, scoping `griffe check` to the public API.

Griffe treats every module without a leading underscore as public, which would report breaking
changes to internals (e.g. `cappa.completion.types`). The public API is what `cappa.__all__`
exports, plus the packages listed here (within them, griffe still honors `__all__`). Every other
module is marked non-public, which griffe skips entirely. Classes re-exported by `cappa.__all__`
are still checked, through their aliases.
"""

from __future__ import annotations

from typing import Any

from griffe import Extension, GriffeLoader, Module

# The root module itself, and these packages along with everything beneath them.
PUBLIC_PACKAGES = ("cappa.ext", "cappa.testing")

# Members of otherwise public classes, which are internal plumbing rather than API.
PRIVATE_MEMBERS = (
    "command.Command.get",
    "command.Command.collect",
    "subcommand.Subcommand.normalize",
    "arg.Arg.collect",
)


def is_public_module(path: str) -> bool:
    return path == "cappa" or any(
        path == name or path.startswith(f"{name}.") for name in PUBLIC_PACKAGES
    )


class PublicApi(Extension):
    def on_package(self, *, pkg: Module, loader: GriffeLoader, **kwargs: Any) -> None:
        self.apply(pkg)

        for path in PRIVATE_MEMBERS:
            try:
                pkg[path].public = False
            except KeyError:  # Not present in every version being compared.
                pass

    def apply(self, module: Module) -> None:
        if not is_public_module(module.path):
            module.public = False

        for submodule in module.modules.values():
            # Aliased modules (e.g. `cappa.argparse` shadowing stdlib `argparse`) are not ours to mark.
            if not submodule.is_alias:
                self.apply(submodule)
