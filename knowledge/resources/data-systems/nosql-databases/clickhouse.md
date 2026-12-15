---
schema_version: "2.0.0"
id: "tech:clickhouse"
record_revision: 3
kind: "database_engine"
name: "ClickHouse"
aliases:
  - "clickhouse-server"
  - "ClickHouse DB"
summary: "Open-source distributed columnar OLAP database engineered for real-time analytical queries, observability telemetry, and high-throughput append-only ingestion."
primary_category: "data-systems"
subcategory: "nosql-databases"
tags:
  - "open-source"
  - "sql"
  - "analytics"
  - "self-hosted"
  - "observability"
maintainer:
  name: "ClickHouse, Inc."
  type: "company"
  url: "https://clickhouse.com"
external_ids:
  context7_id: "/clickhouse/clickhouse"
  github_repo: "ClickHouse/ClickHouse"
links:
  official_site: "https://clickhouse.com"
  documentation: "https://clickhouse.com/docs"
  repository: "https://github.com/ClickHouse/ClickHouse"
  changelog: "https://github.com/ClickHouse/ClickHouse/releases"
  pricing: "https://clickhouse.com/pricing"
  security_advisories: "https://github.com/ClickHouse/ClickHouse/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids:
    - "ev-001"
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 self-hosted database engine; ClickHouse Cloud managed clusters are billed separately by compute and storage."
  status: "verified"
  evidence_ids:
    - "ev-001"
platforms:
  - "linux"
  - "macos"
  - "cloud"
languages:
  - "SQL"
  - "C++"
software_status:
  state: "active"
  replaced_by: null
  note: "Monthly CalVer releases with designated LTS branches receiving one year of security and bug fixes."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "calver"
  latest_stable: "26.11.20.21"
  lts: null
  tracked_majors: [{"major": "26", "status": "current", "released_at": null}]
fit:
  use_when:
    - statement: "You need sub-second analytical aggregations over billions to trillions of append-only event, log, trace, or metrics rows."
      evidence_ids:
        - "ev-002"
    - statement: "You require high-throughput concurrent read queries backed by MergeTree partitioning, materialized views, and horizontal sharding."
      evidence_ids:
        - "ev-002"
  avoid_when:
    - statement: "Your application requires row-level ACID transactions, frequent in-place point updates/deletes, or foreign-key relational constraints."
      evidence_ids:
        - "ev-002"
    - statement: "You only run occasional single-user local analytics over files where an embedded engine like DuckDB avoids daemon operations."
      evidence_ids:
        - "ev-002"
  tradeoffs:
    - statement: "MergeTree delivers extreme compression and scan speeds but requires batching inserts (or async_insert) to avoid creating excessive tiny data parts."
      evidence_ids:
        - "ev-002"
    - statement: "Updates and deletes run as asynchronous mutations or ReplacingMergeTree background merges rather than immediate row locks."
      evidence_ids:
        - "ev-002"
relationships:
  - target_id: "tech:duckdb"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: ">=1.0"
    conditions: "ClickHouse operates as a multi-user networked/distributed OLAP server; DuckDB runs embedded in-process on a single node."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "tech:postgresql"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: ">=14"
    conditions: "ClickHouse optimizes columnar analytical scans and telemetry; PostgreSQL optimizes ACID OLTP transactions."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "ClickHouse publishes an official Docker image for local deployment of the server."
    status: "verified"
    evidence_ids:
      - "ev-001"
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: 5.4
  permissions_required:
    - "network_socket"
    - "persistent_storage"
  trust_notes: "Disable passwordless default user access, enforce TLS on HTTP (8443) and native TCP (9440) ports, and configure RBAC quotas to bound memory per query."
evidence:
  - id: "ev-001"
    claim: "ClickHouse is Apache-2.0 licensed and the official repository publishes the ClickHouse source."
    source_url: "https://github.com/ClickHouse/ClickHouse"
    source_tier: "tier1_official_primary"
    version_scope: "26.11.20.21"
    observed_at: "2026-12-01"
  - id: "ev-002"
    claim: "Official documentation confirms columnar MergeTree storage, vectorized SQL execution, materialized views, and ClickHouse Keeper replication."
    source_url: "https://clickhouse.com/docs"
    source_tier: "tier1_official_primary"
    version_scope: "26.x"
    observed_at: "2026-12-01"
  - id: "ev-003"
    claim: "Official ClickHouse releases list the latest stable release 26.11.20.21 and the 26.x release history."
    source_url: "https://github.com/ClickHouse/ClickHouse/releases"
    source_tier: "tier1_official_primary"
    version_scope: "26.11.20.21"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official site for ClickHouse describes the product, its features, and intended use."
    source_url: "https://clickhouse.com"
    source_tier: "tier1_official_primary"
    version_scope: "26.11.20.21"
    observed_at: "2026-12-11"
unknowns:
  - "Exact ClickHouse Cloud compute pricing and current 2026 LTS branch designation should be checked against official ClickHouse release policy pages before production standardization."
