---
schema_version: "2.0.0"
id: tech:doris
record_revision: 2
kind: database_engine
name: "Apache Doris"
aliases: ["Doris"]
summary: "MPP columnar analytical database providing real-time SQL querying over large partitioned tables for dashboards and reporting workloads."
primary_category: data-systems
subcategory: nosql-databases
tags: ["sql", "analytics", "open-source", "self-hosted", "distributed-systems", "mysql"]
maintainer:
  name: "Apache Software Foundation"
  type: foundation
  url: "https://doris.apache.org"
external_ids:
  github_repo: apache/doris
links:
  official_site: "https://doris.apache.org/"
  documentation: "https://doris.apache.org/docs/"
  repository: "https://github.com/apache/doris"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Apache Doris is Apache-2.0 open source; storage and compute for hosted deployments are billed by their providers."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "cloud"]
languages: ["Java", "C++", "SQL", "MySQL dialect"]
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
  latest_stable: "4.2.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2021-05-26'
    - major: '2'
      status: unknown
      released_at: '2024-03-11'
    - major: '3'
      status: unknown
      released_at: '2025-06-16'
    - major: '4'
      status: current
      released_at: '2026-03-31'
fit:
  use_when:
    - {statement: "Dashboards and reporting need sub-second SQL aggregation over billions of rows on a self-hosted MPP engine.", evidence_ids: ["ev-002"]}
    - {statement: "Streaming or batch loads must be queryable immediately without a separate serving layer.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your workload is transactional OLTP, or you need a fully managed warehouse with no cluster operations.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Columnar MPP scans are fast, but row-level updates and small-table overhead make Doris a poor primary transactional store.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:clickhouse, relation: alternative_to, status: conditional, conditions: "Both are columnar analytical engines; Doris targets MySQL-protocol SQL serving while ClickHouse uses its own client protocol and SQL dialect.", evidence_ids: ["ev-002"]}
  - target_id: "tech:spark"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Spark reads and writes Doris tables through the Spark Doris Connector."
    status: "verified"
    evidence_ids: ["ev-006"]
  - {target_id: tech:starrocks, relation: alternative_to, status: conditional, conditions: "Both run distributed analytical SQL; Doris and StarRocks differ in storage, indexing, and ecosystem despite similar workloads.", evidence_ids: ["ev-002"]}
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Enable Doris authentication and TLS for client connections and scope load privileges to the tables each pipeline owns."
lock_in:
  level: low
  notes: "Apache-2.0 engine speaking SQL over the MySQL protocol; partition and bucket design still shapes table migration effort."
evidence:
  - {id: ev-001, claim: "Apache Doris GitHub repository publishes Doris under the Apache License 2.0.", source_url: "https://github.com/apache/doris", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Doris documentation covers frontend and backend nodes, partitioning, streaming loads, and SQL querying.", source_url: "https://doris.apache.org/docs/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official apache/doris release 4.2.0 confirms latest stable version 4.2.0 published 2026-12-14.", source_url: "https://github.com/apache/doris/releases/tag/4.2.0", source_tier: "tier1_official_primary", version_scope: "4.2.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official apache/doris releases page publishes the 4.x release history used for tracked majors."
    source_url: "https://github.com/apache/doris/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official apache/doris releases page lists 4.x releases with their publication dates."
    source_url: "https://github.com/apache/doris/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Apache Doris documentation covers the Spark Doris Connector for reading and writing Doris tables from Spark."
    source_url: "https://doris.apache.org/docs/ecosystem/spark-doris-connector/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Managed Doris offerings and cloud pricing were not verified in this record."
spec:
  data_model: "columnar_mpp_analytical"
  query_languages: ["SQL", "MySQL protocol"]
  acid_support: true
  deployment_modes: ["self_hosted", "distributed", "managed"]
---

# Apache Doris

## Overview
Apache Doris is an MPP columnar database for real-time analytics. Frontend nodes plan SQL queries over data partitioned and bucketed across backend nodes, stream loads become queryable immediately, and clients connect over the MySQL protocol.

## When to use
- Dashboards and reporting need sub-second SQL aggregation over billions of rows on a self-hosted MPP engine.
- Streaming or batch loads must be queryable immediately without a separate serving layer.

## When to avoid
- Your workload is transactional OLTP, or you need a fully managed warehouse with no cluster operations.

## Installation and setup
```bash
docker run -d --name doris-fe -p 9030:9030 apache/doris:fe-2.1.7
```

## Configuration and usage
```sql
CREATE TABLE orders (
  order_id BIGINT,
  customer_id BIGINT,
  amount DECIMAL(18, 2)
)
PARTITION BY RANGE (order_id) ()
DISTRIBUTED BY HASH(customer_id) BUCKETS 8
PROPERTIES ('replication_num' = '1');
```

## Limitations and trade-offs
- Columnar MPP scans are fast, but row-level updates and small-table overhead make Doris a poor primary transactional store.
- Partition granularity and bucket counts must track data volume; oversharding small tables hurts query planning.

## Security and trust
- Enable Doris authentication and TLS for client connections and scope load privileges to the tables each pipeline owns.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Managed Doris offerings and cloud pricing were not verified in this record.
