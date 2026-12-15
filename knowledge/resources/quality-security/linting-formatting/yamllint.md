---
schema_version: "2.0.0"
id: "tech:yamllint"
record_revision: 2
kind: "developer_tool"
name: "yamllint"
aliases: ["yaml-lint"]
summary: "yamllint is a Python linter that checks YAML files for syntax errors, indentation, line length, document structure, and configurable style rules."
primary_category: "quality-security"
subcategory: "linting-formatting"
tags: ["open-source", "python", "yaml", "linting", "cli-first", "local-first", "ci-cd"]
maintainer:
  name: "Adrien Verge"
  type: "individual"
external_ids:
  github_repo: "adrienverge/yamllint"
links:
  official_site: null
  documentation: "https://yamllint.readthedocs.io/en/stable/"
  repository: "https://github.com/adrienverge/yamllint"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/adrienverge/yamllint/security/advisories"
license:
  spdx: "GPL-3.0-only"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "GPL-3.0 open-source Python linter."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Presets (`default`, `relaxed`) plus `.yamllint.yaml` rules for indentation, truthiness, line length, and documents."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.38.0"
  lts: null
  tracked_majors:
    - major: '1'
      status: current
      released_at: "2025-03-15"
fit:
  use_when:
    - statement: "A repo with CI/Kubernetes/GitHub Actions YAML wants syntax and style checks before deployment pipelines consume it."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need YAML schema validation beyond style/syntax, or files are generated and should be excluded from linting."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Fast, dependency-light YAML hygiene in CI, balanced against preset tuning needed for long-line config and quoted strings."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "yamllint checks Kubernetes manifests written in YAML before they reach a cluster."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:python"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "yamllint is installed and run as a Python package (pip install yamllint)."
    status: "verified"
    evidence_ids: ["ev-005"]
  - target_id: "tech:pre-commit"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "yamllint can run as a pre-commit hook using the documented repository configuration."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["workspace_read"]
  trust_notes: "yamllint purely parses YAML locally and loads only your lint configuration; no network access is required."
evidence:
  - id: "ev-001"
    claim: "yamllint is released on GitHub under the GPL-3.0 license."
    source_url: "https://github.com/adrienverge/yamllint"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official yamllint documentation describes rules, the relaxed/default presets, and running yamllint on YAML files."
    source_url: "https://yamllint.readthedocs.io/en/stable/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official adrienverge/yamllint release v1.38.0 confirms latest stable version 1.38.0."
    source_url: "https://github.com/adrienverge/yamllint/releases/tag/v1.38.0"
    source_tier: "tier1_official_primary"
    version_scope: "1.38.0"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official adrienverge/yamllint releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/adrienverge/yamllint/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official yamllint Quickstart describes installing yamllint with pip, the Python package manager, via pip install --user yamllint."
    source_url: "https://yamllint.readthedocs.io/en/stable/quickstart.html"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official yamllint integration documentation describes integrating yamllint in the pre-commit tool with a .pre-commit-config.yaml example."
    source_url: "https://yamllint.readthedocs.io/en/stable/integration.html"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable yamllint version was not pinned in this entry; check PyPI/GitHub releases before pinning."
  - "Exact only/or-later GPL suffix for your yamllint version should be confirmed in its LICENSE file if licence precision matters."
spec:
  interface: "cli"
  install_methods: ["pip", "uv", "conda"]
  primary_workflows: ["yaml_linting", "ci_lint_gate"]
  config_files: [".yamllint.yaml", ".yamllint.yml"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# yamllint

## Overview
yamllint is a linter for YAML files: it reports syntax problems and style rule violations (indentation, key ordering/duplicates, line length, trailing spaces, document markers, truthy values) using configurable rulesets such as `default` and `relaxed`.

## When to use
- CI pipelines and pre-commit hooks validating Kubernetes manifests, Helm values, and workflow YAML.
- Repos adopting YAML style gradually via the `relaxed` preset and per-directory overrides.

## When to avoid
- Schema/semantic validation of values (use a YAML/JSON-schema validator against your domain schema).
- Generated YAML that is regenerated each build; lint the templates/sources instead.

## Installation and setup
Install yamllint from PyPI:

```bash
pip install yamllint
yamllint --version
```

## Configuration and usage
Lint files or a whole tree with the relaxed preset:

```
yamllint .
# Relaxed ruleset for existing configs:
yamllint -d relaxed config.yaml
```

Persist settings in `.yamllint.yaml` at the repository root.

## Limitations and trade-offs
- Line-length and indentation rules need tuning for embedded scripts and long URLs in config.
- Style linting does not prove values are semantically correct; pair with schema validation where needed.

## Security and trust
- yamllint reads files and configuration locally; there is no execution of YAML content.
- Pin versions in hooks/CI images so preset changes land as reviewed updates.

## Version notes
- yamllint releases are not pinned here; rule defaults can shift between versions, so upgrade deliberately.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | yamllint is released on GitHub under the GPL-3.0 license. | https://github.com/adrienverge/yamllint | 2026-12-11 |
| `ev-002` | Official yamllint documentation describes rules, the relaxed/default presets, and running yamllint on YAML files. | https://yamllint.readthedocs.io/en/stable/ | 2026-12-11 |

**Unknowns:** Exact latest stable yamllint version was not pinned in this entry; check PyPI/GitHub releases before pinning. Exact only/or-later GPL suffix for your yamllint version should be confirmed in its LICENSE file if licence precision matters.
