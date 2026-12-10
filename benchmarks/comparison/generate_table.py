#!/usr/bin/env python3
"""Generate a markdown benchmark table from pytest-benchmark JSON output.

Usage:
    pytest benchmarks/comparison --benchmark-json=bench.json -q
    python benchmarks/comparison/generate_table.py bench.json > docs/source/_bench_table.md
"""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path

# Rows are grouped by mode, then libraries, so that each group compares like with like.
MODE_ORDER = ["warm", "cold", "e2e"]

LIBRARY_ORDER = ["argparse", "argparse-rich", "click", "click-rich", "typer", "cyclopts", "cappa"]

SCENARIO_ORDER = ["status", "commit", "log", "clone", "help"]

SCENARIO_LABELS = {
    "status": "`status --short --branch`",
    "commit": "`commit -m ... --amend`",
    "log": "`log --oneline --graph ...`",
    "clone": "`clone URL ... --depth 1`",
    "help": "`--help`",
}


def fmt_time(seconds: float) -> str:
    us = seconds * 1e6
    if us >= 1000:
        return f"{us / 1000:.2f}ms"
    return f"{us:.1f}µs"


def main(json_path: str) -> None:
    data = json.loads(Path(json_path).read_text())

    pattern = re.compile(r"^test_bench_(\w+)\[(.+)\]$")

    results: dict[str, dict[str, float]] = {}
    scenarios_found: set[str] = set()

    for bench in data["benchmarks"]:
        m = pattern.match(bench["name"])
        if not m:
            continue
        scenario, library_id = m.group(1), m.group(2)
        results.setdefault(library_id, {})[scenario] = bench["stats"]["mean"]
        scenarios_found.add(scenario)

    scenarios = [s for s in SCENARIO_ORDER if s in scenarios_found]

    # Benchmark ids look like `<library>-<mode>`, e.g. `argparse-rich-warm`.
    by_mode: dict[str, dict[str, dict[str, float]]] = {}
    for benchmark_id, values in results.items():
        library, _, mode = benchmark_id.rpartition("-")
        by_mode.setdefault(mode, {})[library] = values

    modes = [m for m in MODE_ORDER if m in by_mode]
    modes += sorted(m for m in by_mode if m not in modes)

    header = ["Mode", "Library"] + [SCENARIO_LABELS.get(s, f"`{s}`") for s in scenarios]
    sep = [":---", ":---"] + [":---:" for _ in scenarios]

    rows = [
        "| " + " | ".join(header) + " |",
        "| " + " | ".join(sep) + " |",
    ]
    for mode in modes:
        libraries = [lib for lib in LIBRARY_ORDER if lib in by_mode[mode]]
        libraries += sorted(lib for lib in by_mode[mode] if lib not in libraries)
        for i, lib in enumerate(libraries):
            values = by_mode[mode][lib]
            cells = [f"**{mode}**" if i == 0 else "", lib] + [
                fmt_time(values[s]) if s in values else "n/a" for s in scenarios
            ]
            rows.append("| " + " | ".join(cells) + " |")

    print("\n".join(rows))


if __name__ == "__main__":
    if len(sys.argv) != 2:
        print(f"Usage: {sys.argv[0]} <benchmark.json>", file=sys.stderr)
        sys.exit(1)
    main(sys.argv[1])
