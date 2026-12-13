---
schema_version: "2.0.0"
id: "tech:clickhouse-connect"
record_revision: 2
kind: "library"
name: "clickhouse-connect"
aliases: []
summary: "ClickHouse Database Core Driver for Python, Pandas, and Superset."
primary_category: "data-systems"
subcategory: "relational-databases"
tags: ["open-source"]
external_ids: {pypi_package: "clickhouse-connect", github_repo: "ClickHouse/clickhouse-connect"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/ClickHouse/clickhouse-connect"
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
  note: "Listed on the PyPI registry at version 1.14.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.14.0", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2022-09-21"}, {major: "1", status: "current", released_at: "2026-05-14"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: ClickHouse Database Core Driver for Python, Pandas, and Superset."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:urllib3
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:lz4
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:sqlalchemy
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:aiohttp
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:alembic
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:polars
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:arrow
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:orjson
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:tzlocal
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists clickhouse-connect version 1.14.0 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/clickhouse-connect/json", "source_tier": "tier2_registry_advisory", "version_scope": "1.14.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 34,569,634 PyPI downloads last month (pypistats.org); ORM/driver territory surfaced via Context.dev web-search (pythondataengineering.net ORM roundup).", "source_url": "https://pypistats.org/packages/clickhouse-connect", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms clickhouse-connect module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/clickhouse-connect/json","source_tier":"tier2_registry_advisory","version_scope":"1.14.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:clickhouse-connect: maintainer.name, maintainer.type (source: https://pypi.org/pypi/clickhouse-connect/json).'
    source_url: https://pypi.org/pypi/clickhouse-connect/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:urllib3 for tech:clickhouse-connect: PyPI requires_dist of clickhouse-connect@1.14.0: urllib3>=1.26 (source: https://pypi.org/pypi/clickhouse-connect/json).'
    source_url: https://pypi.org/pypi/clickhouse-connect/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:lz4 for tech:clickhouse-connect: PyPI requires_dist of clickhouse-connect@1.14.0: lz4; python_version < "3.14" (source: https://pypi.org/pypi/clickhouse-connect/json).'
    source_url: https://pypi.org/pypi/clickhouse-connect/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:sqlalchemy for tech:clickhouse-connect: PyPI requires_dist of clickhouse-connect@1.14.0: sqlalchemy<3.0,>=1.4.40; extra == "sqlalchemy" (source: https://pypi.org/pypi/clickhouse-connect/json).'
    source_url: https://pypi.org/pypi/clickhouse-connect/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:aiohttp for tech:clickhouse-connect: PyPI requires_dist of clickhouse-connect@1.14.0: aiohttp>=3.9.0; extra == "sqlalchemy-async" (source: https://pypi.org/pypi/clickhouse-connect/json).'
    source_url: https://pypi.org/pypi/clickhouse-connect/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:alembic for tech:clickhouse-connect: PyPI requires_dist of clickhouse-connect@1.14.0: alembic>=1.18; extra == "alembic" (source: https://pypi.org/pypi/clickhouse-connect/json).'
    source_url: https://pypi.org/pypi/clickhouse-connect/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:clickhouse-connect: PyPI requires_dist of clickhouse-connect@1.14.0: numpy; extra == "numpy" (source: https://pypi.org/pypi/clickhouse-connect/json).'
    source_url: https://pypi.org/pypi/clickhouse-connect/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:pandas for tech:clickhouse-connect: PyPI requires_dist of clickhouse-connect@1.14.0: pandas<4,>=2; extra == "pandas" (source: https://pypi.org/pypi/clickhouse-connect/json).'
    source_url: https://pypi.org/pypi/clickhouse-connect/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:polars for tech:clickhouse-connect: PyPI requires_dist of clickhouse-connect@1.14.0: polars>=1.0; extra == "polars" (source: https://pypi.org/pypi/clickhouse-connect/json).'
    source_url: https://pypi.org/pypi/clickhouse-connect/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:arrow for tech:clickhouse-connect: PyPI requires_dist of clickhouse-connect@1.14.0: pyarrow>=26.0; python_version >= "3.15" and extra == "arrow" (source: https://pypi.org/pypi/clickhouse-connect/json).'
    source_url: https://pypi.org/pypi/clickhouse-connect/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:orjson for tech:clickhouse-connect: PyPI requires_dist of clickhouse-connect@1.14.0: orjson; extra == "orjson" (source: https://pypi.org/pypi/clickhouse-connect/json).'
    source_url: https://pypi.org/pypi/clickhouse-connect/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:tzlocal for tech:clickhouse-connect: PyPI requires_dist of clickhouse-connect@1.14.0: tzlocal>=4.0; extra == "tzlocal" (source: https://pypi.org/pypi/clickhouse-connect/json).'
    source_url: https://pypi.org/pypi/clickhouse-connect/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "clickhouse-connect"
  install_command: "pip install clickhouse-connect"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: ClickHouse Inc.
  type: unknown
---

# clickhouse-connect

## Overview
ClickHouse Database Core Driver for Python, Pandas, and Superset.

## When to use
- You are working on a pypi project and need: ClickHouse Database Core Driver for Python, Pandas, and Superset.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install clickhouse-connect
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
- Latest stable recorded at creation: 1.14.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists clickhouse-connect version 1.14.0 under license Apache-2.0 (accessed 2026-12-12). | pypi.org/pypi/clickhouse-connect/json | 2026-12-12 |
| `ev-002` | Demand evidence: 34,569,634 PyPI downloads last month (pypistats.org); ORM/driver territory surfaced via Context.dev web-search (pythondataengineering.net ORM roundup). | pypistats.org/packages/clickhouse-connect | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
