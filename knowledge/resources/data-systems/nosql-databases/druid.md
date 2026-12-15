---
schema_version: "2.0.0"
id: tech:druid
record_revision: 2
kind: database_engine
name: "Apache Druid"
aliases: ["Druid"]
summary: "Real-time analytical data store designed for fast slice-and-dice OLAP queries on large time-series datasets from streaming and batch ingestion."
primary_category: data-systems
subcategory: nosql-databases
tags: ["sql", "analytics", "open-source", "self-hosted", "distributed-systems", "java"]
maintainer:
  name: "Apache Software Foundation"
  type: foundation
  url: "https://druid.apache.org"
external_ids:
  github_repo: apache/druid
links:
  official_site: "https://druid.apache.org/"
  documentation: "https://druid.apache.org/docs/latest/design/"
  repository: "https://github.com/apache/druid"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Apache Druid is Apache-2.0 open source; storage and compute for hosted deployments are billed by their providers."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "cloud"]
languages: ["Java", "SQL"]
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
  latest_stable: 39.0.0
  lts: null
  tracked_majors:
    - major: "39"
      status: "current"
      released_at: "2026-11-06"
fit:
  use_when:
    - {statement: "Exploratory slice-and-dice analytics must run fast over large time-partitioned event datasets.", evidence_ids: ["ev-002"]}
    - {statement: "Streaming or batch ingestion must be queryable in near real time through SQL without a separate serving layer.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your workload is transactional OLTP, or you need a fully managed warehouse with no cluster operations.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Druid's time-partitioned columnar segments optimise aggregation scans, not row-level ACID updates or arbitrary joins.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:kafka, relation: works_with, status: conditional, conditions: "Druid can ingest streaming data from Kafka topics in near real time; batch ingestion is also supported.", evidence_ids: ["ev-002"]}
  - {target_id: tech:clickhouse, relation: alternative_to, status: conditional, conditions: "Both are columnar OLAP engines; Druid partitions by time into realtime segments while ClickHouse uses MergeTree parts.", evidence_ids: ["ev-002"]}
  - {target_id: tech:starrocks, relation: alternative_to, status: conditional, conditions: "Both run distributed analytical SQL; Druid is time-series segment oriented while StarRocks uses an MPP columnar engine.", evidence_ids: ["ev-002"]}
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Enable Druid authentication and TLS for client connections and scope ingestion and query privileges to the datasources each pipeline owns."
lock_in:
  level: low
  notes: "Apache-2.0 engine speaking SQL; datasource, segment, and rollup design still shape migration effort."
evidence:
  - {id: ev-001, claim: "Apache Druid GitHub repository publishes Druid under the Apache License 2.0.", source_url: "https://github.com/apache/druid", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Druid documentation describes a real-time analytics database for fast slice-and-dice OLAP queries on large datasets.", source_url: "https://druid.apache.org/docs/latest/design/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official apache/druid GitHub release druid-39.0.0 confirms latest stable version 39.0.0 published 2026-11-06 (accessed 2026-12-15)."
    source_url: "https://github.com/apache/druid/releases/tag/druid-39.0.0"
    source_tier: "tier1_official_primary"
    version_scope: "39.0.0"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Managed Druid offerings, cloud pricing, and ingestion connector version compatibility were not verified in this record."
spec:
  data_model: "columnar_time_series_olap"
  query_languages: ["SQL"]
  acid_support: false
  deployment_modes: ["self_hosted", "managed", "distributed"]
---

# Apache Druid

## Overview
Apache Druid is a real-time analytics database designed for fast slice-and-dice OLAP queries on large datasets. Data is partitioned by time into columnar segments served by brokers, routers, historicals, and middle managers, with streaming and batch ingestion becoming queryable in near real time.

## When to use
- Exploratory slice-and-dice analytics must run fast over large time-partitioned event datasets.
- Streaming or batch ingestion must be queryable in near real time through SQL without a separate serving layer.

## When to avoid
- Your workload is transactional OLTP, or you need a fully managed warehouse with no cluster operations.

## Installation and setup
```bash
docker run -d --name druid -p 8888:8888 apache/druid:latest
```

## Configuration and usage
```sql
CREATE TABLE orders (
  order_id VARCHAR,
  customer_id VARCHAR,
  amount DOUBLE,
  event_time TIMESTAMP
)
PARTITIONED BY DAY;

SELECT customer_id, SUM(amount) AS total
FROM orders
WHERE event_time >= NOW() - INTERVAL '1' HOUR
GROUP BY customer_id;
```

## Limitations and trade-offs
- Druid's time-partitioned columnar segments optimise aggregation scans, not row-level ACID updates or arbitrary joins.
- Granularity, rollup, and segment sizing must track query patterns; oversharding or excessive rollup can distort results or hurt latency.

## Security and trust
- Enable Druid authentication and TLS for client connections and scope ingestion and query privileges to the datasources each pipeline owns.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Managed Druid offerings, cloud pricing, and ingestion connector version compatibility were not verified in this record.
