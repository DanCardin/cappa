.PHONY: install-lowest install test test-docs lint lint-base lint-312 lint-typos lint-examples lint-api docs docs-serve format bench bench-baseline bench-compare bench-libs bench-docs

install-lowest:
	uv sync --all-extras --resolution lowest-direct

install:
	uv sync --all-extras --resolution highest

test:
	@PYTEST_ARGS="$$(uv run --frozen python -c 'import sys; print("--ignore=tests/py312" if sys.version_info < (3,12) else "")')"; \
	uv run --frozen coverage run -m pytest src tests "$$PYTEST_ARGS"

# Runs the python snippets within the docs, see /conftest.py for the names they assume.
test-docs:
	uv run --frozen --all-extras pytest --markdown-docs docs/source README.md -o addopts="" --ignore=docs/source/conf.py --ignore=docs/source/changelog.md

coverage:
	uv run --frozen coverage combine
	uv run --frozen coverage report
	uv run --frozen coverage xml

lint:
	uv run --frozen ruff check src tests examples || exit 1
	uv run --frozen --all-extras mypy src tests || exit 1
	uv run --frozen --all-extras pyright src tests || exit 1
	uv run --frozen ruff format --check src tests || exit 1

lint-api:
	uv run --frozen griffe check cappa --search src --extensions scripts/griffe_public_api.py:PublicApi --against "$$(git describe --tags --abbrev=0)"

docs:
	uv run --frozen --group docs sphinx-build -W --keep-going -b html docs/source docs/build/html

docs-serve:
	rm -rf docs/build
	uv run --frozen --group docs sphinx-autobuild --host 0.0.0.0 docs/source docs/build/html

lint-examples:
	uv run --directory examples/defer_import_slow_startup --all-extras mypy -p defer_import || exit 1
	uv run --directory examples/defer_import_slow_startup --all-extras pyright defer_import || exit 1
	uv run --directory examples/defer_import_slow_startup --all-extras basedpyright defer_import || exit 1

lint-typos:
	typos

format:
	uv run --frozen ruff check src tests examples --fix
	uv run --frozen ruff format src tests examples

bench:
	uv run --frozen --group bench pytest benchmarks/ -v

bench-baseline:
	uv run --frozen --group bench pytest benchmarks/ -v --benchmark-save=baseline

bench-compare:
	uv run --frozen --group bench pytest benchmarks/ -v --benchmark-compare='*baseline*'

bench-libs:
	uv run --group bench pytest benchmarks/comparison/ -v --benchmark-group-by=func

bench-docs:
	uv run --group bench pytest benchmarks/comparison/ --benchmark-json=bench.json -q
	uv run python benchmarks/comparison/generate_table.py bench.json > docs/source/_bench_table.md

readme-image:
	FORCE_COLOR=true uv run --no-sync python readme.py --help | ansitoimg --title '' --width 80 docs/source/_static/example.svg
