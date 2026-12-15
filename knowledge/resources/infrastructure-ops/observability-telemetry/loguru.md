---
schema_version: "2.0.0"
id: "tech:loguru"
record_revision: 3
kind: "library"
name: "loguru"
aliases: []
summary: Loguru is a library which aims to bring enjoyable logging in Python and to make Python logging less painful.
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: ["open-source"]
external_ids: {pypi_package: "loguru", github_repo: "Delgan/loguru"}
links:
  official_site: "https://loguru.readthedocs.io/en/stable/index.html"
  documentation: https://loguru.readthedocs.io
  repository: "https://github.com/Delgan/loguru"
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
  note: "Listed on the PyPI registry at version 0.8.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.8.0", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2018-12-07"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Python logging made (stupidly) simple."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:colorama
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:tox
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:pytest-cov
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:mypy
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:sphinx
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:build
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official Delgan/loguru LICENSE at 0.8.0 states MIT license terms.", source_url: "https://github.com/Delgan/loguru/blob/0.8.0/LICENSE", source_tier: "tier1_official_primary", version_scope: "0.8.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official Delgan/loguru releases page publishes versioned releases and release activity for Loguru.", source_url: "https://github.com/Delgan/loguru/releases", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official Delgan/loguru pyproject.toml at 0.8.0 declares the loguru package.", source_url: "https://github.com/Delgan/loguru/blob/0.8.0/pyproject.toml", source_tier: "tier1_official_primary", version_scope: "0.8.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official Delgan/loguru releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/Delgan/loguru/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Delgan/loguru repository contains the Loguru source code and project documentation."
    source_url: "https://github.com/Delgan/loguru"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Delgan/loguru pyproject.toml at 0.8.0 declares colorama as a dependency of loguru@0.8.0."
    source_url: "https://github.com/Delgan/loguru/blob/0.8.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Delgan/loguru pyproject.toml at 0.8.0 declares tox as a dependency of loguru@0.8.0."
    source_url: "https://github.com/Delgan/loguru/blob/0.8.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Delgan/loguru pyproject.toml at 0.8.0 declares pytest as a dependency of loguru@0.8.0."
    source_url: "https://github.com/Delgan/loguru/blob/0.8.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official Delgan/loguru pyproject.toml at 0.8.0 declares pytest-cov as a dependency of loguru@0.8.0."
    source_url: "https://github.com/Delgan/loguru/blob/0.8.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official Delgan/loguru pyproject.toml at 0.8.0 declares mypy as a dependency of loguru@0.8.0."
    source_url: "https://github.com/Delgan/loguru/blob/0.8.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official Delgan/loguru pyproject.toml at 0.8.0 declares Sphinx as a dependency of loguru@0.8.0."
    source_url: "https://github.com/Delgan/loguru/blob/0.8.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official Delgan/loguru pyproject.toml at 0.8.0 declares build as a dependency of loguru@0.8.0."
    source_url: "https://github.com/Delgan/loguru/blob/0.8.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-013
    claim: 'Staging draft evidence: summary enriched from official page (source: https://loguru.readthedocs.io/en/stable/index.html). Official docs: ''Loguru is a library which aims to bring enjoyable logging in Python.'' and ''this library is intended to make Python logg…'
    source_url: https://loguru.readthedocs.io/en/stable/index.html
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "loguru"
  install_command: "pip install loguru"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Delgan
  type: unknown
  url: https://github.com/Delgan
---

# loguru

## Overview
Python logging made (stupidly) simple.

## When to use
- You are working on a pypi project and need: Python logging made (stupidly) simple.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install loguru
```

## Configuration and usage
See the upstream documentation at https://loguru.readthedocs.io/en/stable/index.html; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 0.8.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists loguru version 0.8.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/loguru/json | 2026-12-12 |
| `ev-002` | Demand evidence: 101,405,731 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/loguru | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
