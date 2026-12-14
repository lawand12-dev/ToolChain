---
schema_version: "2.0.0"
id: "tech:motor"
record_revision: 2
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
  documentation: null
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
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
  - {"id": "ev-001", "claim": "PyPI registry lists motor version 3.7.1 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/motor/json", "source_tier": "tier2_registry_advisory", "version_scope": "3.7.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 9,136,428 PyPI downloads last month (pypistats.org); ORM/driver territory surfaced via Context.dev web-search (pythondataengineering.net ORM roundup).", "source_url": "https://pypistats.org/packages/motor", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms motor module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/motor/json","source_tier":"tier2_registry_advisory","version_scope":"3.7.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:motor: versions.tracked_majors (source: https://pypi.org/pypi/motor/json).'
    source_url: https://pypi.org/pypi/motor/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:motor: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/mongodb/motor).'
    source_url: https://github.com/mongodb/motor
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:pymongo for tech:motor: PyPI requires_dist of motor@3.7.1: pymongo<5.0,>=4.9 (source: https://pypi.org/pypi/motor/json).'
    source_url: https://pypi.org/pypi/motor/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:aiohttp for tech:motor: PyPI requires_dist of motor@3.7.1: aiohttp; extra == "docs" (source: https://pypi.org/pypi/motor/json).'
    source_url: https://pypi.org/pypi/motor/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:sphinx for tech:motor: PyPI requires_dist of motor@3.7.1: sphinx<8,>=5.3; extra == "docs" (source: https://pypi.org/pypi/motor/json).'
    source_url: https://pypi.org/pypi/motor/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:tornado for tech:motor: PyPI requires_dist of motor@3.7.1: tornado; extra == "docs" (source: https://pypi.org/pypi/motor/json).'
    source_url: https://pypi.org/pypi/motor/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:pytest-asyncio for tech:motor: PyPI requires_dist of motor@3.7.1: pytest-asyncio; extra == "test" (source: https://pypi.org/pypi/motor/json).'
    source_url: https://pypi.org/pypi/motor/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:motor: PyPI requires_dist of motor@3.7.1: pytest>=7; extra == "test" (source: https://pypi.org/pypi/motor/json).'
    source_url: https://pypi.org/pypi/motor/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/motor/json). pypi releases: major 0 last published 2016-10-26; major 2 first published 2018-07-11; zero publishes since || pypi releases: major 1 last…'
    source_url: https://pypi.org/pypi/motor/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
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
