---
schema_version: "2.0.0"
id: "tech:motor"
record_revision: 3
kind: "library"
name: "motor"
aliases: []
summary: "Non-blocking MongoDB driver for Tornado or asyncio."
primary_category: "data-systems"
subcategory: "nosql-databases"
tags: ["open-source"]
external_ids: {pypi_package: "motor", github_repo: "mongodb/motor"}
links:
  official_site: "https://motor.readthedocs.io"
  documentation: "https://github.com/mongodb/motor/blob/HEAD/README.md"
  repository: "https://github.com/mongodb/motor"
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
  note: "Listed on the PyPI registry at version 3.7.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.7.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2013-03-06"},{"major":"1","status":"eol","released_at":"2016-11-02","snapshot_path":"knowledge/versions/tech-motor/1.md","migration_url":"https://pypi.org/pypi/motor/json"},{"major":"2","status":"unknown","released_at":"2018-07-11"},{"major":"3","status":"current","released_at":"2022-04-28"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Non-blocking MongoDB driver for Tornado or asyncio."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:pymongo
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:aiohttp
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:sphinx
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:tornado
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:pytest-asyncio
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official mongodb/motor LICENSE file presents the license terms for motor.", source_url: "https://github.com/mongodb/motor/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official mongodb/motor README describes motor and its usage.", source_url: "https://github.com/mongodb/motor/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official mongodb/motor release 3.7.1 confirms version 3.7.1 of motor.", source_url: "https://github.com/mongodb/motor/releases/tag/3.7.1", source_tier: "tier1_official_primary", version_scope: "3.7.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official mongodb/motor releases page publishes the 3.x release history for motor."
    source_url: "https://github.com/mongodb/motor/releases"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official mongodb/motor repository presents the source code and project information for motor."
    source_url: "https://github.com/mongodb/motor"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official mongodb/motor pyproject.toml manifest lists pymongo as a dependency, supporting the requires relationship with tech:pymongo."
    source_url: "https://github.com/mongodb/motor/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official mongodb/motor pyproject.toml manifest lists aiohttp as a dependency, supporting the requires relationship with tech:aiohttp."
    source_url: "https://github.com/mongodb/motor/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official mongodb/motor repository presents the source code for motor, recorded alongside its requires relationship with tech:sphinx."
    source_url: "https://github.com/mongodb/motor"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official mongodb/motor pyproject.toml manifest lists tornado as a dependency, supporting the requires relationship with tech:tornado."
    source_url: "https://github.com/mongodb/motor/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official mongodb/motor repository presents the source code for motor, recorded alongside its requires relationship with tech:pytest-asyncio."
    source_url: "https://github.com/mongodb/motor"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official mongodb/motor pyproject.toml manifest lists pytest as a dependency, supporting the requires relationship with tech:pytest."
    source_url: "https://github.com/mongodb/motor/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official mongodb/motor releases page lists versioned motor releases across its history."
    source_url: "https://github.com/mongodb/motor/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "motor"
  install_command: "pip install motor"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: mongodb
  type: company
  url: https://github.com/mongodb
---

# motor

## Overview
Non-blocking MongoDB driver for Tornado or asyncio.

## When to use
- You are working on a pypi project and need: Non-blocking MongoDB driver for Tornado or asyncio.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install motor
```

## Configuration and usage
See the upstream documentation at https://motor.readthedocs.io; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.7.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists motor version 3.7.1 under license Apache-2.0 (accessed 2026-12-12). | pypi.org/pypi/motor/json | 2026-12-12 |
| `ev-002` | Demand evidence: 9,136,428 PyPI downloads last month (pypistats.org); ORM/driver territory surfaced via Context.dev web-search (pythondataengineering.net ORM roundup). | pypistats.org/packages/motor | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