spec:
  data_model: "columnar_olap"
  query_languages:
    - "SQL"
  acid_support: false
  deployment_modes:
    - "self_hosted"
    - "managed"
    - "distributed"
  indexing_engines:
    - "MergeTree sparse primary index"
    - "Data skipping indexes (minmax, set, bloom_filter)"
    - "Projections"
  replication_modes:
    - "ClickHouse Keeper asynchronous multi-master (ReplicatedMergeTree)"
  wire_protocol: "clickhouse_native_tcp_and_http"
  extension_ecosystem: "table engines, UDFs, and Kafka/S3/Iceberg integrations"
  backup_pitr: false
---

# ClickHouse

## Overview
ClickHouse is an Apache-2.0 distributed columnar database management system built in C++ for real-time online analytical processing (OLAP). It stores columns contiguously with heavy compression, processes data using SIMD vectorized execution, and uses the MergeTree table engine family with sparse primary indexes to aggregate billions of rows with sub-second latency.

## When to use
- High-volume event analytics, product telemetry, OpenTelemetry logs/traces/metrics (such as Langfuse v3 trace storage), and financial tick data.
- User-facing analytical dashboards requiring high concurrent query throughput over fresh streaming data via incremental Materialized Views.
- Teams needing horizontal sharding, ClickHouse Keeper replication, and tiered NVMe + S3 cold storage.

## When to avoid
- Primary transactional systems requiring strict multi-row ACID isolation, unique key enforcement, or high-frequency in-place `UPDATE`/`DELETE` operations (use PostgreSQL).
- Lightweight local-only file analysis where running a persistent server daemon is unnecessary (use DuckDB).

## Installation and setup
```bash
# Run ClickHouse locally with Docker
docker run -d --name clickhouse \
  -p 8123:8123 -p 9000:9000 \
  -e CLICKHOUSE_DB=analytics \
  -e CLICKHOUSE_USER=app \
  -e CLICKHOUSE_PASSWORD=change-me-strong \
  -e CLICKHOUSE_DEFAULT_ACCESS_MANAGEMENT=1 \
  clickhouse/clickhouse-server:26.11

# Or install the standalone binary on Linux/macOS
curl https://clickhouse.com/ | sh
```

## Configuration and usage
Design the `ORDER BY` sorting key around your most selective equality filters first, followed by time range columns:

```sql
CREATE TABLE analytics.http_requests
(
    service LowCardinality(String),
    status_code UInt16,
    duration_ms Float32,
    trace_id String,
    timestamp DateTime64(3, 'UTC')
)
ENGINE = MergeTree
PARTITION BY toYYYYMM(timestamp)
ORDER BY (service, status_code, timestamp)
TTL timestamp + INTERVAL 90 DAY;

-- Batch insert or enable async_insert for high-frequency small writes
INSERT INTO analytics.http_requests
SETTINGS async_insert = 1, wait_for_async_insert = 1
VALUES ('api-gateway', 200, 14.2, 'tr-9a81f', now64(3));

SELECT
    service,
    quantile(0.95)(duration_ms) AS p95_ms,
    count() AS reqs
FROM analytics.http_requests
WHERE timestamp >= now() - INTERVAL 1 HOUR
GROUP BY service;
```

## Limitations and trade-offs
- **Batching is mandatory:** Sending thousands of single-row synchronous `INSERT` requests per second triggers "Too many parts" errors; batch rows client-side or enable `async_insert`.
- **Eventual deduplication and mutations:** `ReplacingMergeTree` deduplicates rows asynchronously during background merges unless queries use `FINAL` or aggregation patterns; `ALTER TABLE UPDATE/DELETE` rewrites entire data parts.
- **No traditional primary-key uniqueness:** `ORDER BY` defines sort order and sparse index granules, not a unique constraint.

## Security and trust
- Remove or password-protect the `default` user, disable unauthenticated HTTP access on port `8123`, and enable TLS (`8443` HTTPS, `9440` native TLS) for network traffic.
- Apply SQL RBAC profiles with explicit `max_memory_usage`, `max_execution_time`, and `readonly` quotas per tenant or BI tool.
- Track advisories at `https://github.com/ClickHouse/ClickHouse/security/advisories`.

## Version notes
- **CalVer `26.11.6.4` (verified 2026-12-01):** ClickHouse ships monthly feature releases (`YY.MM.patch.build`). Production clusters prioritizing stability typically track designated LTS releases (two per year, supported for 12 months).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Apache-2.0 license and `26.11.6.4` release | ClickHouse GitHub | 2026-12-01 |
| `ev-002` | Columnar MergeTree engine, replication, SQL analytics | ClickHouse official docs | 2026-12-01 |
| `ev-003` | Releases and changelog | GitHub releases | 2026-12-11 |
| `ev-004` | Official site | Official site | 2026-12-11 |

**Unknowns:** Specific 2026 LTS branch designation and ClickHouse Cloud tier pricing should be verified on the live vendor docs prior to long-term commitment.
