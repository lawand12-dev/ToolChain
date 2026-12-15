---
schema_version: "2.0.0"
id: tech:iceberg
record_revision: 2
kind: engineering_resource
name: "Apache Iceberg"
aliases: ["Iceberg"]
summary: "Open table format for large analytical datasets on object storage providing ACID transactions, schema evolution, and partition evolution."
primary_category: data-systems
subcategory: lakehouse-formats
tags: ["open-standard", "open-source", "analytics", "sql", "self-hosted"]
maintainer:
  name: "Apache Software Foundation"
  type: foundation
  url: "https://iceberg.apache.org"
external_ids:
  github_repo: apache/iceberg
links:
  official_site: "https://iceberg.apache.org/"
  documentation: "https://iceberg.apache.org/docs/latest/"
  repository: "https://github.com/apache/iceberg"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Apache Iceberg is Apache-2.0 open source; storage and compute are billed by the platforms hosting the tables."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Java", "Python", "Rust", "Go"]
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
  latest_stable: "1.12.0"
  lts: null
  tracked_majors: [{"major": "1", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "Analytical tables on object storage need ACID writes, schema evolution, and reads from multiple engines.", evidence_ids: ["ev-002"]}
    - {statement: "Partition layouts must change over time without rewriting tables or breaking concurrent readers.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your workload is small, single-engine, or needs a warehouse product rather than an open table format.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Iceberg is a format and catalog contract, so engines, catalogs, and compaction jobs must be operated around it.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:duckdb, relation: works_with, status: conditional, conditions: "DuckDB can query Iceberg tables stored on object storage through its Iceberg extension.", evidence_ids: ["ev-002"]}
  - {target_id: tech:clickhouse, relation: alternative_to, status: conditional, conditions: "Both serve analytical queries; Iceberg is an open format on object storage while ClickHouse is a columnar database itself.", evidence_ids: ["ev-002"]}
  - target_id: "tech:spark"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Spark reads and writes Iceberg tables through the official Iceberg Spark runtime."
    status: "verified"
    evidence_ids: ["ev-004"]
  - target_id: "tech:flink"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Flink reads and writes Iceberg tables through the official Iceberg Flink integration."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: mixed
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage", "cloud_account_credentials"]
  trust_notes: "Catalog and object-store credentials control table metadata and data; scope them per namespace and enable versioned bucket policies."
lock_in:
  level: low
  notes: "Open format with Apache-2.0 reference implementations; catalog choice and engine features still vary by deployment."
evidence:
  - {id: ev-001, claim: "Apache Iceberg GitHub repository publishes the table format implementation under the Apache License 2.0.", source_url: "https://github.com/apache/iceberg", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Iceberg documentation describes tables, partitioning, schema evolution, and catalogs.", source_url: "https://iceberg.apache.org/docs/latest/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 1.12.0 confirmed via Official Apache Iceberg releases page: 'The latest version of Iceberg is 1.12.0'. (accessed 2026-12-12).", "source_url": "https://iceberg.apache.org/releases/", "source_tier": "tier1_official_primary", "version_scope": "1.12.0", "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official Apache Iceberg Spark getting-started documentation describes using Iceberg tables from Apache Spark."
    source_url: https://iceberg.apache.org/docs/latest/spark-getting-started/
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Apache Iceberg Flink documentation describes reading and writing Iceberg tables from Apache Flink."
    source_url: https://iceberg.apache.org/docs/latest/flink/
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
unknowns:
  - "Engine feature support for Iceberg views, deletion vectors, and catalog types varies and was not verified in this record."
spec:
  resource_subtype: "open_standard"
  format: "open table format specification and reference implementations"
  intended_audience: "Data engineers building lakehouse storage on object stores"
  standard_body: "Apache Software Foundation"
---

# Apache Iceberg

## Overview
Apache Iceberg is an open table format for large analytical datasets stored as files on object storage. Tables carry metadata snapshots that give engines ACID transactions, schema evolution, hidden partitioning, and time-travel reads across compatible engines.

## When to use
- Analytical tables on object storage need ACID writes, schema evolution, and reads from multiple engines.
- Partition layouts must change over time without rewriting tables or breaking concurrent readers.

## When to avoid
- Your workload is small, single-engine, or needs a warehouse product rather than an open table format.

## Installation and setup
```bash
pip install pyiceberg
```

## Configuration and usage
```python
from pyiceberg.catalog import load_catalog

catalog = load_catalog("prod", **{"type": "sqlalchemy", "uri": "sqlite:///.warehouse/iceberg.db"})
table = catalog.load_table("analytics.orders")
print(table.scan().to_arrow())
```

## Limitations and trade-offs
- Iceberg is a format and catalog contract, so engines, catalogs, and compaction jobs must be operated around it.
- Small files and uncompacted snapshots accumulate without maintenance jobs for compaction and expiration.

## Security and trust
- Catalog and object-store credentials control table metadata and data; scope them per namespace and enable versioned bucket policies.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GitHub repository | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |
