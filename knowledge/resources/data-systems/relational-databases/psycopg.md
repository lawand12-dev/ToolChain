---
schema_version: "2.0.0"
id: "tech:psycopg"
record_revision: 3
kind: "library"
name: "psycopg"
aliases: []
summary: "PostgreSQL adapter for Python 3 with async support (Psycopg 3)."
primary_category: "data-systems"
subcategory: "relational-databases"
tags: [open-source]
external_ids: {pypi_package: "psycopg", github_repo: "psycopg/psycopg"}
links:
  official_site: "https://psycopg.org/psycopg3/docs/"
  documentation: https://www.psycopg.org/psycopg3/
  repository: "https://github.com/psycopg/psycopg"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "LGPL-3.0-only", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "LGPL-3.0-only licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 3.3.10 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "3.3.10", lts: null, tracked_majors: [{major: "1", status: "unknown", released_at: null}, {major: "3", status: "current", released_at: "2021-10-12"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: PostgreSQL adapter for Python 3 with async support (Psycopg 3)."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept LGPL-3.0-only terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:anyio
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:mypy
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
  - target_id: tech:dnspython
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:wheel
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:sphinx
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official psycopg/psycopg LICENSE.txt at 3.3.10 states LGPL-3.0 license terms.", source_url: "https://github.com/psycopg/psycopg/blob/3.3.10/LICENSE.txt", source_tier: "tier1_official_primary", version_scope: "3.3.10", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official psycopg/psycopg releases page publishes versioned releases and release activity for Psycopg.", source_url: "https://github.com/psycopg/psycopg/releases", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official psycopg/psycopg psycopg/pyproject.toml at 3.3.10 declares the psycopg package.", source_url: "https://github.com/psycopg/psycopg/blob/3.3.10/psycopg/pyproject.toml", source_tier: "tier1_official_primary", version_scope: "3.3.10", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official psycopg/psycopg releases page publishes the 3.x release history used for tracked majors."
    source_url: "https://github.com/psycopg/psycopg/releases"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official psycopg/psycopg repository contains the Psycopg source code and project documentation."
    source_url: "https://github.com/psycopg/psycopg"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official psycopg/psycopg psycopg/pyproject.toml at 3.3.10 declares anyio as a dependency of psycopg@3.3.10."
    source_url: "https://github.com/psycopg/psycopg/blob/3.3.10/psycopg/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official psycopg/psycopg psycopg/pyproject.toml at 3.3.10 declares mypy as a dependency of psycopg@3.3.10."
    source_url: "https://github.com/psycopg/psycopg/blob/3.3.10/psycopg/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official psycopg/psycopg psycopg/pyproject.toml at 3.3.10 declares pytest as a dependency of psycopg@3.3.10."
    source_url: "https://github.com/psycopg/psycopg/blob/3.3.10/psycopg/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official psycopg/psycopg psycopg/pyproject.toml at 3.3.10 declares pytest-cov as a dependency of psycopg@3.3.10."
    source_url: "https://github.com/psycopg/psycopg/blob/3.3.10/psycopg/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official psycopg/psycopg psycopg/pyproject.toml at 3.3.10 declares dnspython as a dependency of psycopg@3.3.10."
    source_url: "https://github.com/psycopg/psycopg/blob/3.3.10/psycopg/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official psycopg/psycopg psycopg/pyproject.toml at 3.3.10 declares wheel as a dependency of psycopg@3.3.10."
    source_url: "https://github.com/psycopg/psycopg/blob/3.3.10/psycopg/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official psycopg/psycopg psycopg/pyproject.toml at 3.3.10 declares Sphinx as a dependency of psycopg@3.3.10."
    source_url: "https://github.com/psycopg/psycopg/blob/3.3.10/psycopg/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "psycopg"
  install_command: "pip install psycopg"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: psycopg
  type: company
  url: https://github.com/psycopg
---

# psycopg

## Overview
PostgreSQL adapter for Python 3 with async support (Psycopg 3).

## When to use
- You are working on a pypi project and need: PostgreSQL adapter for Python 3 with async support (Psycopg 3).

## When to avoid
- Your license policy cannot accept LGPL-3.0-only terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install psycopg
```

## Configuration and usage
See the upstream documentation at https://psycopg.org/psycopg3/docs/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.3.10 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists psycopg version 3.3.10 under license LGPL-3.0-only (accessed 2026-12-12). | pypi.org/pypi/psycopg/json | 2026-12-12 |
| `ev-002` | Demand evidence: 247,373,357 PyPI downloads last month (pypistats.org). | pypistats.org/packages/psycopg | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
