---
schema_version: "2.0.0"
id: "tech:pyre"
record_revision: 2
kind: "developer_tool"
name: "Pyre"
aliases: ["pyre-checker"]
summary: "Pyre is Meta's former Python static type checker and Pysa security analyser; its upstream repository is archived, with type checking replaced by Pyrefly and Pysa moved out."
primary_category: "quality-security"
subcategory: "static-analysis-typing"
tags: ["open-source", "python", "typed", "cli-first", "code-review", "ci-cd", "sast"]
maintainer:
  name: "Meta"
  type: "company"
  url: "https://pyre-check.org"
external_ids:
  github_repo: "facebook/pyre-check"
links:
  official_site: "https://pyre-check.org"
  documentation: "https://pyre-check.org/docs/"
  repository: "https://github.com/facebook/pyre-check"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/facebook/pyre-check/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project; upstream repository is archived, so no new releases are expected from it."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos"]
languages: ["Python"]
software_status:
  state: "archived"
  replaced_by: null
  note: "Archived upstream: Pyre type checking was replaced by Pyrefly and the Pysa security analyser moved to facebook/Pysa, per the archived repository."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.9.23"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2019-08-07"
fit:
  use_when:
    - statement: "A legacy estate still pinned to Pyre/Pysa needs its existing .pyre_configuration gates maintained during migration."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "New Python projects, which should adopt mypy/pyright (or Pyrefly) instead of an archived checker."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Proven incremental checking plus Pysa taint analysis at Meta scale, balanced against archived upstream and migration debt."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:mypy"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Migrate Pyre type-check gates to mypy for new Python projects."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:pyright"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Migrate Pyre type-check gates to Pyright when IDE-served checking is preferred."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:pyrefly"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "The Pyre repository is archived and its type checking was replaced by Pyrefly, making Pyrefly the successor alternative."
    status: "verified"
    evidence_ids: ["ev-002", "ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["workspace_read", "watchman_optional"]
  trust_notes: "Archived upstream receives no security fixes; freeze Pyre/Pysa use to legacy estates and plan migration off it."
evidence:
  - id: "ev-001"
    claim: "Pyre is released on GitHub under the MIT license."
    source_url: "https://github.com/facebook/pyre-check"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "The Pyre repository is archived: type checking was replaced by Pyrefly and Pysa moved to its own repository."
    source_url: "https://github.com/facebook/pyre-check"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official meta/pyre-check release v0.9.23 confirms latest stable version 0.9.23."
    source_url: "https://github.com/meta/pyre-check/releases/tag/v0.9.23"
    source_tier: "tier1_official_primary"
    version_scope: "0.9.23"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official meta/pyre-check releases page publishes the Pyre release history used for tracked majors."
    source_url: "https://github.com/meta/pyre-check/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Pyrefly site describes Pyrefly as a fast Python type checker and language server."
    source_url: "https://pyrefly.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact final Pyre release was not pinned in this entry; check the archived repository before pinning legacy versions."
  - "Pyrefly/Pysa successor packaging and migration paths were not pinned here; confirm on Meta's successor pages."
spec:
  interface: "cli"
  install_methods: ["pip"]
  primary_workflows: ["static_type_checking", "security_analysis", "ci_type_gate"]
  config_files: [".pyre_configuration", ".pyre_configuration.local"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Pyre

## Overview
Pyre was Meta's performant, incremental Python type checker (PEP 484 compliant, with a client/server/watchman workflow) and host of Pysa, an interprocedural taint analyser for security vulnerabilities. The upstream repository is now archived: Meta states Pyre type checking has been replaced by Pyrefly and Pysa has moved to its own repository, so Pyre is a legacy/migration entry rather than a new adoption.

## When to use
- Maintaining existing Pyre/Pysa gates in legacy estates while planning migration.
- Reading historical Pyre/Pysa configurations and findings during that migration.

## When to avoid
- New Python projects; adopt mypy, Pyright, or Pyrefly instead of an archived checker.
- Any use requiring security fixes or support from upstream Pyre releases.

## Installation and setup
Legacy Pyre installs from PyPI (pin the final version your estate uses):

```bash
pip install pyre-check
pyre --version
pyre check
```

Requirements and watchman integration vary by final release; follow the archived docs for the pinned version.

## Configuration and usage
Pyre projects configure checking in `.pyre_configuration`:

```toml
project_directory = "."
source_directories = ["src"]
```

For Pysa, security models/queries live in the successor `facebook/Pysa` repository, not in archived Pyre.

## Limitations and trade-offs
- Archived upstream: no new Python-version support guarantees, features, or security fixes.
- Migration to Pyrefly/mypy/pyright requires re-baselining type errors and replacing Pysa models/queries.

## Security and trust
- Treat archived Pyre as frozen legacy tooling: pin it, isolate it in CI, and schedule removal.
- Pysa successor code must be reviewed separately; do not assume archived Pyre findings pipelines stay maintained.

## Version notes
- The repository archive notice supersedes release tracking; do not plan upgrades from Pyre itself.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Pyre is released on GitHub under the MIT license. | https://github.com/facebook/pyre-check | 2026-12-11 |
| `ev-002` | The Pyre repository is archived: type checking was replaced by Pyrefly and Pysa moved to its own repository. | https://github.com/facebook/pyre-check | 2026-12-11 |

**Unknowns:** Exact final Pyre release was not pinned in this entry; check the archived repository before pinning legacy versions. Pyrefly/Pysa successor packaging and migration paths were not pinned here; confirm on Meta's successor pages.
