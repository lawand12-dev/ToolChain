---
schema_version: "2.0.0"
id: tech:starrocks
record_revision: 2
kind: database_engine
name: "StarRocks"
summary: "High-performance analytical database using a columnar MPP engine for real-time OLAP queries over large datasets with SQL."
primary_category: data-systems
subcategory: nosql-databases
tags: ["analytics", "sql", "distributed-systems", "open-source", "self-hosted"]
maintainer:
  name: "StarRocks"
  type: company
  url: "https://www.starrocks.io"
external_ids:
  github_repo: StarRocks/starrocks
links:
  official_site: "https://www.starrocks.io"
  documentation: "https://docs.starrocks.io/en/latest/"
  repository: "https://github.com/StarRocks/starrocks"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: freemium
  summary: "StarRocks core is Apache-2.0 open source; StarRocks managed cloud offerings are commercial."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Open Source
      price_usd_month: 0
      summary: Open Source high-performance data warehouse; Get Started for Free.
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["SQL", "C++"]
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
  latest_stable: "4.2.0"
  lts: null
  tracked_majors:
    - major: '1'
      status: eol
      released_at: '2021-11-02'
    - major: '2'
      status: unknown
      released_at: '2022-01-22'
    - major: '3'
      status: unknown
      released_at: '2023-05-17'
    - major: '4'
      status: current
      released_at: '2025-10-17'
fit:
  use_when:
    - {statement: "Interactive analytics needs fast OLAP queries over billions of rows through SQL.", evidence_ids: ["ev-002"]}
    - {statement: "You want an open-source columnar engine with materialized views and real-time ingest.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your primary workload is OLTP transactional processing rather than analytical querying.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "The MPP columnar design needs data modeling around sort keys and partitioning; point OLTP lookups are not its strength.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:clickhouse, relation: alternative_to, status: conditional, conditions: "Both are columnar OLAP engines; StarRocks emphasizes SQL compatibility and materialized views.", evidence_ids: ["ev-002"]}
  - {target_id: tech:duckdb, relation: alternative_to, status: conditional, conditions: "DuckDB is embedded single-node analytics, while StarRocks is a distributed cluster engine.", evidence_ids: ["ev-002"]}
  - target_id: "tech:mysql"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Connect MySQL-protocol clients and BI software to StarRocks using its MySQL protocol compatibility."
    status: "verified"
    evidence_ids: ["ev-007"]
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Restrict frontend and backend ports to trusted networks and enable authentication and TLS for production clusters."
lock_in:
  level: low
  notes: "Apache-2.0 engine with standard SQL; proprietary managed features and internal metadata remain vendor-specific."
evidence:
  - {id: ev-001, claim: "StarRocks GitHub repository publishes the analytical database under the Apache License 2.0.", source_url: "https://github.com/StarRocks/starrocks", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official StarRocks documentation describes the columnar MPP engine, materialized views, and SQL analytics.", source_url: "https://docs.starrocks.io/en/latest/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official StarRocks/starrocks release 4.2.0 corresponds to recorded latest stable version 4.2.0.", source_url: "https://github.com/StarRocks/starrocks/releases/tag/4.2.0", source_tier: "tier1_official_primary", version_scope: "4.2.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official StarRocks/starrocks releases page publishes the 4.x release history used for tracked majors."
    source_url: "https://github.com/StarRocks/starrocks/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:starrocks: pricing.tiers (source: https://www.starrocks.io/).'
    source_url: https://www.starrocks.io/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
  - id: "ev-006"
    claim: "Official StarRocks/starrocks releases page lists versioned releases with publication dates."
    source_url: "https://github.com/StarRocks/starrocks/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official StarRocks README states StarRocks supports ANSI SQL syntax and is compatible with the MySQL protocol, so various clients and BI software can be used to access StarRocks."
    source_url: "https://raw.githubusercontent.com/StarRocks/starrocks/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "StarRocks managed cloud pricing and feature limits were not verified in this record."
spec:
  data_model: "relational_columnar_olap"
  query_languages: ["SQL"]
  acid_support: true
  deployment_modes: ["self_hosted", "managed", "distributed"]
---

# StarRocks

## Overview
StarRocks is a high-performance analytical database built on a columnar MPP architecture for real-time OLAP. It serves SQL queries over large replicated datasets with materialized views, star-join optimization, and streaming ingest from external catalogs.

## When to use
- Interactive analytics needs fast OLAP queries over billions of rows through SQL.
- You want an open-source columnar engine with materialized views and real-time ingest.

## When to avoid
- Your primary workload is OLTP transactional processing rather than analytical querying.

## Installation and setup
```bash
docker run -d --name starrocks -p 9030:9030 -p 8030:8030 -p 8040:8040 starrocks/allin1-ubuntu:latest
```

## Configuration and usage
```sql
CREATE TABLE sales (
  user_id BIGINT,
  amount DECIMAL(12, 2)
) ENGINE=OLAP
DISTRIBUTED BY HASH(user_id) BUCKETS 32;
```

## Limitations and trade-offs
- The MPP columnar design needs data modeling around sort keys and partitioning; point OLTP lookups are not its strength.
- Frontend metadata and backend storage must be sized for retention and compaction; capacity planning differs from row stores.

## Security and trust
- Restrict frontend and backend ports to trusted networks and enable authentication and TLS for production clusters.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GitHub repository or official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. StarRocks managed cloud pricing and feature limits were not verified in this record.
