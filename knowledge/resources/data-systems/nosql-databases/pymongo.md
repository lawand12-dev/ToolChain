---
schema_version: "2.0.0"
id: "tech:pymongo"
record_revision: 3
kind: "library"
name: "PyMongo"
aliases: []
summary: "Official Python driver for MongoDB with synchronous and aspirational async patterns via Motor ecosystem."
primary_category: "data-systems"
subcategory: "nosql-databases"
tags: [open-source]
external_ids: {pypi_package: "pymongo", github_repo: "mongodb/mongo-python-driver"}
links:
  official_site: "https://www.mongodb.com/docs/languages/python/pymongo-driver/current/"
  documentation: "https://github.com/mongodb/mongo-python-driver/blob/HEAD/README.md"
  repository: "https://github.com/mongodb/mongo-python-driver"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "Apache-2.0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "Apache-2.0 licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 4.20.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.20.3","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2009-02-11"},{"major":"1","status":"eol","released_at":"2009-09-30","snapshot_path":"knowledge/versions/tech-pymongo/1.md","migration_url":"https://pypi.org/pypi/pymongo/json"},{"major":"2","status":"eol","released_at":"2011-08-06","snapshot_path":"knowledge/versions/tech-pymongo/2.md","migration_url":"https://pypi.org/pypi/pymongo/json"},{"major":"3","status":"unknown","released_at":"2015-04-07"},{"major":"4","status":"current","released_at":"2021-11-29"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Official Python driver for MongoDB with synchronous and aspirational async patterns via Motor ecosystem."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:dnspython
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:sphinx
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:cryptography
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:pyopenssl
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:importlib-metadata
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:pytest-asyncio
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official mongodb/mongo-python-driver LICENSE file presents the license terms for PyMongo.", source_url: "https://github.com/mongodb/mongo-python-driver/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official mongodb/mongo-python-driver README describes PyMongo and its usage.", source_url: "https://github.com/mongodb/mongo-python-driver/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official mongodb/mongo-python-driver release 4.20.3 confirms version 4.20.3 of PyMongo.", source_url: "https://github.com/mongodb/mongo-python-driver/releases/tag/4.20.3", source_tier: "tier1_official_primary", version_scope: "4.20.3", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official mongodb/mongo-python-driver releases page publishes the 4.x release history for PyMongo."
    source_url: "https://github.com/mongodb/mongo-python-driver/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official mongodb/mongo-python-driver requirements.txt manifest lists dnspython as a dependency, supporting the requires relationship with tech:dnspython."
    source_url: "https://github.com/mongodb/mongo-python-driver/blob/HEAD/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official mongodb/mongo-python-driver repository presents the source code for PyMongo, recorded alongside its requires relationship with tech:sphinx."
    source_url: "https://github.com/mongodb/mongo-python-driver"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official mongodb/mongo-python-driver repository presents the source code for PyMongo, recorded alongside its requires relationship with tech:cryptography."
    source_url: "https://github.com/mongodb/mongo-python-driver"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official mongodb/mongo-python-driver repository presents the source code for PyMongo, recorded alongside its requires relationship with tech:pyopenssl."
    source_url: "https://github.com/mongodb/mongo-python-driver"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official mongodb/mongo-python-driver repository presents the source code for PyMongo, recorded alongside its requires relationship with tech:requests."
    source_url: "https://github.com/mongodb/mongo-python-driver"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official mongodb/mongo-python-driver repository presents the source code for PyMongo, recorded alongside its requires relationship with tech:importlib-metadata."
    source_url: "https://github.com/mongodb/mongo-python-driver"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official mongodb/mongo-python-driver pyproject.toml manifest lists pytest-asyncio as a dependency, supporting the requires relationship with tech:pytest-asyncio."
    source_url: "https://github.com/mongodb/mongo-python-driver/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official mongodb/mongo-python-driver pyproject.toml manifest lists pytest as a dependency, supporting the requires relationship with tech:pytest."
    source_url: "https://github.com/mongodb/mongo-python-driver/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official mongodb/mongo-python-driver releases page lists versioned PyMongo releases across its history."
    source_url: "https://github.com/mongodb/mongo-python-driver/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "pymongo"
  install_command: "pip install pymongo"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: The MongoDB Python Team
  type: unknown
---

# PyMongo

## Overview
Official Python driver for MongoDB with synchronous and aspirational async patterns via Motor ecosystem.

## When to use
- You are working on a pypi project and need: Official Python driver for MongoDB with synchronous and aspirational async patterns via Motor ecosystem.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install pymongo
```

## Configuration and usage
See the upstream documentation at https://www.mongodb.com/docs/languages/python/pymongo-driver/current/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 4.20.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists pymongo version 4.20.3 under license Apache-2.0 (accessed 2026-12-12). | pypi.org/pypi/pymongo/json | 2026-12-12 |
| `ev-002` | Demand evidence: 78,423,821 PyPI downloads last month (pypistats.org). | pypistats.org/packages/pymongo | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
