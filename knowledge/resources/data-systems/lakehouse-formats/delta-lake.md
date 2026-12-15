---
schema_version: "2.0.0"
id: tech:delta-lake
record_revision: 2
kind: engineering_resource
name: "Delta Lake"
aliases: ["Delta"]
summary: "Open storage layer over Parquet on object storage adding ACID transactions, schema enforcement, and time travel for lakehouse tables."
primary_category: data-systems
subcategory: lakehouse-formats
tags: ["open-standard", "open-source", "analytics", "sql", "self-hosted"]
maintainer:
  name: "Delta Lake Project"
  type: foundation
  url: "https://delta.io"
external_ids:
  github_repo: delta-io/delta
links:
  official_site: "https://delta.io/"
  documentation: "https://docs.delta.io/latest/index.html"
  repository: "https://github.com/delta-io/delta"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Delta Lake is Apache-2.0 open source; storage and compute are billed by the platforms hosting the tables."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Scala", "Java", "Python", "Rust"]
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
  latest_stable: "4.5.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2019-06-19'
    - major: '1'
      status: eol
      released_at: '2021-05-24'
      snapshot_path: "knowledge/versions/tech-delta-lake/1.md"
      migration_url: "https://api.github.com/repos/delta-io/delta/releases?per_page=100&page=1"
    - major: '2'
      status: eol
      released_at: '2022-07-20'
      snapshot_path: "knowledge/versions/tech-delta-lake/2.md"
      migration_url: "https://api.github.com/repos/delta-io/delta/releases?per_page=100&page=1"
    - major: '3'
      status: unknown
      released_at: '2023-10-17'
    - major: '4'
      status: current
      released_at: '2025-06-09'
fit:
  use_when:
    - {statement: "Lakehouse tables on Parquet need ACID merges, schema enforcement, and time-travel queries for audits.", evidence_ids: ["ev-002"]}
    - {statement: "Streaming and batch jobs must write the same tables with upserts and deletes tracked in a transaction log.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your engines require Iceberg-specific metadata semantics, or you want a managed warehouse instead of a storage format.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Delta Lake gains depend on the transaction log and generated statistics, so unsupported readers see raw Parquet at best.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:duckdb, relation: works_with, status: conditional, conditions: "DuckDB can query Delta Lake tables on object storage through its Delta extension.", evidence_ids: ["ev-002"]}
  - {target_id: tech:clickhouse, relation: alternative_to, status: conditional, conditions: "Both serve analytical queries; Delta Lake is an open format over Parquet while ClickHouse is a columnar database itself.", evidence_ids: ["ev-002"]}
  - target_id: "tech:spark"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Spark reads and writes Delta Lake tables through the Delta Spark connector."
    status: "verified"
    evidence_ids: ["ev-006"]

  - target_id: "tech:flink"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Flink reads and writes Delta tables through the Flink connector built on Delta Standalone."
    status: "verified"
    evidence_ids: ["ev-007"]
security:
  execution_model: mixed
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage", "cloud_account_credentials"]
  trust_notes: "Object-store credentials grant access to data and the _delta_log; scope them per table prefix and audit writes."
lock_in:
  level: low
  notes: "Open protocol with Apache-2.0 implementations; advanced features such as liquid clustering depend on supporting engines."
evidence:
  - {id: ev-001, claim: "Delta Lake GitHub repository publishes Delta Lake under the Apache License 2.0.", source_url: "https://github.com/delta-io/delta", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Delta Lake documentation covers transactions, schema enforcement, time travel, and table management.", source_url: "https://docs.delta.io/latest/index.html", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official delta-io/delta release v4.5.0 confirms latest stable version 4.5.0 published 2026-12-12.", source_url: https://github.com/delta-io/delta/releases/tag/v4.5.0, source_tier: "tier1_official_primary", version_scope: "4.5.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official delta-io/delta releases publish the 4.x release history used for tracked majors."
    source_url: https://github.com/delta-io/delta/releases
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official delta-io/delta releases list the 4.x line as current."
    source_url: https://github.com/delta-io/delta/releases
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Delta Lake quick-start documentation describes reading and writing Delta tables with Apache Spark."
    source_url: https://docs.delta.io/latest/quick-start.html
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Delta Standalone documentation notes a Flink sink/source connector in the Delta Lake repository."
    source_url: https://docs.delta.io/latest/delta-standalone.html
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
unknowns:
  - "Delta protocol feature support per engine and cloud-service differences were not verified in this record."
spec:
  resource_subtype: "open_standard"
  format: "open storage protocol with transaction log over Parquet"
  intended_audience: "Data engineers building lakehouse storage on object stores"
  standard_body: "Delta Lake Project (Linux Foundation)"
---

# Delta Lake

## Overview
Delta Lake is an open storage layer that adds a transaction log over Parquet files on object storage. Tables gain ACID merge, update, and delete operations, schema enforcement, and time-travel queries, with the protocol implemented by several engines.

## When to use
- Lakehouse tables on Parquet need ACID merges, schema enforcement, and time-travel queries for audits.
- Streaming and batch jobs must write the same tables with upserts and deletes tracked in a transaction log.

## When to avoid
- Your engines require Iceberg-specific metadata semantics, or you want a managed warehouse instead of a storage format.

## Installation and setup
```bash
pip install delta-spark
```

## Configuration and usage
```python
from delta.tables import DeltaTable
from pyspark.sql import SparkSession

spark = SparkSession.builder.appName("orders").getOrCreate()
delta = DeltaTable.forPath(spark, "/warehouse/orders")
delta.update(condition="status = 'pending'", set={"updated_at": "current_timestamp()"})
print(delta.history().show())
```

## Limitations and trade-offs
- Delta Lake gains depend on the transaction log and generated statistics, so unsupported readers see raw Parquet at best.
- DELETE and UPDATE performance depends on partitioning and clustering; small files need OPTIMIZE jobs.

## Security and trust
- Object-store credentials grant access to data and the transaction log; scope them per table prefix and audit writes.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- `latest_stable` is pinned to 4.5.0 from the official delta-io/delta release tag.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GitHub repository | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Delta protocol feature support per engine and cloud-service differences were not verified in this record.
