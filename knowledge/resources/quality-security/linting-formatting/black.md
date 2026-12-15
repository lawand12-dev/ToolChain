---
schema_version: "2.0.0"
id: "tech:black"
record_revision: 2
kind: "developer_tool"
name: "Black"
aliases: ["black-formatter", "psf-black"]
summary: "Black is an uncompromising Python code formatter that rewrites source to a single deterministic style, configured via pyproject.toml and run locally or in CI."
primary_category: "quality-security"
subcategory: "linting-formatting"
tags: ["open-source", "formatting", "python", "cli-first", "ci-cd", "local-first"]
maintainer: {"name": "Python Software Foundation", "type": "foundation", "url": "https://www.python.org"}
external_ids:
  github_repo: "psf/black"
links:
  official_site: null
  documentation: "https://black.readthedocs.io/en/stable/"
  repository: "https://github.com/psf/black"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/psf/black/security/advisories"
license: {"spdx": "MIT", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "MIT-licensed open-source Python formatter distributed via PyPI.", "status": "verified", "evidence_ids": ["ev-001", "ev-002"]}
platforms: ["linux", "macos", "windows"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Opinionated formatter with minimal options (line length, target versions, excludes); CI check mode fails diffs, local mode rewrites files in place."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "26.12.0"
  lts: null
  tracked_majors:
    - major: '22'
      status: eol
      released_at: '2022-01-29'
    - major: '23'
      status: unknown
      released_at: '2023-02-01'
    - major: '24'
      status: unknown
      released_at: '2024-01-26'
    - major: '25'
      status: unknown
      released_at: '2025-01-29'
    - major: '26'
      status: current
      released_at: '2026-01-18'
fit:
  use_when:
    - statement: "Python projects wanting one deterministic format with no style debates, enforced by a CI check."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Codebases needing fine-grained per-construct formatting control; Black deliberately offers almost no knobs beyond line length and target versions."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Consistency and near-zero configuration, at the cost of large first-run diffs and accepting Black's choices on quotes, wrapping, and trailing commas."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:ruff", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Compare Black's single-style formatter with Ruff's formatter and linter for Python style gates.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:python", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Black formats Python source for interpreters/versions declared via target-version configuration.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - target_id: "tech:pre-commit"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Black documentation provides a pre-commit integration for running Black as a pre-commit hook."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["workspace_read"]
  trust_notes: "Black rewrites Python files locally; review first-run diffs like code changes, pin the version in CI, and treat pyproject config as reviewed code."
evidence:
  - {"id": "ev-001", "claim": "Black is released on GitHub under the MIT license.", "source_url": "https://github.com/psf/black", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official Black documentation describes formatting options, pyproject.toml configuration, and CI check mode.", "source_url": "https://black.readthedocs.io/en/stable/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-11"}
  - {id: "ev-003", claim: "Official psf/black release 26.12.0 confirms latest stable version 26.12.0.", source_url: "https://github.com/psf/black/releases/tag/26.12.0", source_tier: "tier1_official_primary", version_scope: "26.12.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official psf/black releases page publishes the 26.x release history used for tracked majors."
    source_url: "https://github.com/psf/black/releases"
    source_tier: "tier1_official_primary"
    version_scope: "26.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official psf/black releases page lists versioned Black releases."
    source_url: "https://github.com/psf/black/releases"
    source_tier: "tier1_official_primary"
    version_scope: "26.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Black documentation provides a pre-commit integration page for running Black as a pre-commit hook."
    source_url: "https://black.readthedocs.io/en/stable/integrations/pre-commit.html"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable Black version was not pinned in this entry; check PyPI/GitHub releases before pinning."
  - "Preview-style changes between releases can reformat code; pin versions and run a full-format commit on upgrade."
spec:
  interface: "cli"
  install_methods: ["pip", "pipx", "uv"]
  primary_workflows: ["code_formatting", "ci_format_check"]
  config_files: ["pyproject.toml"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Black

## Overview
Black is the self-styled Python formatter: it parses source and rewrites it to one deterministic style (double quotes, trailing commas where exploded, 88-column default line length) so whole teams stop debating formatting. It runs as a CLI or pre-commit hook, offers a `--check` CI mode that fails on unformatted code, and deliberately keeps configuration minimal.

## When to use
- Python projects wanting one deterministic format with no style debates, enforced by a CI check.
- Python services/libraries adopting a formatter for the first time or standardising many repos on one style.

## When to avoid
- Codebases needing fine-grained per-construct formatting control; Black deliberately offers almost no knobs beyond line length and target versions.
- Projects whose formatting rules are dictated by another tool's style guide in every detail; Black's opinionated defaults will conflict.

## Installation and setup
Install Black pinned (pipx isolates the CLI) and format once:

```bash
pipx install black
black --check .   # CI gate: exit non-zero if files would change
black .           # rewrite files in place
```

Commit the first full-format pass as its own change so blame/history stays readable, then turn on --check in CI.

## Configuration and usage
Configure only the essentials in pyproject.toml:

```toml
[tool.black]
line-length = 100
target-version = ['py312']
exclude = '/(\.venv|\.git)/'
```

Pair Black with a linter/import sorter (for example Ruff or isort) rather than expecting Black to report unused imports or style violations.

## Limitations and trade-offs
- Consistency and near-zero configuration, at the cost of large first-run diffs and accepting Black's choices on quotes, wrapping, and trailing commas.
- Black cannot preserve every intentional layout; generated code and string-heavy modules may need excludes or fmt-off/on comments used sparingly.

## Security and trust
- Black rewrites Python files locally; review first-run diffs like code changes, pin the version in CI, and treat pyproject config as reviewed code.
- Black only parses and rewrites source locally and executes no project code; still pin versions because formatter upgrades produce repo-wide diffs.

## Version notes
- Black minors occasionally change output under preview/new styles; treat upgrades as formatting changes and diff a representative sample before merging.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Black is released on GitHub under the MIT license. | https://github.com/psf/black | 2026-12-11 |
| `ev-002` | Official Black documentation describes formatting options, pyproject.toml configuration, and CI check mode. | https://black.readthedocs.io/en/stable/ | 2026-12-11 |

**Unknowns:** Exact latest stable Black version was not pinned in this entry; check PyPI/GitHub releases before pinning. Preview-style changes between releases can reformat code; pin versions and run a full-format commit on upgrade.
