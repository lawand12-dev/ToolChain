---
schema_version: "2.0.0"
id: "tech:sqlalchemy-utils"
record_revision: 3
kind: "library"
name: "SQLAlchemy-Utils"
aliases: []
summary: "Various utility functions for SQLAlchemy."
primary_category: "data-systems"
subcategory: "orms-query-builders"
tags: ["open-source"]
external_ids: {pypi_package: "SQLAlchemy-Utils", github_repo: "kvesteri/sqlalchemy-utils"}
links:
  official_site: null
  documentation: "https://github.com/kvesteri/sqlalchemy-utils/blob/HEAD/README.rst"
  repository: "https://github.com/kvesteri/sqlalchemy-utils"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD-3-Clause", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD-3-Clause licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 0.43.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.43.0", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2013-03-01"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Various utility functions for SQLAlchemy."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:sqlalchemy
    relation: requires
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: tech:pendulum
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:phonenumbers
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: tech:python-dateutil
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-008"]
  - target_id: tech:cryptography
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official kvesteri/sqlalchemy-utils LICENSE file is the license file published in the repository.", source_url: "https://raw.githubusercontent.com/kvesteri/sqlalchemy-utils/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official kvesteri/sqlalchemy-utils repository is the project repository presenting the sqlalchemy-utils source.", source_url: "https://github.com/kvesteri/sqlalchemy-utils", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official kvesteri/sqlalchemy-utils release 0.43.0 publishes version 0.43.0 of the project.", source_url: "https://github.com/kvesteri/sqlalchemy-utils/releases/tag/0.43.0", source_tier: "tier1_official_primary", version_scope: "0.43.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official kvesteri/sqlalchemy-utils releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/kvesteri/sqlalchemy-utils/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official kvesteri/sqlalchemy-utils pyproject.toml manifest at HEAD lists SQLAlchemy in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/kvesteri/sqlalchemy-utils/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official kvesteri/sqlalchemy-utils pyproject.toml manifest at HEAD lists pendulum in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/kvesteri/sqlalchemy-utils/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official kvesteri/sqlalchemy-utils pyproject.toml manifest at HEAD lists phonenumbers in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/kvesteri/sqlalchemy-utils/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official kvesteri/sqlalchemy-utils pyproject.toml manifest at HEAD lists python-dateutil in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/kvesteri/sqlalchemy-utils/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official kvesteri/sqlalchemy-utils pyproject.toml manifest at HEAD lists cryptography in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/kvesteri/sqlalchemy-utils/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "SQLAlchemy-Utils"
  install_command: "pip install SQLAlchemy-Utils"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Ryan Leckey, Janne Vanhala, Vesa Uimonen
  type: unknown
---

# SQLAlchemy-Utils

## Overview
Various utility functions for SQLAlchemy.

## When to use
- You are working on a pypi project and need: Various utility functions for SQLAlchemy.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install SQLAlchemy-Utils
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
- Latest stable recorded at creation: 0.43.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists SQLAlchemy-Utils version 0.43.0 under license BSD-3-Clause (accessed 2026-12-12). | pypi.org/pypi/SQLAlchemy-Utils/json | 2026-12-12 |
| `ev-002` | Demand evidence: 15,529,649 PyPI downloads last month (pypistats.org); ORM/driver territory surfaced via Context.dev web-search (pythondataengineering.net ORM roundup). | pypistats.org/packages/sqlalchemy-utils | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
