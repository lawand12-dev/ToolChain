---
schema_version: "2.0.0"
id: tech:hudi
record_revision: 2
kind: engineering_resource
name: "Apache Hudi"
aliases: ["Hudi"]
summary: "Apache project and open table format bringing upserts, deletes, and incremental change capture to datasets on object storage."
primary_category: data-systems
subcategory: lakehouse-formats
tags: ["open-standard", "open-source", "analytics", "sql", "self-hosted"]
maintainer:
  name: "Apache Software Foundation"
  type: foundation
  url: "https://hudi.apache.org"
external_ids:
  github_repo: apache/hudi
links:
  official_site: "https://hudi.apache.org/"
  documentation: "https://hudi.apache.org/docs/overview"
  repository: "https://github.com/apache/hudi"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Apache Hudi is Apache-2.0 open source; storage and compute are billed by the platforms hosting the tables."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Java", "Scala", "Python"]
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
  latest_stable: 1.2.1
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2020-07-21"
fit:
  use_when:
    - {statement: "Pipelines need upserts, deletes, and incremental reads over tables stored as files on object storage.", evidence_ids: ["ev-002"]}
    - {statement: "Change data capture from streaming sources must land in queryable tables with record-level freshness tracking.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your engines only support Iceberg or Delta metadata, or you want a managed warehouse instead of an open format.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Hudi is both a project with writers and a table format, so engine and writer compatibility must be checked per deployment.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:duckdb, relation: works_with, status: conditional, conditions: "DuckDB can read Hudi tables through its Hudi support for compatible table types.", evidence_ids: ["ev-002"]}
  - {target_id: tech:clickhouse, relation: alternative_to, status: conditional, conditions: "Both serve analytical queries; Hudi is a table format on object storage while ClickHouse is a columnar database itself.", evidence_ids: ["ev-002"]}
  - target_id: "tech:spark"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Hudi integrates with Apache Spark for ingestion, queries, and table services via its Spark bundles."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: mixed
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage", "cloud_account_credentials"]
  trust_notes: "Object-store and catalog credentials control table files and timeline metadata; scope them per table prefix."
lock_in:
  level: medium
  notes: "Open format, but Hudi writers, clustering, and timeline semantics are project-specific beyond the on-disk layout."
evidence:
  - {id: ev-001, claim: "Apache Hudi GitHub repository publishes Hudi under the Apache License 2.0.", source_url: "https://github.com/apache/hudi", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Hudi documentation describes table types, upserts, incremental pulls, and clustering.", source_url: "https://hudi.apache.org/docs/overview", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official apache/hudi releases page publishes the Apache Hudi release history used for tracked majors."
    source_url: "https://github.com/apache/hudi/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official apache/hudi release release-1.2.1 publishes version 1.2.1."
    source_url: "https://github.com/apache/hudi/releases/tag/release-1.2.1"
    source_tier: "tier1_official_primary"
    version_scope: "1.2.1"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Apache Hudi README describes built-in ingestion tools for Apache Spark/Flink users and Spark bundles built with Maven for Spark versions."
    source_url: "https://github.com/apache/hudi/blob/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Classification note: Hudi is an Apache project and table format, recorded here as an engineering_resource with subtype open_standard."
  - "Engine support per Hudi table type and clustering feature was not verified in this record."
spec:
  resource_subtype: "open_standard"
  format: "open table format specification and writer implementations"
  intended_audience: "Data engineers building lakehouse storage on object stores"
  standard_body: "Apache Software Foundation"
---

# Apache Hudi

## Overview
Apache Hudi is an Apache project and open table format for analytical datasets on object storage. Its table types support upserts and deletes on files, record-level indexes, and incremental pulls that expose only changes since a prior point in time.

## When to use
- Pipelines need upserts, deletes, and incremental reads over tables stored as files on object storage.
- Change data capture from streaming sources must land in queryable tables with record-level freshness tracking.

## When to avoid
- Your engines only support Iceberg or Delta metadata, or you want a managed warehouse instead of an open format.

## Installation and setup
```bash
pip install pyhudi
```

## Configuration and usage
```sql
CREATE TABLE orders (
  order_id BIGINT,
  customer_id BIGINT,
  amount DECIMAL(18, 2)
) USING hudi
TBLPROPERTIES (
  primaryKey = 'order_id',
  preCombineField = 'amount',
  type = 'COPY_ON_WRITE'
);
```

## Limitations and trade-offs
- Hudi is both a project with writers and a table format, so engine and writer compatibility must be checked per deployment.
- Copy-on-write and merge-on-read table types trade write cost against read cost; pick per workload and tune clustering.

## Security and trust
- Object-store and catalog credentials control table files and timeline metadata; scope them per table prefix.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.
- Classification is recorded in unknowns: a project plus table format classified here as open_standard.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GitHub repository | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Classification note: Hudi is an Apache project and table format, recorded here as an engineering_resource with subtype open_standard. Engine support per Hudi table type and clustering feature was not verified in this record.
