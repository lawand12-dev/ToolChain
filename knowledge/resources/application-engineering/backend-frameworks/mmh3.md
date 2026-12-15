---
schema_version: "2.0.0"
id: "tech:mmh3"
record_revision: 3
kind: "library"
name: "mmh3"
aliases: []
summary: "Python extension for MurmurHash (MurmurHash3), a set of fast and robust hash functions."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "mmh3", github_repo: "hajimes/mmh3"}
links:
  official_site: "https://mmh3.readthedocs.io/"
  documentation: https://pypi.org/project/mmh3/
  repository: "https://github.com/hajimes/mmh3"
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
  note: "Listed on the PyPI registry at version 5.3.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"5.3.2","lts":null,"tracked_majors":[{"major":"2","status":"eol","released_at":"2011-06-07"},{"major":"3","status":"eol","released_at":"2021-02-23","snapshot_path":"knowledge/versions/tech-mmh3/3.md","migration_url":"https://pypi.org/pypi/mmh3/json"},{"major":"4","status":"unknown","released_at":"2023-05-22"},{"major":"5","status":"current","released_at":"2024-09-18"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Python extension for MurmurHash (MurmurHash3), a set of fast and robust hash functions."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:ruff
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:mypy
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:sphinx
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:xxhash
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:matplotlib
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official hajimes/mmh3 LICENSE at v5.3.2 states MIT license terms.", source_url: "https://github.com/hajimes/mmh3/blob/v5.3.2/LICENSE", source_tier: "tier1_official_primary", version_scope: "5.3.2", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official hajimes/mmh3 releases page publishes versioned releases and release activity for mmh3.", source_url: "https://github.com/hajimes/mmh3/releases", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official hajimes/mmh3 pyproject.toml at v5.3.2 declares the mmh3 package.", source_url: "https://github.com/hajimes/mmh3/blob/v5.3.2/pyproject.toml", source_tier: "tier1_official_primary", version_scope: "5.3.2", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official hajimes/mmh3 releases page publishes the 5.x release history used for tracked majors."
    source_url: "https://github.com/hajimes/mmh3/releases"
    source_tier: "tier1_official_primary"
    version_scope: "5.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official hajimes/mmh3 repository contains the mmh3 source code and project documentation."
    source_url: "https://github.com/hajimes/mmh3"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official hajimes/mmh3 pyproject.toml at v5.3.2 declares pytest as a dependency of mmh3@5.3.2."
    source_url: "https://github.com/hajimes/mmh3/blob/v5.3.2/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official hajimes/mmh3 pyproject.toml at v5.3.2 declares ruff as a dependency of mmh3@5.3.2."
    source_url: "https://github.com/hajimes/mmh3/blob/v5.3.2/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official hajimes/mmh3 pyproject.toml at v5.3.2 declares mypy as a dependency of mmh3@5.3.2."
    source_url: "https://github.com/hajimes/mmh3/blob/v5.3.2/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official hajimes/mmh3 pyproject.toml at v5.3.2 declares sphinx as a dependency of mmh3@5.3.2."
    source_url: "https://github.com/hajimes/mmh3/blob/v5.3.2/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official hajimes/mmh3 pyproject.toml at v5.3.2 declares xxhash as a dependency of mmh3@5.3.2."
    source_url: "https://github.com/hajimes/mmh3/blob/v5.3.2/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official hajimes/mmh3 pyproject.toml at v5.3.2 declares matplotlib as a dependency of mmh3@5.3.2."
    source_url: "https://github.com/hajimes/mmh3/blob/v5.3.2/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official hajimes/mmh3 pyproject.toml at v5.3.2 declares pandas as a dependency of mmh3@5.3.2."
    source_url: "https://github.com/hajimes/mmh3/blob/v5.3.2/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official hajimes/mmh3 releases page lists releases with publication dates used for lifecycle classification of tracked majors."
    source_url: "https://github.com/hajimes/mmh3/releases"
    source_tier: "tier1_official_primary"
    version_scope: "5.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "mmh3"
  install_command: "pip install mmh3"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: hajimes
  type: unknown
  url: https://github.com/hajimes
---

# mmh3

## Overview
Python extension for MurmurHash (MurmurHash3), a set of fast and robust hash functions.

## When to use
- You are working on a pypi project and need: Python extension for MurmurHash (MurmurHash3), a set of fast and robust hash functions.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install mmh3
```

## Configuration and usage
See the upstream documentation at https://mmh3.readthedocs.io/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 5.3.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists mmh3 version 5.3.2 under license MIT (accessed 2026-12-12). | pypi.org/pypi/mmh3/json | 2026-12-12 |
| `ev-002` | Demand evidence: 71,498,533 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/mmh3 | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
