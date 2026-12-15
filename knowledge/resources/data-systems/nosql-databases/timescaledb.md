---
schema_version: "2.0.0"
id: tech:timescaledb
record_revision: 2
kind: database_engine
name: "TimescaleDB"
summary: "PostgreSQL extension that turns time-series data into hypertables with compression and continuous aggregates while keeping full SQL."
primary_category: data-systems
subcategory: nosql-databases
tags: ["sql", "postgresql", "analytics", "acid", "self-hosted"]
maintainer:
  name: "Timescale"
  type: company
  url: "https://www.timescale.com"
external_ids:
  github_repo: timescale/timescaledb
links:
  official_site: "https://www.timescale.com/"
  documentation: "https://docs.timescale.com/"
  repository: "https://github.com/timescale/timescaledb"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: freemium
  summary: "TimescaleDB community features and Timescale Cloud are offered under separate terms; exact licensing boundaries were not verified in this record."
  status: unknown
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Performance
      price_usd_month: 30
      summary: Standard services; compute starts at $30/month, with compute metered hourly and storage billed per GiB-month. Up to 4 services, 8 CPU and 32 GB memory per service, 16 TB storage, and 5K IOPS.
    - name: Scale
      price_usd_month: 36
      summary: Standard services; compute starts at $36/month, with compute metered hourly and storage billed per GiB-month. Unlimited services, up to 32 CPU and 128 GB memory per service, 64 TB storage, and 40K IOPS.
    - name: Enterprise
      price_usd_month: null
      summary: Standard services; custom pricing and terms. Up to 64 CPU and 256 GB memory per service, 64 TB storage, and 80K IOPS.
    - name: On Performance
      price_usd_month: 39
      summary: Fluid services; compute starts at $39/month, metered per minute, with storage billed per GiB-month. Up to 8 CPU, 64 GB memory, 16 TB storage, 6K IOPS, and 4 branches per service.
    - name: On Scale
      price_usd_month: 47
      summary: Fluid services; compute starts at $47/month, metered per minute, with storage billed per GiB-month. Up to 32 CPU, 256 GB memory, 128 TB storage, 192K IOPS, and 10 branches per service.
    - name: On Enterprise
      price_usd_month: null
      summary: Fluid services; custom pricing and terms, with compute metered per minute. Up to 32 CPU, 256 GB memory, 128 TB storage, 192K IOPS, and 10 branches per service.
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["SQL", "PostgreSQL"]
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "2.32.3"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2017-06-28'
    - major: '1'
      status: unknown
      released_at: '2018-10-30'
    - major: '2'
      status: current
      released_at: '2020-12-21'
fit:
  use_when:
    - {statement: "Time-series data grows large in PostgreSQL and needs partitioning by time with compression.", evidence_ids: ["ev-002"]}
    - {statement: "You need continuous aggregates and retention policies inside SQL transactions.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your analytical workload spans many sources or shapes better served by a dedicated OLAP warehouse.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Hypertable chunk design and compression policies need tuning; wrong chunk intervals hurt ingest and query performance.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:postgresql, relation: works_with, status: conditional, conditions: "TimescaleDB runs as a PostgreSQL extension, so existing PostgreSQL tooling and SQL apply.", evidence_ids: ["ev-002"]}
  - {target_id: tech:clickhouse, relation: alternative_to, status: conditional, conditions: "Both target time-series analytics; TimescaleDB stays inside PostgreSQL while ClickHouse is a columnar OLAP engine.", evidence_ids: ["ev-002"]}
  - target_id: "tech:grafana"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "TimescaleDB time-series data is commonly queried and visualized in Grafana dashboards for monitoring."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Harden PostgreSQL authentication and TLS as usual; extension code runs inside the database process."
lock_in:
  level: medium
  notes: "Built on PostgreSQL tables and SQL, but hypertables, compression, and continuous aggregates are Timescale-specific."
evidence:
  - {id: ev-001, claim: "TimescaleDB GitHub repository is a primary source for the PostgreSQL time-series extension.", source_url: "https://github.com/timescale/timescaledb", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Timescale documentation describes hypertables, compression, continuous aggregates, and retention policies.", source_url: "https://docs.timescale.com/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official timescale/timescaledb release 2.32.3 confirms latest stable version 2.32.3.", source_url: "https://github.com/timescale/timescaledb/releases/tag/2.32.3", source_tier: "tier1_official_primary", version_scope: "2.32.3", observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official timescale/timescaledb LICENSE states source is variously licensed under Apache-2.0, an Apache-compatible licence, or the Timescale License.", source_url: "https://raw.githubusercontent.com/timescale/timescaledb/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official timescale/timescaledb releases page publishes the 2.x release history used for tracked majors."
    source_url: "https://github.com/timescale/timescaledb/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: context draft applied to tech:timescaledb: pricing.tiers (source: https://www.tigerdata.com/pricing).'
    source_url: https://www.tigerdata.com/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
  - id: "ev-007"
    claim: "Official timescale/timescaledb releases page lists versioned TimescaleDB releases."
    source_url: "https://github.com/timescale/timescaledb/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Exact TimescaleDB licensing boundaries between community and enterprise features were not verified in this record."
spec:
  data_model: "relational_time_series_hypertables"
  query_languages: ["SQL"]
  acid_support: true
  deployment_modes: ["self_hosted", "managed"]
---

# TimescaleDB

## Overview
TimescaleDB is a PostgreSQL extension that converts regular tables into hypertables partitioned automatically by time. It adds columnar compression, continuous aggregates, data retention policies, and job scheduling while preserving full PostgreSQL SQL and transactions.

## When to use
- Time-series data grows large in PostgreSQL and needs partitioning by time with compression.
- You need continuous aggregates and retention policies inside SQL transactions.

## When to avoid
- Your analytical workload spans many sources or shapes better served by a dedicated OLAP warehouse.

## Installation and setup
```bash
docker run -d --name timescaledb -p 5432:5432 -e POSTGRES_PASSWORD=localdevonly timescale/timescaledb:latest-pg16
```

## Configuration and usage
```sql
CREATE TABLE readings (
  time TIMESTAMPTZ NOT NULL,
  device_id INT,
  temperature FLOAT
);
SELECT create_hypertable('readings', 'time');
```

## Limitations and trade-offs
- Hypertable chunk design and compression policies need tuning; wrong chunk intervals hurt ingest and query performance.
- Compression segments and columnstore conversion change query plans; test policies against production-like data volume.

## Security and trust
- Harden PostgreSQL authentication and TLS as usual; extension code runs inside the database process.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GitHub repository or official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Exact TimescaleDB licensing boundaries between community and enterprise features were not verified in this record.
