---
schema_version: "2.0.0"
id: "tech:pylint"
record_revision: 2
kind: "developer_tool"
name: "Pylint"
aliases: ["pylint"]
summary: "Pylint is a Python static analysis tool that checks code for errors, style issues, refactor suggestions, and convention violations with configurable checks."
primary_category: "quality-security"
subcategory: "linting-formatting"
tags: ["open-source", "python", "linting", "code-review", "cli-first", "ci-cd", "local-first", "gpl"]
maintainer:
  name: "Pylint Contributors"
  type: "community"
  url: "https://pylint.readthedocs.io"
external_ids:
  github_repo: "pylint-dev/pylint"
links:
  official_site: null
  documentation: "https://pylint.readthedocs.io/en/stable/"
  repository: "https://github.com/pylint-dev/pylint"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/pylint-dev/pylint/security/advisories"
license:
  spdx: "GPL-2.0-or-later"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "GPL-2.0-or-later open-source Python linter."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hundreds of checks (errors, conventions, refactoring, design) with `# pylint: disable` suppressions and plugins."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "4.2.0"
  lts: null
  tracked_majors:
    - major: '2'
      status: eol
      released_at: '2021-04-26'
    - major: '3'
      status: unknown
      released_at: '2023-10-02'
    - major: '4'
      status: current
      released_at: '2025-10-12'
fit:
  use_when:
    - statement: "A Python codebase wants deep static checks (undefined names, design smells, docstring conventions) enforced in CI."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Only formatting/speed matters (pair/use Ruff), or the codebase cannot tolerate Pylint's stricter convention checks."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Deep, configurable analysis that catches whole bug classes, balanced against noisy first runs and slower feedback than Ruff."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:ruff"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare Pylint's deep checks with Ruff's fast linting/formatting subset."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:python"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Pylint statically analyses Python packages and modules."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:flake8"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Pylint and Flake8 both lint Python code for style and errors; Pylint adds inference-based checks and refactoring messages."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["workspace_read"]
  trust_notes: "Pylint analyses source statically; custom checker plugins execute local Python, so only enable trusted plugins/config in CI."
evidence:
  - id: "ev-001"
    claim: "Pylint is released on GitHub under the GPL-2.0-or-later license."
    source_url: "https://github.com/pylint-dev/pylint"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Pylint documentation describes configuring checks in pyproject.toml/.pylintrc and running pylint."
    source_url: "https://pylint.readthedocs.io/en/stable/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official pylint-dev/pylint release v4.2.0 confirms latest stable version 4.2.0."
    source_url: "https://github.com/pylint-dev/pylint/releases/tag/v4.2.0"
    source_tier: "tier1_official_primary"
    version_scope: "4.2.0"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official pylint-dev/pylint releases page publishes the Pylint release history used for tracked majors."
    source_url: "https://github.com/pylint-dev/pylint/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official pylint-dev/pylint releases page lists versioned Pylint releases."
    source_url: "https://github.com/pylint-dev/pylint/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Flake8 documentation describes Flake8 as a tool for style-guide enforcement when linting Python code."
    source_url: "https://flake8.pycqa.org/en/latest/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable Pylint version was not pinned in this entry; check PyPI/GitHub releases before pinning."
  - "New or reclassified checks between releases can break --fail-under gates; pin versions and review new warnings on upgrade."
spec:
  interface: "cli"
  install_methods: ["pip", "uv", "conda"]
  primary_workflows: ["linting", "static_analysis", "ci_lint_gate"]
  config_files: ["pyproject.toml [tool.pylint]", ".pylintrc", "pylintrc"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Pylint

## Overview
Pylint is a static analysis tool for Python that checks for errors (undefined variables, import problems), conventions (naming, formatting-adjacent style, docstrings), refactoring opportunities, and design issues. Behaviour is driven by `pyproject.toml`/`pylintrc` configuration and inline disables.

## When to use
- Established Python codebases enforcing a quality gate (`--fail-under`, `-E` errors-only in legacy adoption).
- Teams needing design/convention checks beyond a formatter's rule subset.

## When to avoid
- Fast pre-commit formatting loops where Ruff covers the needed rules at much higher speed.
- Throwaway scripts where hundreds of convention warnings are pure noise.

## Installation and setup
Install Pylint from PyPI:

```bash
pip install pylint
pylint --version
```

## Configuration and usage
Lint a package, optionally restricting to errors while adopting:

```
pylint mypackage/
# Errors-only adoption mode:
pylint -E mypackage/
```

Add a `[tool.pylint]` section to `pyproject.toml` to persist configuration.

## Limitations and trade-offs
- Default convention checks flood first runs on legacy code; adopt errors-first, then ratchet.
- Pylint plugins are arbitrary Python imports; audit them before enabling in CI.

## Security and trust
- Pylint parses code without importing the target package for checks, but plugins and config can execute code.
- Suppressions (`# pylint: disable`) should carry justifications so waived checks do not silently rot.

## Version notes
- Pylint releases track Python versions and add/reclassify checks; pin in CI and review upgrade diffs carefully.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Pylint is released on GitHub under the GPL-2.0-or-later license. | https://github.com/pylint-dev/pylint | 2026-12-11 |
| `ev-002` | Official Pylint documentation describes configuring checks in pyproject.toml/.pylintrc and running pylint. | https://pylint.readthedocs.io/en/stable/ | 2026-12-11 |

**Unknowns:** Exact latest stable Pylint version was not pinned in this entry; check PyPI/GitHub releases before pinning. New or reclassified checks between releases can break --fail-under gates; pin versions and review new warnings on upgrade.
