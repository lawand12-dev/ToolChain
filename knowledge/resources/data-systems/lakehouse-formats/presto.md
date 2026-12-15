---
schema_version: "2.0.0"
id: tech:presto
record_revision: 2
kind: database_engine
name: "PrestoDB"
aliases: ["Presto"]
summary: "Distributed SQL query engine federating interactive analytics across data warehouses, lakes, and relational sources in place."
primary_category: data-systems
subcategory: lakehouse-formats
tags: ["sql", "analytics", "distributed-systems", "open-source", "self-hosted"]
maintainer:
  name: "Presto Foundation"
  type: foundation
  url: "https://prestodb.io"
external_ids:
  github_repo: prestodb/presto
links:
  official_site: "https://prestodb.io/"
  documentation: "https://prestodb.io/docs/current/"
  repository: "https://github.com/prestodb/presto"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "PrestoDB is Apache-2.0 open source; storage and managed deployments are billed by their providers."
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
  latest_stable: "0.300"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2025-08-27"
fit:
  use_when:
    - {statement: "Analysts need one SQL endpoint federating Hive, Iceberg, and relational sources without copying data.", evidence_ids: ["ev-002"]}
    - {statement: "Interactive queries must scan lakehouse tables alongside warehouse tables in a single query.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your workload needs a storage engine with its own transactional writes, or a single-user embedded query tool.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Federated querying avoids copies, but connector pushdown varies, so some queries scan far more data than a native warehouse would.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:trino, relation: alternative_to, status: conditional, conditions: "Both are distributed SQL query engines; PrestoDB is the original lineage while Trino is its community fork with separate release governance.", evidence_ids: ["ev-002"]}
  - {target_id: tech:iceberg, relation: works_with, status: conditional, conditions: "Presto connectors query Apache Iceberg tables stored on object storage or in catalogs in place.", evidence_ids: ["ev-002"]}
  - {target_id: tech:duckdb, relation: alternative_to, status: conditional, conditions: "Presto is a distributed multi-node SQL engine while DuckDB is an embedded single-process analytical database.", evidence_ids: ["ev-002", "ev-005"]}
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Authenticate coordinator and worker access, enable TLS, and scope catalog connector credentials per data source."
lock_in:
  level: low
  notes: "Apache-2.0 engine querying standard SQL in place; catalog connector configuration and tuning shape migration effort."
evidence:
  - {id: ev-001, claim: "PrestoDB GitHub repository publishes Presto under the Apache License 2.0.", source_url: "https://github.com/prestodb/presto", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Presto documentation covers coordinators, workers, catalogs, connectors, and SQL querying.", source_url: "https://prestodb.io/docs/current/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official prestodb/presto release 0.300 confirms latest stable version 0.300 released 2026-11-04.", source_url: "https://github.com/prestodb/presto/releases/tag/0.300", source_tier: "tier1_official_primary", version_scope: "0.300", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official prestodb/presto releases list the 0.x line and earlier release history with 0.x current."
    source_url: https://github.com/prestodb/presto/releases
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - {id: "ev-005", claim: "Official DuckDB documentation describes DuckDB as an in-process analytical SQL database.", source_url: "https://duckdb.org/docs/", source_tier: "tier1_official_primary", version_scope: "2.x", observed_at: "2026-12-15"}
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Presto connector feature support and managed service offerings were not verified in this record."
spec:
  data_model: "federated_sql_query_engine"
  query_languages: ["SQL"]
  acid_support: false
  deployment_modes: ["self_hosted", "distributed", "managed"]
---

# PrestoDB

## Overview
PrestoDB is a distributed SQL query engine for interactive analytics. A coordinator plans queries across workers, connectors read data in place from sources such as Hive, Iceberg tables, and relational databases, and results stream back without staging copies of the data.

## When to use
- Analysts need one SQL endpoint federating Hive, Iceberg, and relational sources without copying data.
- Interactive queries must scan lakehouse tables alongside warehouse tables in a single query.

## When to avoid
- Your workload needs a storage engine with its own transactional writes, or a single-user embedded query tool.

## Installation and setup
```bash
docker run -d --name presto -p 8080:8080 prestodb/presto:latest
```

## Configuration and usage
```yaml
catalogs:
  hive:
    connector.name: hive
    hive.metastore.uri: thrift://hive-metastore:9083
  iceberg:
    connector.name: iceberg
    iceberg.catalog.type: hive_metastore
```

## Limitations and trade-offs
- Federated querying avoids copies, but connector pushdown varies, so some queries scan far more data than a native warehouse would.
- Without its own storage engine, Presto performance follows connector pushdown and source layout; materialization remains the caller's job.

## Security and trust
- Authenticate coordinator and worker access, enable TLS, and scope catalog connector credentials per data source.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Presto connector feature support and managed service offerings were not verified in this record.
