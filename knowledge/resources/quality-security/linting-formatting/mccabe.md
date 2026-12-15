---
schema_version: "2.0.0"
id: "tech:mccabe"
record_revision: 2
kind: "developer_tool"
name: "mccabe"
aliases: []
summary: mccabe is a script to check McCabe complexity and provides a plugin for flake8, the Python code checker.
primary_category: "quality-security"
subcategory: "linting-formatting"
tags: ["open-source"]
external_ids: {pypi_package: "mccabe", github_repo: "pycqa/mccabe"}
links:
  official_site: null
  documentation: "https://github.com/pycqa/mccabe/blob/HEAD/README.rst"
  repository: "https://github.com/pycqa/mccabe"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "MIT", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "MIT licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 0.7.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.7.0", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2013-02-22"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: McCabe checker, plugin for flake8."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:flake8
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-004"]
  - target_id: "tech:pylint"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "McCabe checks Python complexity as a Flake8 plugin, while Pylint is a Python static analysis linter."
    status: "verified"
    evidence_ids: ["ev-004"]
  - target_id: "tech:ruff"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "McCabe checks Python code complexity for Flake8, while Ruff's linter includes McCabe complexity rules among its checks."
    status: "verified"
    evidence_ids: ["ev-004"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE file in pycqa/mccabe at HEAD states the module is licensed under the terms of the Expat License.", source_url: "https://github.com/pycqa/mccabe/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "0.7.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official mccabe README.rst describes mccabe as Ned's script to check McCabe complexity and a plugin for flake8, the Python code checker.", source_url: "https://github.com/pycqa/mccabe/blob/HEAD/README.rst", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official pycqa/mccabe release 0.7.0 is published upstream for the mccabe package."
    source_url: "https://github.com/pycqa/mccabe/releases/tag/0.7.0"
    source_tier: "tier1_official_primary"
    version_scope: "0.7.0"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official setup.py in pycqa/mccabe at HEAD declares the mccabe package with description McCabe checker, plugin for flake8."
    source_url: "https://github.com/pycqa/mccabe/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/pycqa/mccabe). README for pycqa/mccabe describes “McCabe checker, plugin for flake8.”; install tokens seen: pip.'
    source_url: https://github.com/pycqa/mccabe
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-006
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/pycqa/mccabe). README.rst: ''McCabe complexity checker'' ''Ned''s script to check McCabe complexity. This module provides a plugin for flake8, the Python code checker.'''
    source_url: https://github.com/pycqa/mccabe
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: Ian Stapleton Cordasco
  type: unknown
spec:
  interface: cli
  install_methods:
    - pip
  primary_workflows:
    - mccabe_complexity_checking
    - flake8_plugin_rules
  config_files: []
  ci_integration: null
  offline_capable: true
  lsp_or_ide_support: false
---

# mccabe

## Overview
McCabe checker, plugin for flake8.

## When to use
- You are working on a pypi project and need: McCabe checker, plugin for flake8.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install mccabe
```

## Configuration and usage
See the upstream documentation; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 0.7.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists mccabe version 0.7.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/mccabe/json | 2026-12-12 |
| `ev-002` | Demand evidence: 70,479,017 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/mccabe | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
