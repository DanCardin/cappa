from __future__ import annotations

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[3]))

from benchmarks.comparison._cyclopts_app import build_app  # noqa: E402

app = build_app()

if __name__ == "__main__":
    app.meta(sys.argv[1:], exit_on_error=False)
