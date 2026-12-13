---
schema_version: "2.0.0"
id: "tech:pyrefly"
record_revision: 1
kind: "developer_tool"
name: "Pyrefly"
aliases: ["pyrefly-python"]
summary: "Pyrefly is Meta's Rust-implemented Python type checker and language server promising fast incremental checking for large codebases, configured via pyproject.toml."
primary_category: "quality-security"
subcategory: "static-analysis-typing"
tags: ["open-source", "typed", "python", "rust", "lsp", "cli-first", "ci-cd", "local-first"]
maintainer:
  name: "Meta"
  type: "company"
  url: "https://pyrefly.org"
external_ids:
  github_repo: "facebook/pyrefly"
links:
  official_site: "https://pyrefly.org"
  documentation: "https://pyrefly.org/en/latest/"
  repository: "https://github.com/facebook/pyrefly"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/facebook/pyrefly/security/advisories"
license:
  spdx: "MIT"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "free"
  summary: "Open-source Python type checker from Meta; no SPDX licence is pinned for Pyrefly here."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Python", "Rust"]
software_status:
  state: "active"
  replaced_by: null
  note: "Rust implementation with CLI (`pyrefly check`) plus LSP server; incremental analysis targets fast editor and CI feedback on large repos."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.5.3"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2025-06-10"
    - major: '1'
      status: current
      released_at: "2026-05-12"
fit:
  use_when:
    - statement: "Large Python codebases needing incremental type checking in editors and CI without mypy daemon juggling."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Codebases depending on mypy-specific plugins/guards Pyrefly does not yet honour in the pinned version; verify plugin coverage first."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Younger type-system coverage than mypy/Pyright: exotic typing constructs and plugins need per-version verification."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:mypy"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare Pyrefly's Rust incremental checker with mypy's mature plugin/type system for Python type gates."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:pyright"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare Pyrefly with Pyright's TypeScript-based checker and Pylance ecosystem for Python typing."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:ruff"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Pair Pyrefly type checking with Ruff lint/format in the same Python CI gate."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["workspace_read"]
  trust_notes: "Pyrefly analyses Python locally; pin versions/config and treat editor extensions as code. Licence terms were not pinned here."
evidence:
  - id: "ev-001"
    claim: "Pyrefly is Meta's open-source Python type checker published on GitHub; no SPDX licence is pinned for it here."
    source_url: "https://github.com/facebook/pyrefly"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Pyrefly documentation describes the CLI check command, configuration, type-system features, and language server."
    source_url: "https://pyrefly.org/en/latest/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "GitHub latest release confirms facebook/pyrefly latest stable version 1.5.3 and license MIT (accessed 2026-12-12)."
    source_url: https://github.com/facebook/pyrefly/releases/tag/1.5.3
    source_tier: tier2_registry_advisory
    version_scope: "1.5.3"
    observed_at: '2026-12-12'
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:pyrefly: versions.tracked_majors (source: https://github.com/facebook/pyrefly/releases).'
    source_url: https://github.com/facebook/pyrefly/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable Pyrefly version was not pinned in this entry; check PyPI/GitHub releases before pinning."
  - "Licence terms were not pinned here; verify the licence of the exact distribution you ship."
  - "Type-system coverage versus mypy/Pyright evolves per release; verify pinned-version conformance on your codebase."
spec:
  interface: "cli"
  install_methods: ["pip", "uv", "cargo"]
  primary_workflows: ["type_checking", "language_server", "ci_type_gate"]
  config_files: ["pyrefly.toml", "pyproject.toml"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: true
---

# Pyrefly

## Overview
Pyrefly is a fast Python type checker and language server written in Rust by Meta. `pyrefly check` type-checks projects using `pyproject.toml`/`pyrefly.toml` configuration (search paths, strictness, per-module overrides), reports diagnostics with rich context, and serves the same analysis to editors over LSP with incremental updates designed for large monorepos.

## When to use
- Large Python codebases needing incremental type checking in editors and CI without mypy daemon juggling.
- Teams evaluating Rust-speed checkers against mypy/Pyright on representative typed modules before standardising.

## When to avoid
- Codebases depending on mypy-specific plugins/guards Pyrefly does not yet honour in the pinned version; verify plugin coverage first.
- Runtime validation; static types erase and validate nothing at runtime.

## Installation and setup
Install Pyrefly pinned (uv/pip) and run a check:

```bash
uv tool install pyrefly
# or: pip install pyrefly
pyrefly check
```

Cargo installation suits Rust-toolchain environments; PyPI/uv installs are the normal Python-project route.

## Configuration and usage
Configure basics in pyproject.toml and gate narrowly first:

```toml
# pyproject.toml
[tool.pyrefly]
python-version = "3.12"
search-path = ["src"]

[tool.pyrefly.errors]
missing-import = "warn"
```

```bash
pyrefly check src/mypackage
```

Enable the editor LSP extension for inlay/hover feedback, but keep the CI gate on the same pinned binary/config so editor and pipeline diagnostics agree.

## Limitations and trade-offs
- Younger type-system coverage than mypy/Pyright: exotic typing constructs and plugins need per-version verification.
- Speed claims depend on incremental state and project shape; benchmark on the real repo before replacing an incumbent checker.

## Security and trust
- Pyrefly reads/parses project Python locally and executes no project code; pin the binary and review editor extensions.
- Diagnostics can quote source text; scrub before sharing CI logs from sensitive repositories.

## Version notes
- Pyrefly releases are frequent and tighten diagnostics; pin versions and diff new errors on a branch before enabling stricter rules.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Pyrefly is Meta's open-source Python type checker published on GitHub; no SPDX licence is pinned for it here. | https://github.com/facebook/pyrefly | 2026-12-11 |
| `ev-002` | Official Pyrefly documentation describes the CLI check command, configuration, type-system features, and language server. | https://pyrefly.org/en/latest/ | 2026-12-11 |

**Unknowns:** Exact latest stable Pyrefly version was not pinned in this entry; check PyPI/GitHub releases before pinning. Licence terms were not pinned here; verify the licence of the exact distribution you ship. Type-system coverage versus mypy/Pyright evolves per release; verify pinned-version conformance on your codebase.
