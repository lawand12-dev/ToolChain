---
schema_version: "2.0.0"
id: "tech:sqlalchemy-utils"
record_revision: 2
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
  documentation: null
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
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
  - {"id": "ev-001", "claim": "PyPI registry lists SQLAlchemy-Utils version 0.43.0 under license BSD-3-Clause (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/SQLAlchemy-Utils/json", "source_tier": "tier2_registry_advisory", "version_scope": "0.43.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 15,529,649 PyPI downloads last month (pypistats.org); ORM/driver territory surfaced via Context.dev web-search (pythondataengineering.net ORM roundup).", "source_url": "https://pypistats.org/packages/sqlalchemy-utils", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms SQLAlchemy-Utils module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/SQLAlchemy-Utils/json","source_tier":"tier2_registry_advisory","version_scope":"0.43.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:sqlalchemy-utils: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/SQLAlchemy-Utils/json).'
    source_url: https://pypi.org/pypi/SQLAlchemy-Utils/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:sqlalchemy for tech:sqlalchemy-utils: PyPI requires_dist of SQLAlchemy-Utils@0.43.0: SQLAlchemy>=2.0 (source: https://pypi.org/pypi/SQLAlchemy-Utils/json).'
    source_url: https://pypi.org/pypi/SQLAlchemy-Utils/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: relationship integrates_with tech:pendulum for tech:sqlalchemy-utils: PyPI extra "pendulum" of SQLAlchemy-Utils@0.43.0 optionally pulls in pendulum>=2.0.5 (source: https://pypi.org/pypi/SQLAlchemy-Utils/json).'
    source_url: https://pypi.org/pypi/SQLAlchemy-Utils/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship integrates_with tech:phonenumbers for tech:sqlalchemy-utils: PyPI extra "phone" of SQLAlchemy-Utils@0.43.0 optionally pulls in phonenumbers>=5.9.2 (source: https://pypi.org/pypi/SQLAlchemy-Utils/json).'
    source_url: https://pypi.org/pypi/SQLAlchemy-Utils/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: relationship integrates_with tech:python-dateutil for tech:sqlalchemy-utils: PyPI extra "timezone" of SQLAlchemy-Utils@0.43.0 optionally pulls in python-dateutil (source: https://pypi.org/pypi/SQLAlchemy-Utils/json).'
    source_url: https://pypi.org/pypi/SQLAlchemy-Utils/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-009
    claim: 'Staging draft evidence: relationship integrates_with tech:cryptography for tech:sqlalchemy-utils: PyPI extra "encrypted" of SQLAlchemy-Utils@0.43.0 optionally pulls in cryptography>=0.6 (source: https://pypi.org/pypi/SQLAlchemy-Utils/json).'
    source_url: https://pypi.org/pypi/SQLAlchemy-Utils/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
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
