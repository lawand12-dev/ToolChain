---
schema_version: "2.0.0"
id: tech:questdb
record_revision: 2
kind: database_engine
name: "QuestDB"
summary: "High-performance time-series database using a columnar engine and SQL with fast ingestion, designed for high-throughput analytical workloads."
primary_category: data-systems
subcategory: nosql-databases
tags: ["analytics", "sql", "open-source", "self-hosted", "metrics"]
maintainer:
  name: "QuestDB"
  type: company
  url: "https://questdb.com"
external_ids:
  github_repo: questdb/questdb
links:
  official_site: "https://questdb.com"
  documentation: "https://questdb.com/docs/"
  repository: "https://github.com/questdb/questdb"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: freemium
  summary: "QuestDB Open Source is Apache-2.0; QuestDB Cloud and Enterprise offerings are commercially licensed."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: QuestDB Enterprise
      price_usd_month: null
      summary: Custom pricing; contact sales. No fixed monthly price or per-seat/usage billing basis shown. Includes enterprise features such as replicas and tiered object storage, high availability, security, and SLA-backed support.
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["SQL", "Java"]
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "10.3.0"
  lts: null
  tracked_majors:
    - major: '1'
      status: eol
      released_at: '2014-05-06'
    - major: '2'
      status: eol
      released_at: '2014-08-18'
      snapshot_path: "knowledge/versions/tech-questdb/2.md"
      migration_url: "https://api.github.com/repos/questdb/questdb/releases?per_page=100&page=1"
    - major: '3'
      status: eol
      released_at: '2018-10-07'
      snapshot_path: "knowledge/versions/tech-questdb/3.md"
      migration_url: "https://api.github.com/repos/questdb/questdb/releases?per_page=100&page=1"
    - major: '4'
      status: eol
      released_at: '2019-11-19'
      snapshot_path: "knowledge/versions/tech-questdb/4.md"
      migration_url: "https://api.github.com/repos/questdb/questdb/releases?per_page=100&page=1"
    - major: '5'
      status: eol
      released_at: '2020-06-17'
      snapshot_path: "knowledge/versions/tech-questdb/5.md"
      migration_url: "https://api.github.com/repos/questdb/questdb/releases?per_page=100&page=1"
    - major: '6'
      status: eol
      released_at: '2021-05-10'
      snapshot_path: "knowledge/versions/tech-questdb/6.md"
      migration_url: "https://api.github.com/repos/questdb/questdb/releases?per_page=100&page=1"
    - major: '7'
      status: unknown
      released_at: '2023-02-03'
    - major: '8'
      status: unknown
      released_at: '2024-05-29'
    - major: '9'
      status: unknown
      released_at: '2025-07-11'
    - major: '10'
      status: current
      released_at: '2026-08-06'
fit:
  use_when:
    - {statement: "You need fast time-series ingestion and SQL analytics over large timestamped datasets.", evidence_ids: ["ev-002"]}
    - {statement: "You want PostgreSQL-wire compatible SQL access for dashboards and analysis tools.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your workload needs full ACID OLTP transactions or a general-purpose operational database.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "QuestDB is optimized for append-heavy time-series data, not arbitrary OLTP update patterns.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:clickhouse, relation: alternative_to, status: conditional, conditions: "Both are high-performance columnar engines; QuestDB focuses on time-series ingestion and SQL.", evidence_ids: ["ev-002"]}
  - {target_id: tech:duckdb, relation: alternative_to, status: conditional, conditions: "DuckDB is embedded OLAP, while QuestDB is a server-oriented time-series engine for continuous ingestion.", evidence_ids: ["ev-002"]}
  - target_id: "tech:postgresql"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "QuestDB exposes a PostgreSQL-wire protocol so PostgreSQL-compatible clients can query it."
    status: "verified"
    evidence_ids: ["ev-007"]
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Restrict PostgreSQL-wire and HTTP ports to trusted networks; use authentication where exposed beyond localhost."
lock_in:
  level: low
  notes: "Apache-2.0 core with SQL access keeps exit costs low; enterprise cluster features differ."
evidence:
  - {id: ev-001, claim: "QuestDB LICENSE.txt on GitHub is the Apache License 2.0 text, and QuestDB terms state open source is Apache-2.0.", source_url: "https://github.com/questdb/questdb/blob/master/LICENSE.txt", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official QuestDB documentation describes its columnar time-series engine, SQL, and ingestion protocols.", source_url: "https://questdb.com/docs/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official questdb/questdb release 10.3.0 confirms version 10.3.0 in this record.", source_url: "https://github.com/questdb/questdb/releases/tag/10.3.0", source_tier: "tier1_official_primary", version_scope: "10.3.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official questdb/questdb releases page publishes the QuestDB release history used for tracked majors."
    source_url: "https://github.com/questdb/questdb/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:questdb: pricing.tiers (source: https://questdb.com/enterprise/).'
    source_url: https://questdb.com/enterprise/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
  - id: "ev-006"
    claim: "Official questdb/questdb releases page lists versioned QuestDB releases with publication dates."
    source_url: "https://github.com/questdb/questdb/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official QuestDB documentation describes configuring the PostgreSQL wire protocol for QuestDB server access."
    source_url: "https://questdb.com/docs/configuration/postgres-wire-protocol/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "QuestDB Cloud and Enterprise pricing and feature boundaries were not verified in this record."
spec:
  data_model: "time_series_columnar"
  query_languages: ["SQL", "InfluxDB Line Protocol"]
  acid_support: false
  deployment_modes: ["self_hosted", "managed"]
  wire_protocol: "PostgreSQL wire and HTTP"
---

# QuestDB

## Overview
QuestDB is an open-source time-series database built on a columnar storage engine with SQL as its primary interface. It focuses on fast ingestion and analytical queries over timestamped data.

## When to use
- You need fast time-series ingestion and SQL analytics over large timestamped datasets.
- You want PostgreSQL-wire compatible SQL access for dashboards and analysis tools.

## When to avoid
- Your workload needs full ACID OLTP transactions or a general-purpose operational database.

## Installation and setup
```bash
docker run -p 9000:9000 -p 8812:8812 questdb/questdb
```

## Configuration and usage
```sql
CREATE TABLE trades (
  symbol SYMBOL,
  price DOUBLE,
  ts TIMESTAMP
 ) TIMESTAMP(ts);
INSERT INTO trades VALUES ('ACME', 42.5, '2026-01-01T00:00:00Z');
```

## Limitations and trade-offs
- QuestDB is optimized for append-heavy time-series data, not arbitrary OLTP update patterns.
- Cluster and enterprise features differ from the open-source edition; verify topology needs.

## Security and trust
- Restrict PostgreSQL-wire and HTTP ports to trusted networks; use authentication where exposed beyond localhost.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Apache-2.0 license text | Official source | 2026-12-11 |
| `ev-002` | Official docs | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. QuestDB Cloud and Enterprise pricing and feature boundaries were not verified in this record.
