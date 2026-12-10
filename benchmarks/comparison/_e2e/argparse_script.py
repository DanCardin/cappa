from __future__ import annotations

import argparse
import os
import sys

if os.environ.get("BENCH_RICH"):
    from rich_argparse import RichHelpFormatter as _Formatter
else:
    _Formatter = argparse.HelpFormatter

p = argparse.ArgumentParser(prog="vcs", formatter_class=_Formatter)
p.add_argument("--verbose", "-v", action="store_true")
subs = p.add_subparsers(dest="subcommand")

clone_p = subs.add_parser("clone", formatter_class=_Formatter)
clone_p.add_argument("url")
clone_p.add_argument("path", nargs="?")
clone_p.add_argument("--branch", "-b")
clone_p.add_argument("--depth", type=int)
clone_p.add_argument("--recurse-submodules", action="store_true")
clone_p.add_argument("--no-tags", action="store_true")
clone_p.add_argument("--shallow-since")

commit_p = subs.add_parser("commit", formatter_class=_Formatter)
commit_p.add_argument("--message", "-m")
commit_p.add_argument("--amend", action="store_true")
commit_p.add_argument("--no-edit", action="store_true")
commit_p.add_argument("--author")
commit_p.add_argument("--allow-empty", action="store_true")
commit_p.add_argument("--file", "-F")

status_p = subs.add_parser("status", formatter_class=_Formatter)
status_p.add_argument("pathspec", nargs="*")
status_p.add_argument("--short", "-s", action="store_true")
status_p.add_argument("--branch", "-b", action="store_true")
status_p.add_argument("--porcelain", action="store_true")

log_p = subs.add_parser("log", formatter_class=_Formatter)
log_p.add_argument("paths", nargs="*")
log_p.add_argument("--oneline", action="store_true")
log_p.add_argument("--graph", action="store_true")
log_p.add_argument("--all", action="store_true")
log_p.add_argument("--max-count", "-n", type=int)
log_p.add_argument("--author")
log_p.add_argument("--since")
log_p.add_argument("--until")

if __name__ == "__main__":
    p.parse_args(sys.argv[1:])
