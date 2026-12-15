---
schema_version: "2.0.0"
id: tech:trino
record_revision: 2
kind: database_engine
name: "Trino"
aliases: []
summary: "Distributed federated SQL query engine querying data across heterogeneous sources and lakehouse tables without moving data into the engine."
primary_category: data-systems
subcategory: lakehouse-formats
tags: ["sql", "analytics", "distributed-systems", "open-source", "self-hosted"]
maintainer:
  name: "Trino contributors"
  type: community
  url: "https://trino.io"
external_ids:
  github_repo: trinodb/trino
links:
  official_site: "https://trino.io/"
  documentation: "https://trino.io/docs/current/"
  repository: "https://github.com/trinodb/trino"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: freemium
  summary: "Trino is Apache-2.0 open source; managed Trino offerings are billed by their providers."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Trino (Apache License 2.0)
      price_usd_month: 0
      summary: Open-source software licensed under the Apache License 2.0.
platforms: ["linux", "macos", "windows", "cloud"]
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
  latest_stable: "484"
  lts: null
  tracked_majors:
    - major: '477'
      status: unknown
      released_at: "2025-09-25"
    - major: '478'
      status: unknown
      released_at: "2025-10-29"
    - major: '479'
      status: unknown
      released_at: "2025-12-15"
    - major: '480'
      status: unknown
      released_at: "2026-03-24"
    - major: '481'
      status: unknown
      released_at: "2026-05-12"
    - major: '482'
      status: unknown
      released_at: "2026-06-25"
    - major: '483'
      status: unknown
      released_at: "2026-07-18"
    - major: '484'
      status: current
      released_at: "2026-10-16"
fit:
  use_when:
    - {statement: "Analysts need one SQL surface over object storage tables plus operational databases without copying data between them.", evidence_ids: ["ev-002"]}
    - {statement: "Lakehouse tables in Iceberg, Delta, or Hudi format must be queried alongside relational sources in joins.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your workload needs a transactional OLTP database, stored data in the engine, or single-node embedded querying.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Federation avoids data copies but pushes predicate and projection logic to connectors of varying maturity.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:duckdb, relation: alternative_to, status: conditional, conditions: "Both run analytical SQL; Trino federates across a cluster of sources while DuckDB is an embedded single-node engine.", evidence_ids: ["ev-002"]}
  - {target_id: tech:clickhouse, relation: alternative_to, status: conditional, conditions: "Both serve analytical queries; Trino queries external sources in place while ClickHouse stores data in its own columnar engine.", evidence_ids: ["ev-002"]}
  - {target_id: tech:docker, relation: requires, status: verified, conditions: "Running Trino in the official trinodb/trino image requires a Docker engine; the docs publish the image and tag per release.", evidence_ids: ["ev-006"]}
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "database_credentials", "cloud_account_credentials"]
  trust_notes: "Connector credentials reach every federated source; scope them per catalog and enable Trino authentication and TLS."
lock_in:
  level: low
  notes: "Apache-2.0 engine with standard SQL; catalog property files and connector tuning are Trino-specific configuration."
evidence:
  - {id: ev-001, claim: "Trino GitHub repository publishes Trino under the Apache License 2.0.", source_url: "https://github.com/trinodb/trino", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Trino documentation covers connectors, catalogs, federated queries, and cluster deployment.", source_url: "https://trino.io/docs/current/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 484 confirmed via Official Trino downloads page: 'The current Trino release is version 484'; trinodb/trino:484 container. (accessed 2026-12-12).", "source_url": "https://trino.io/download", "source_tier": "tier1_official_primary", "version_scope": "484", "observed_at": "2026-12-12"}
  - id: ev-004
    claim: "Official trinodb/trino releases list versioned releases and change history; latest stable 484 released 2026-10-16."
    source_url: https://github.com/trinodb/trino/releases
    source_tier: tier1_official_primary
    version_scope: "484"
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:trino: pricing.tiers (source: https://trino.io/).'
    source_url: https://trino.io/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: "Official Trino container documentation states running Trino in Docker requires the Docker engine and the project publishes the trinodb/trino image."
    source_url: https://trino.io/docs/current/installation/containers.html
    source_tier: tier1_official_primary
    version_scope: "484"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Connector feature support and managed Trino pricing were not verified in this record."
spec:
  data_model: "federated_sql_query_engine"
  query_languages: ["SQL"]
  acid_support: false
  deployment_modes: ["self_hosted", "distributed", "managed"]
---

# Trino

## Overview
Trino is a distributed SQL query engine that federates heterogeneous sources through connectors. Analysts write one SQL dialect against catalogs spanning object-storage table formats and operational databases, while data stays where it lives.

## When to use
- Analysts need one SQL surface over object storage tables plus operational databases without copying data between them.
- Lakehouse tables in Iceberg, Delta, or Hudi format must be queried alongside relational sources in joins.

## When to avoid
- Your workload needs a transactional OLTP database, stored data in the engine, or single-node embedded querying.

## Installation and setup
```bash
docker run -d --name trino -p 8080:8080 trinodb/trino:latest
```

## Configuration and usage
```sql
SELECT date_trunc('day', order_date) AS day, COUNT(*) AS orders
FROM iceberg.analytics.orders
WHERE order_date >= DATE '2026-01-01'
GROUP BY 1
ORDER BY 1;
```

## Limitations and trade-offs
- Federation avoids data copies but pushes predicate and projection logic to connectors of varying maturity.
- Trino is a query engine, not a transactional store; writes depend on connector support for each format.

## Security and trust
- Connector credentials reach every federated source; scope them per catalog and enable Trino authentication and TLS.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GitHub repository | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Connector feature support and managed Trino pricing were not verified in this record.
