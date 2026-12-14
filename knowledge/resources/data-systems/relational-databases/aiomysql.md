---
schema_version: "2.0.0"
id: "tech:aiomysql"
record_revision: 2
kind: "library"
name: "aiomysql"
aliases: []
summary: aiomysql is a driver for accessing a MySQL database from the asyncio framework, reusing most parts of PyMySQL.
primary_category: "data-systems"
subcategory: "relational-databases"
tags: ["open-source"]
external_ids: {pypi_package: "aiomysql", github_repo: "aio-libs/aiomysql"}
links:
  official_site: "https://aiomysql.readthedocs.io/"
  documentation: https://aiomysql.aio-libs.org
  repository: "https://github.com/aio-libs/aiomysql"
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
  note: "Listed on the PyPI registry at version 0.3.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.3.2", lts: null, tracked_majors: [{"major": "0", "status": "current", "released_at": "2015-02-17"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: MySQL driver for asyncio."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:pymysql
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:sqlalchemy
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists aiomysql version 0.3.2 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/aiomysql/json", "source_tier": "tier2_registry_advisory", "version_scope": "0.3.2", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 10,585,561 PyPI downloads last month (pypistats.org); ORM/driver territory surfaced via Context.dev web-search (pythondataengineering.net ORM roundup).", "source_url": "https://pypistats.org/packages/aiomysql", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "Tracked majors (0) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/aiomysql/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-004","claim":"PyPI registry confirms aiomysql module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/aiomysql/json","source_tier":"tier2_registry_advisory","version_scope":"0.3.2","observed_at":"2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:aiomysql: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/aio-libs/aiomysql).'
    source_url: https://github.com/aio-libs/aiomysql
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:pymysql for tech:aiomysql: PyPI requires_dist of aiomysql@0.3.2: PyMySQL>=1.0 (source: https://pypi.org/pypi/aiomysql/json).'
    source_url: https://pypi.org/pypi/aiomysql/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:sqlalchemy for tech:aiomysql: PyPI requires_dist of aiomysql@0.3.2: sqlalchemy<1.4,>=1.3; extra == "sa" (source: https://pypi.org/pypi/aiomysql/json).'
    source_url: https://pypi.org/pypi/aiomysql/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/aio-libs/aiomysql). README.rst: ''aiomysql is a "driver" for accessing a MySQL database from the asyncio (PEP-3156/tulip) framework. It depends on and reuses most parts o…'
    source_url: https://github.com/aio-libs/aiomysql
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "aiomysql"
  install_command: "pip install aiomysql"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: aio-libs
  type: company
  url: https://github.com/aio-libs
---

# aiomysql

## Overview
MySQL driver for asyncio.

## When to use
- You are working on a pypi project and need: MySQL driver for asyncio.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install aiomysql
```

## Configuration and usage
See the upstream documentation at https://aiomysql.readthedocs.io/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 0.3.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists aiomysql version 0.3.2 under license MIT (accessed 2026-12-12). | pypi.org/pypi/aiomysql/json | 2026-12-12 |
| `ev-002` | Demand evidence: 10,585,561 PyPI downloads last month (pypistats.org); ORM/driver territory surfaced via Context.dev web-search (pythondataengineering.net ORM roundup). | pypistats.org/packages/aiomysql | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
