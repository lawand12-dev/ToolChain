---
schema_version: "2.0.0"
id: tech:influxdb
record_revision: 2
kind: database_engine
name: "InfluxDB"
aliases: ["Influx"]
summary: "Time-series database for metrics, events, and IoT telemetry, storing timestamped data with query support for analytical access patterns."
primary_category: data-systems
subcategory: nosql-databases
tags: ["analytics", "metrics", "self-hosted", "nosql"]
maintainer:
  name: "InfluxData"
  type: company
  url: "https://www.influxdata.com"
external_ids:
  github_repo: influxdata/influxdb
links:
  official_site: "https://www.influxdata.com/"
  documentation: "https://docs.influxdata.com/"
  repository: "https://github.com/influxdata/influxdb"
license:
  spdx: "Apache-2.0"
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: freemium
  summary: "InfluxDB releases vary by edition and version; exact license terms and cloud pricing were not verified in this record."
  status: unknown
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: InfluxDB 3 Enterprise
      price_usd_month: null
      summary: Custom pricing based on CPU configuration; self-managed, deploy anywhere, unlimited scale with no service quotas, and a 30-day free trial.
    - name: InfluxDB 3 Core
      price_usd_month: null
      summary: Open source and self-managed for local development, exploration, and prototyping; community supported.
    - name: InfluxDB Cloud Serverless
      price_usd_month: null
      summary: 'Pay-as-you-go usage pricing with no minimum commitment: $0.0025 per MB written, $0.012 per 100 query executions, $0.002 per GB-hour stored, and $0.09 per GB transferred out; $250 starting credit.'
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Go", "Rust"]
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
  latest_stable: "3.12.3"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2014-01-31'
    - major: '1'
      status: supported
      released_at: '2016-11-21'
    - major: '2'
      status: current
      released_at: '2020-11-10'
    - major: '3'
      status: current
      released_at: '2025-04-16'
fit:
  use_when:
    - {statement: "You ingest large volumes of timestamped metrics or telemetry and query time-windowed aggregates.", evidence_ids: ["ev-002"]}
    - {statement: "You need a dedicated store for monitoring data separate from transactional application data.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your workload is primarily relational transactions, joins, or document-style application state.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "High-cardinality tag design can overload storage and query performance if modeled like relational tables.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:clickhouse, relation: alternative_to, status: conditional, conditions: "Both store time-series and analytical data; InfluxDB is purpose-built for metrics ingestion while ClickHouse is general columnar OLAP.", evidence_ids: ["ev-002"]}
  - target_id: "tech:grafana"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "InfluxDB time-series data is commonly queried and visualized in Grafana dashboards."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:prometheus"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Prometheus is a monitoring system with its own time-series database; InfluxDB is a dedicated time-series database for metrics and telemetry storage."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Issue scoped tokens per writer and reader, and back up bucket data before upgrades."
lock_in:
  level: medium
  notes: "Edition and version differences affect features and portability; verify the exact build."
evidence:
  - {id: ev-001, claim: "InfluxDB GitHub repository is the primary source for the InfluxData time-series database implementation.", source_url: "https://github.com/influxdata/influxdb", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official InfluxData documentation covers writing time-series data, buckets, tasks, and querying.", source_url: "https://docs.influxdata.com/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official influxdata/influxdb release v3.12.3 confirms latest stable version 3.12.3.", source_url: "https://github.com/influxdata/influxdb/releases/tag/v3.12.3", source_tier: "tier1_official_primary", version_scope: "3.12.3", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official influxdata/influxdb releases page publishes the 3.x release history used for tracked majors."
    source_url: "https://github.com/influxdata/influxdb/releases"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official influxdata/influxdb releases page lists versioned InfluxDB releases."
    source_url: "https://github.com/influxdata/influxdb/releases"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: context draft applied to tech:influxdb: pricing.tiers (source: https://www.influxdata.com/influxdb-pricing/).'
    source_url: https://www.influxdata.com/influxdb-pricing/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
  - id: "ev-007"
    claim: "Official influxdata/influxdb repository presents InfluxDB as a time-series database for metrics and telemetry data."
    source_url: "https://github.com/influxdata/influxdb"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Exact licensing for the edition and version being deployed was not verified in this record."
spec:
  data_model: "time_series"
  query_languages: ["InfluxQL", "SQL"]
  acid_support: false
  deployment_modes: ["self_hosted", "managed"]
---

# InfluxDB

## Overview
InfluxDB is a purpose-built time-series database optimized for high-volume timestamped writes and time-windowed queries. It serves metrics, observability, and IoT workloads where ingestion volume dwarfs relational complexity.

## When to use
- You ingest large volumes of timestamped metrics or telemetry and query time-windowed aggregates.
- You need a dedicated store for monitoring data separate from transactional application data.

## When to avoid
- Your workload is primarily relational transactions, joins, or document-style application state.

## Installation and setup
```bash
docker run -d -p 8086:8086 -v influxdb-data:/var/lib/influxdb2 influxdb:2
```

## Configuration and usage
```bash
curl -X POST "http://localhost:8086/api/v2/write?org=dev&bucket=metrics&precision=s" \
  -H "Authorization: Token $INFLUX_TOKEN" \
  --data-raw "temperature,room=lab value=21.5 1735689600"
```

## Limitations and trade-offs
- High-cardinality tag design can overload storage and query performance if modeled like relational tables.
- Edition and version differences (open-source versus enterprise/cloud) change features and licensing; verify the exact build.

## Security and trust
- Issue scoped tokens per writer and reader, and back up bucket data before upgrades.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GitHub repository | Official source | 2026-12-11 |
| `ev-002` | Official docs | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Exact licensing for the edition and version being deployed was not verified in this record.
