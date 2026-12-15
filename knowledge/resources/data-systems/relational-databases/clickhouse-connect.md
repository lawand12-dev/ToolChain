---
schema_version: "2.0.0"
id: "tech:clickhouse-connect"
record_revision: 3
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
  documentation: "https://github.com/ClickHouse/clickhouse-connect/blob/HEAD/README.md"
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
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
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
  - {id: "ev-001", claim: "Official ClickHouse/clickhouse-connect LICENSE file sets out the license terms for clickhouse-connect.", source_url: "https://github.com/ClickHouse/clickhouse-connect/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official ClickHouse/clickhouse-connect repository contains the clickhouse-connect source code and README documentation.", source_url: "https://github.com/ClickHouse/clickhouse-connect", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official ClickHouse/clickhouse-connect pyproject.toml describes the clickhouse-connect package configuration.", source_url: "https://github.com/ClickHouse/clickhouse-connect/blob/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official ClickHouse/clickhouse-connect pyproject.toml defines the clickhouse-connect package configuration."
    source_url: "https://github.com/ClickHouse/clickhouse-connect/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official ClickHouse/clickhouse-connect setup.py lists urllib3 in its dependency declarations for clickhouse-connect."
    source_url: "https://github.com/ClickHouse/clickhouse-connect/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official ClickHouse/clickhouse-connect pyproject.toml lists lz4 in its dependency declarations for clickhouse-connect."
    source_url: "https://github.com/ClickHouse/clickhouse-connect/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official ClickHouse/clickhouse-connect setup.py lists sqlalchemy in its dependency declarations for clickhouse-connect."
    source_url: "https://github.com/ClickHouse/clickhouse-connect/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official ClickHouse/clickhouse-connect setup.py lists aiohttp in its dependency declarations for clickhouse-connect."
    source_url: "https://github.com/ClickHouse/clickhouse-connect/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official ClickHouse/clickhouse-connect setup.py lists alembic in its dependency declarations for clickhouse-connect."
    source_url: "https://github.com/ClickHouse/clickhouse-connect/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official ClickHouse/clickhouse-connect setup.py lists numpy in its dependency declarations for clickhouse-connect."
    source_url: "https://github.com/ClickHouse/clickhouse-connect/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official ClickHouse/clickhouse-connect pyproject.toml lists pandas in its dependency declarations for clickhouse-connect."
    source_url: "https://github.com/ClickHouse/clickhouse-connect/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official ClickHouse/clickhouse-connect setup.py lists polars in its dependency declarations for clickhouse-connect."
    source_url: "https://github.com/ClickHouse/clickhouse-connect/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official ClickHouse/clickhouse-connect pyproject.toml lists pyarrow in its dependency declarations for clickhouse-connect."
    source_url: "https://github.com/ClickHouse/clickhouse-connect/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official ClickHouse/clickhouse-connect pyproject.toml lists orjson in its dependency declarations for clickhouse-connect."
    source_url: "https://github.com/ClickHouse/clickhouse-connect/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official ClickHouse/clickhouse-connect pyproject.toml lists tzlocal in its dependency declarations for clickhouse-connect."
    source_url: "https://github.com/ClickHouse/clickhouse-connect/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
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
