---
schema_version: "2.0.0"
id: "tech:ruff"
record_revision: 1
kind: "developer_tool"
name: "Ruff"
aliases: ["astral-ruff", "ruff-linter", "ruff-formatter"]
summary: "Extremely fast Rust-implemented Python linter and code formatter replacing Flake8, Black, isort, pyupgrade, and dozens of plugins in a single binary."
primary_category: "quality-security"
subcategory: "linting-formatting"
tags: ["open-source", "rust", "python", "linting", "formatting", "cli-first", "local-first"]
maintainer:
  name: "Astral"
  type: "company"
  url: "https://astral.sh"
external_ids:
  crates_crate: "ruff"
  purl: "pkg:pypi/ruff"
  github_repo: "astral-sh/ruff"
  pypi_package: "ruff"
  context7_id: "/astral-sh/ruff"
links:
  official_site: null
  documentation: "https://docs.astral.sh/ruff/"
  repository: "https://github.com/astral-sh/ruff"
  changelog: "https://github.com/astral-sh/ruff/releases"
  security_advisories: "https://github.com/astral-sh/ruff/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source CLI and language server distributed via PyPI, Homebrew, Cargo, and standalone binaries."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["Rust", "Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Pre-1.0 SemVer with rapid releases and broad rule coverage (800+ rules); v0.17.3 verified on 2026-12-01."
verification:
  status: "verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "0.17.3"
  tracked_majors: [{"major": "0", "status": "current", "released_at": "2022-08-27"}]
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": "2022-08-27"}]
fit:
  use_when:
    - statement: "You want sub-second Python linting, import sorting, and Black-compatible formatting in local editors, pre-commit hooks, and CI from one pyproject.toml section."
      evidence_ids: ["ev-002"]
    - statement: "You want to consolidate Flake8, Black, isort, bandit, and pyupgrade rules without managing a fragmented Python plugin environment."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You expect Ruff to replace static type checking (pair it with mypy, pyright, or ty for full type inference)."
      evidence_ids: ["ev-002"]
    - statement: "Your codebase depends on custom proprietary Flake8 AST plugins written in Python that cannot be mapped to built-in Ruff rules."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Delivers 10-100x faster checks than Python-based linters with zero runtime plugin execution, at the cost of not supporting arbitrary user-written Python plugins."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:python"
    relation: "works_with"
    source_version_range: ">=0.5"
    target_version_range: ">=3.8"
    conditions: "Parses and formats modern Python syntax with target-version awareness via pyproject.toml."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:uv"
    relation: "works_with"
    source_version_range: ">=0.5"
    target_version_range: null
    conditions: "Maintained by Astral alongside uv; runs cleanly via uvx ruff or uv run ruff in project dev dependencies."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:fastapi"
    relation: "works_with"
    source_version_range: ">=0.5"
    target_version_range: null
    conditions: "Includes FastAPI-specific lint rules (FAST prefix) plus async, Pydantic, and bugbear checks."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["workspace_read_write"]
  trust_notes: "Statically compiled Rust binary that parses Python ASTs without executing target project code; review --unsafe-fixes diffs carefully before committing."
evidence:
  - id: "ev-001"
    claim: "Ruff v0.17.3 is released on GitHub under the MIT license."
    source_url: "https://github.com/astral-sh/ruff/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.17.3"
    observed_at: "2026-12-01"
  - id: "ev-002"
    claim: "Official Astral docs document Ruff linter rules, Black-compatible formatter, native ruff server LSP, and pyproject.toml configuration."
    source_url: "https://docs.astral.sh/ruff/"
    source_tier: "tier1_official_primary"
    version_scope: "0.17.x"
    observed_at: "2026-12-01"
  - id: "ev-003"
    claim: "Official repository for Ruff contains source code, README, and project documentation."
    source_url: "https://github.com/astral-sh/ruff"
    source_tier: "tier1_official_primary"
    version_scope: "0.17.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official security page for Ruff provides the project vulnerability reporting and advisory channel."
    source_url: "https://github.com/astral-sh/ruff/security/advisories"
    source_tier: "tier1_official_primary"
    version_scope: "0.17.x"
    observed_at: "2026-12-11"
  - id: ev-005
    claim: "Tracked majors (0) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://pypi.org/pypi/ruff/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-006
    claim: "Tracked majors (0) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://pypi.org/pypi/ruff/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
unknowns:
  - "Exact timeline for a 1.0.0 stabilization release and future custom rule plugin support remains unconfirmed."
spec:
  interface: "cli"
  install_methods: ["uv", "pip", "homebrew", "cargo", "standalone_installer"]
  primary_workflows: ["linting", "formatting", "import_sorting", "autofix"]
  config_files: ["pyproject.toml", "ruff.toml", ".ruff.toml"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: true
---

# Ruff

## Overview
Ruff is an MIT-licensed Python linter and code formatter written in Rust by Astral. Designed as a drop-in replacement for Flake8 (plus dozens of common plugins such as `flake8-bugbear`, `flake8-bandit`, `pyupgrade`, and `isort`) and Black, Ruff runs as a single static binary with a built-in Language Server (`ruff server`) for instant editor diagnostics and save-on-format workflows.

## When to use
- Standardizing Python formatting, import ordering, and static lint checks across local development, pre-commit hooks, and CI pipelines.
- Accelerating lint gates on large Python monorepos where Python-implemented linters take tens of seconds or minutes.
- Adopting security-oriented AST rules (such as Bandit `S` rules) and framework rules (FastAPI `FAST`, Django `DJ`, NumPy `NPY`) without juggling conflicting Flake8 dependencies.

## When to avoid
- Relying on Ruff alone for static type verification; Ruff does not perform cross-file type inference and should be paired with a type checker.
- Codebases requiring custom internal Flake8 Python plugins that cannot be expressed through built-in Ruff rule sets.

## Installation and setup
Install Ruff as a project dev dependency with `uv` or invoke it ephemerally with `uvx`:

```bash
# Add to a uv-managed Python project
uv add --dev ruff==0.17.3

# Or run without installing
uvx ruff@0.17.3 check .
```

## Configuration and usage
Configure linter rules and formatter preferences directly inside `pyproject.toml`:

```toml
[tool.ruff]
target-version = "py312"
line-length = 100

[tool.ruff.lint]
select = ["E", "F", "I", "UP", "B", "SIM", "S", "FAST"]
ignore = ["E501"]

[tool.ruff.lint.per-file-ignores]
"tests/**/*.py" = ["S101"]

[tool.ruff.format]
quote-style = "double"
docstring-code-format = true
```

Run non-destructive checks in CI or apply safe autofixes locally:

```bash
# CI gate (fails on lint errors or unformatted files)
ruff check .
ruff format --check .

# Local autofix and format
ruff check --fix .
ruff format .
```

## Limitations and trade-offs
- Ruff operates syntactically and per-file; cross-module semantic analysis and full type checking still require dedicated tools.
- Because Ruff is pre-1.0 (`0.x`), minor upgrades can occasionally introduce new rules into broad categories (`ALL`) or promote preview rules; pin Ruff's exact version in CI and pre-commit configs.
- Passing `--unsafe-fixes` can change runtime semantics (for example modifying exception handling or unused expressions), so apply unsafe fixes interactively with `git diff` review.

## Security and trust
- Ruff parses Python source statically in Rust and never imports or executes target repository code, making it safe to run against untrusted pull requests.
- Enabling the `S` (flake8-bandit) rule group catches common Python pitfalls such as `subprocess` with `shell=True`, hardcoded secrets, and unsafe `pickle` or `yaml.load` calls.

## Version notes
- `v0.17.3` is the latest verified stable release as of 2026-12-01.
- Pin exact versions (`ruff==0.17.3`) in `pyproject.toml` and `.pre-commit-config.yaml` so formatting output stays deterministic across developer machines and CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `v0.17.3` and `MIT` license | GitHub releases | 2026-12-01 |
| `ev-002` | Rule sets, formatter, `ruff server` LSP, config | docs.astral.sh/ruff | 2026-12-01 |
| `ev-003` | Official repository | GitHub repository | 2026-12-11 |
| `ev-004` | Security advisories | Security advisories | 2026-12-11 |

**Unknowns:** Whether and when Astral will release Ruff `1.0.0` or add an official custom lint plugin API remains unverified.
