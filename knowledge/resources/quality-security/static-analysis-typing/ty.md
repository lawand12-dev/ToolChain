---
schema_version: "2.0.0"
id: "tech:ty"
record_revision: 1
kind: "developer_tool"
name: "ty (Astral)"
aliases: ["astral-ty"]
summary: "ty is Astral's Rust-implemented Python type checker and language server, offering fast incremental checking with configurable rules via `ty check` and pyproject.toml."
primary_category: "quality-security"
subcategory: "static-analysis-typing"
tags: ["open-source", "typed", "python", "rust", "lsp", "cli-first", "ci-cd", "local-first"]
maintainer:
  name: "Astral"
  type: "company"
  url: "https://astral.sh"
external_ids:
  github_repo: "astral-sh/ty"
links:
  official_site: null
  documentation: "https://docs.astral.sh/ty/"
  repository: "https://github.com/astral-sh/ty"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/astral-sh/ty/security/advisories"
license:
  spdx: "MIT"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "free"
  summary: "Open-source Python type checker from Astral (Ruff/uv makers); no SPDX licence is pinned for ty here."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Python", "Rust"]
software_status:
  state: "active"
  replaced_by: null
  note: "Rust implementation with `ty check` CLI and LSP server; targets Python 3.10+ code with bundled stubs, configurable rule levels, and editor integrations."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.4.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2025-12-16"
    - major: '1'
      status: current
      released_at: "2026-12-01"
fit:
  use_when:
    - statement: "Python teams wanting fast incremental type checking in editors and CI from the Astral toolchain alongside Ruff."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Codebases targeting Python <3.10 or relying on mypy/Pyright-specific plugins/guards the pinned ty version does not honour; verify coverage first."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Younger type-system coverage than mypy/Pyright: exotic constructs and plugin ecosystems need per-version verification on your code."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:mypy"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare ty's Rust incremental checker with mypy's mature plugin/type system for Python type gates."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:pyright"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare ty with Pyright's TypeScript-based checker and Pylance ecosystem for Python typing."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:ruff"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Pair ty type checking with Astral's Ruff lint/format in the same Python CI gate."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["workspace_read"]
  trust_notes: "ty analyses Python locally; pin versions/config and treat editor extensions as code. Licence terms were not pinned here."
evidence:
  - id: "ev-001"
    claim: "ty is Astral's open-source Python type checker published on GitHub; no SPDX licence is pinned for ty here."
    source_url: "https://github.com/astral-sh/ty"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official ty documentation describes the ty check command, configuration, rule levels, type-system features, and language server."
    source_url: "https://docs.astral.sh/ty/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "GitHub latest release confirms astral-sh/ty latest stable version 1.4.0 and license MIT (accessed 2026-12-12)."
    source_url: https://github.com/astral-sh/ty/releases/tag/1.4.0
    source_tier: tier2_registry_advisory
    version_scope: "1.4.0"
    observed_at: '2026-12-12'
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:ty: versions.tracked_majors (source: https://github.com/astral-sh/ty/releases).'
    source_url: https://github.com/astral-sh/ty/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable ty version was not pinned in this entry; check PyPI/GitHub releases before pinning."
  - "Licence terms were not pinned here; verify the licence of the exact distribution you ship."
  - "Type-system coverage versus mypy/Pyright evolves per release; verify pinned-version conformance on your codebase."
spec:
  interface: "cli"
  install_methods: ["uv", "pip", "cargo", "binary_release"]
  primary_workflows: ["type_checking", "language_server", "ci_type_gate"]
  config_files: ["pyproject.toml", "ty.toml"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: true
---

# ty (Astral)

## Overview
ty is an extremely fast Python type checker and language server written in Rust by Astral (the Ruff/uv team). `ty check` analyses projects with configurable rule levels, per-file overrides, suppression comments, and pyproject.toml configuration; a bundled LSP serves navigation, completions, and hints to editors. Officially it targets Python 3.10+ code (earlier targets may lack bundled stubs).

## When to use
- Python teams wanting fast incremental type checking in editors and CI from the Astral toolchain alongside Ruff.
- Large repos where checker latency (not just correctness) drives whether developers run type checks locally.

## When to avoid
- Codebases targeting Python <3.10 or relying on mypy/Pyright-specific plugins/guards the pinned ty version does not honour; verify coverage first.
- Runtime validation; static types erase and validate nothing at runtime.

## Installation and setup
Install ty pinned (uvx for ad-hoc checks, or as a project tool):

```bash
uvx ty check
# or pin it as a tool:
uv tool install ty
ty check
```

Standalone installers need no Python; uv/PyPI installs require Python 3.8+ for the installer itself, independent of the checked target version.

## Configuration and usage
Configure rule levels in pyproject.toml and check a package:

```toml
# pyproject.toml
[tool.ty]
python-version = "3.12"

[tool.ty.rules]
# elevate or silence specific rules as you adopt ty
```

```bash
ty check src/mypackage
```

Use `ty check --strict` only after the codebase passes at default levels.

Enable the editor extension/LSP for hover, navigation, and inlay hints, keeping the CI gate on the same pinned binary and config so diagnostics agree.

## Limitations and trade-offs
- Younger type-system coverage than mypy/Pyright: exotic constructs and plugin ecosystems need per-version verification on your code.
- Pre-3.10 targets can false-positive/negative from missing bundled stubs, per upstream docs.

## Security and trust
- ty reads/parses project Python locally and executes no project code; pin the binary and review editor extensions.
- Diagnostics can quote source text; scrub before sharing CI logs from sensitive repositories.

## Version notes
- ty releases are frequent (preview-era cadence is documented upstream); pin versions and diff new diagnostics before tightening rule levels.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | ty is Astral's open-source Python type checker published on GitHub; no SPDX licence is pinned for ty here. | https://github.com/astral-sh/ty | 2026-12-11 |
| `ev-002` | Official ty documentation describes the ty check command, configuration, rule levels, type-system features, and language server. | https://docs.astral.sh/ty/ | 2026-12-11 |

**Unknowns:** Exact latest stable ty version was not pinned in this entry; check PyPI/GitHub releases before pinning. Licence terms were not pinned here; verify the licence of the exact distribution you ship. Type-system coverage versus mypy/Pyright evolves per release; verify pinned-version conformance on your codebase.
