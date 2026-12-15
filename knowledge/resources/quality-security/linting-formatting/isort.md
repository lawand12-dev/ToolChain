---
schema_version: "2.0.0"
id: "tech:isort"
record_revision: 2
kind: "developer_tool"
name: "isort"
aliases: ["isort-imports"]
summary: "isort is a Python utility that sorts and sections import statements deterministically, with configuration in pyproject.toml/.isort.cfg and profiles for Black and other formatters."
primary_category: "quality-security"
subcategory: "linting-formatting"
tags: ["open-source", "formatting", "python", "cli-first", "ci-cd", "local-first"]
maintainer: {"name": "PyCQA", "type": "community", "url": "https://github.com/PyCQA/isort"}
external_ids:
  github_repo: "PyCQA/isort"
links:
  official_site: "https://pycqa.github.io/isort/"
  documentation: "https://isort.readthedocs.io/en/latest/quick_start/2.-cli.html"
  repository: "https://github.com/PyCQA/isort"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/PyCQA/isort/security/advisories"
license: {"spdx": "MIT", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "MIT-licensed open-source Python import sorter distributed via PyPI.", "status": "verified", "evidence_ids": ["ev-001", "ev-002"]}
platforms: ["linux", "macos", "windows"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Sorts imports into sections (future, stdlib, third-party, first-party, local) with wrap/combine options and named profiles including black."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "9.0.2"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2013-09-04'
    - major: '1'
      status: eol
      released_at: '2013-09-05'
      snapshot_path: "knowledge/versions/tech-isort/1.md"
      migration_url: "https://api.github.com/repos/PyCQA/isort/releases?per_page=100&page=1"
    - major: '3'
      status: eol
      released_at: '2014-12-22'
      snapshot_path: "knowledge/versions/tech-isort/3.md"
      migration_url: "https://api.github.com/repos/PyCQA/isort/releases?per_page=100&page=1"
    - major: '4'
      status: eol
      released_at: '2015-09-21'
      snapshot_path: "knowledge/versions/tech-isort/4.md"
      migration_url: "https://api.github.com/repos/PyCQA/isort/releases?per_page=100&page=1"
    - major: '5'
      status: eol
      released_at: '2020-07-04'
      snapshot_path: "knowledge/versions/tech-isort/5.md"
      migration_url: "https://api.github.com/repos/PyCQA/isort/releases?per_page=100&page=1"
    - major: '6'
      status: unknown
      released_at: '2025-01-27'
    - major: '7'
      status: unknown
      released_at: '2025-10-11'
    - major: '8'
      status: unknown
      released_at: '2026-02-19'
    - major: '9'
      status: current
      released_at: '2026-08-26'
fit:
  use_when:
    - statement: "Python projects whose import order churns in review and who want deterministic sections enforced in CI."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Repos already enforcing import order through Ruff's isort rules (I001) with no need for a second tool in the gate."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Fine-grained section/ordering control and formatter profiles, balanced against another pinned tool and config surface beside the formatter."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:python", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "isort operates on Python import statements and reads project layout from pyproject/setup.cfg configuration.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:ruff", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Compare standalone isort with Ruff's built-in import-sorting rules when consolidating Python lint/format tools.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:black", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "isort provides a Black-compatible profile so import sorting stays consistent with Black code formatting.", "status": "conditional", "evidence_ids": ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["workspace_read"]
  trust_notes: "isort rewrites import blocks locally; pin the version, commit the first sorting pass separately, and review profile/config changes like code."
evidence:
  - {"id": "ev-001", "claim": "isort is released on GitHub under the MIT license.", "source_url": "https://github.com/PyCQA/isort", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official isort documentation describes configuration, profiles, sections, and command-line usage.", "source_url": "https://pycqa.github.io/isort/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"Official PyCQA/isort release 9.0.2 confirms latest stable version 9.0.2.","source_url":"https://github.com/PyCQA/isort/releases/tag/9.0.2","source_tier":"tier1_official_primary","version_scope":"9.0.2","observed_at":"2026-12-15"}
  - id: ev-004
    claim: 'Official PyCQA/isort releases page publishes the 9.x release history used for tracked majors.'
    source_url: https://github.com/PyCQA/isort/releases
    source_tier: tier1_official_primary
    version_scope: 9.x
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Official isort documentation covers command-line usage and import sorting options.'
    source_url: https://isort.readthedocs.io/en/latest/quick_start/2.-cli.html
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-15'
unknowns:
  - "Exact latest stable isort version was not pinned in this entry; check PyPI/GitHub releases before pinning."
  - "Profile and section behaviour changes between majors; verify the pinned profile against your formatter settings."
spec:
  interface: "cli"
  install_methods: ["pip", "pipx", "uv"]
  primary_workflows: ["import_sorting", "ci_format_check"]
  config_files: ["pyproject.toml", ".isort.cfg", "setup.cfg"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# isort

## Overview
isort sorts and sections Python import statements: future imports, standard library, third-party packages, first-party code, and local relative imports each get their own block, alphabetised with configurable wrapping. It runs as a CLI/pre-commit hook, supports profiles that match Black/Ruff/Django conventions, and can check-only in CI.

## When to use
- Python projects whose import order churns in review and who want deterministic sections enforced in CI.
- Python codebases where import blocks differ per author and reviewers keep requesting reordering.

## When to avoid
- Repos already enforcing import order through Ruff's isort rules (I001) with no need for a second tool in the gate.
- Tiny scripts and notebooks where import order has no team cost, or repos standardised on Ruff-only gates.

## Installation and setup
Install isort pinned and run a first sort:

```bash
pipx install isort
isort .                    # rewrite import blocks
isort --check-only --diff .  # CI gate mode
```

Use the same isort version locally, in pre-commit, and in CI; import-order diffs between versions are the common source of gate flakiness.

## Configuration and usage
Set the profile and sections in pyproject.toml:

```toml
[tool.isort]
profile = "black"
line_length = 100
known_first_party = ["myapp"]
```

With Black, keep profile=black so the two tools agree on wrapping; with Ruff, pick exactly one import-sorting owner for the gate.

## Limitations and trade-offs
- Fine-grained section/ordering control and formatter profiles, balanced against another pinned tool and config surface beside the formatter.
- isort sorts textually/statically and cannot know conditional-import intent; exotic import blocks may need isort skip comments with justification.

## Security and trust
- isort rewrites import blocks locally; pin the version, commit the first sorting pass separately, and review profile/config changes like code.
- isort parses and rewrites source locally without executing project code; review the first large diff for accidental section changes to conditional imports.

## Version notes
- isort majors adjust profiles and defaults; pin the version and config together and re-run the check on a branch before upgrading the gate.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | isort is released on GitHub under the MIT license. | https://github.com/PyCQA/isort | 2026-12-11 |
| `ev-002` | Official isort documentation describes configuration, profiles, sections, and command-line usage. | https://pycqa.github.io/isort/ | 2026-12-11 |

**Unknowns:** Exact latest stable isort version was not pinned in this entry; check PyPI/GitHub releases before pinning. Profile and section behaviour changes between majors; verify the pinned profile against your formatter settings.
