"""
Shared argv constants for cross-library CLI benchmarks.

All implementations (cappa, click, typer, cyclopts, argparse) describe the same
git-like CLI and parse identical argv vectors so results are directly comparable.

CLI shape:

  vcs [--verbose] [--config PATH] [--work-tree PATH] <subcommand>

  init    [PATH] [--bare] [--branch/-b BRANCH] [--template TEMPLATE]
  clone   URL [PATH] [--branch/-b BRANCH] [--depth N]
              [--recurse-submodules] [--no-tags] [--shallow-since DATE]
  add     FILES... [--all/-A] [--update/-u] [--force/-f] [--patch/-p]
  commit  [--message/-m MSG] [--amend] [--no-edit]
              [--author AUTHOR] [--allow-empty] [--file/-F FILE]
  push    [REMOTE] [REFSPEC] [--force/-f] [--tags] [--set-upstream/-u]
              [--dry-run/-n] [--all]
  pull    [REMOTE] [REFSPEC] [--rebase] [--ff-only] [--no-commit]
  status  [PATHSPEC...] [--short/-s] [--branch/-b] [--porcelain]
  log     [PATHS...] [--oneline] [--graph] [--all] [--max-count/-n N]
              [--author FILTER] [--since DATE] [--until DATE]
  diff    [ARGS...] [--staged] [--stat] [--name-only]
  checkout TREEISH [--track] [--detach] [--branch/-b NEW_BRANCH]
"""

# Two flags on a deeply-nested subcommand, so minimal overhead.
ARGV_STATUS = ["status", "--short", "--branch"]

# Subcommand with a mix of string options and a flag.
ARGV_COMMIT = ["commit", "--message", "Initial commit", "--author", "Dan <dan@example.com>", "--amend"]

# Subcommand with the most options, so the primary regression target.
ARGV_LOG = ["log", "--oneline", "--graph", "--all", "--max-count", "50", "--since", "2024-01-01"]

# Subcommand with positional args plus options.
ARGV_CLONE = ["clone", "https://github.com/example/repo.git", "mydir", "--branch", "main", "--depth", "1"]

# Prints help and exits. e2e variants of this measure cold-start help cost.
ARGV_HELP = ["--help"]
