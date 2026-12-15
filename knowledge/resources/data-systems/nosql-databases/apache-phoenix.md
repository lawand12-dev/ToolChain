---
schema_version: "2.0.0"
id: tech:apache-phoenix
record_revision: 2
kind: database_engine
name: "Apache Phoenix"
aliases: []
summary: "SQL query layer compiling SQL into HBase scans to provide relational querying over wide-column HBase tables; distinct from the Elixir Phoenix framework (tech:phoenix)."
primary_category: data-systems
subcategory: nosql-databases
tags: ["sql", "acid", "open-source", "self-hosted", "distributed-systems", "java"]
maintainer:
  name: "Apache Software Foundation"
  type: foundation
  url: "https://phoenix.apache.org"
external_ids:
  github_repo: apache/phoenix
links:
  official_site: "https://phoenix.apache.org/"
  documentation: "https://phoenix.apache.org/language-reference/"
  repository: "https://github.com/apache/phoenix"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Apache Phoenix is Apache-2.0 open source; the underlying HBase and Hadoop infrastructure is operated separately."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "cloud"]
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
  latest_stable: "5.3.2"
  lts: null
  tracked_majors:
    - major: '4'
      status: unknown
      released_at: "2021-05-21"
    - major: '5'
      status: current
      released_at: "2021-06-07"
fit:
  use_when:
    - {statement: "Existing HBase wide-column tables need SQL querying, joins, and secondary indexes without a separate serving store.", evidence_ids: ["ev-002"]}
    - {statement: "Applications already invested in HBase need a JDBC/SQL interface over row-key-designed data at scale.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You have no HBase cluster, or you need a standalone database or a general federated SQL engine over many sources.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Phoenix inherits HBase row-key and compaction constraints; SQL convenience does not remove wide-column schema design duties.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:hbase, relation: requires, status: verified, conditions: "Phoenix compiles SQL into HBase scans and stores tables and indexes in HBase; a running HBase cluster is required.", evidence_ids: ["ev-002"]}
  - {target_id: tech:trino, relation: alternative_to, status: conditional, conditions: "Both expose SQL over distributed stores; Trino federates many sources while Phoenix is specific to HBase.", evidence_ids: ["ev-002"]}
  - target_id: "tech:java"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Phoenix is used through its JDBC driver, so a Java JDBC client runtime is required; the official site documents JDBC result sets over HBase."
    status: "conditional"
    evidence_ids: ["ev-005"]
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Protect the underlying HBase and ZooKeeper clusters, enforce authentication and TLS, and scope Phoenix/JDBC credentials to the tables each application owns."
lock_in:
  level: medium
  notes: "Apache-2.0 SQL layer, but HBase row-key design, column families, and Phoenix DDL shape migration effort."
evidence:
  - {id: ev-001, claim: "Apache Phoenix GitHub repository publishes Phoenix under the Apache License 2.0.", source_url: "https://github.com/apache/phoenix", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Apache Phoenix site states Phoenix compiles SQL queries into HBase scans and produces JDBC result sets.", source_url: "https://phoenix.apache.org/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official apache/phoenix release 5.3.2 confirms latest stable version 5.3.2.", source_url: "https://github.com/apache/phoenix/releases/tag/5.3.2", source_tier: "tier1_official_primary", version_scope: "5.3.2", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official apache/phoenix releases page publishes the 5.x release history used for tracked majors."
    source_url: "https://github.com/apache/phoenix/releases"
    source_tier: "tier1_official_primary"
    version_scope: "5.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Apache Phoenix site describes its JDBC driver producing JDBC result sets for SQL queries over HBase."
    source_url: "https://phoenix.apache.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Exact ACID transaction scope and supported HBase version combinations were not verified in this record."
  - "Apache Phoenix (this record) is distinct from the Elixir Phoenix web framework recorded as tech:phoenix."
spec:
  data_model: "relational_on_wide_column"
  query_languages: ["SQL", "JDBC"]
  acid_support: true
  deployment_modes: ["self_hosted", "distributed"]
---

# Apache Phoenix

## Overview
Apache Phoenix is a SQL query layer over Apache HBase. It compiles SQL into HBase scans and orchestrates execution to produce JDBC result sets, letting applications query wide-column HBase tables with SQL, joins, aggregates, and secondary indexes instead of the raw HBase API. This record is distinct from the Elixir Phoenix web framework (`tech:phoenix`).

## When to use
- Existing HBase wide-column tables need SQL querying, joins, and secondary indexes without a separate serving store.
- Applications already invested in HBase need a JDBC/SQL interface over row-key-designed data at scale.

## When to avoid
- You have no HBase cluster, or you need a standalone database or a general federated SQL engine over many sources.

## Installation and setup
```bash
# Phoenix JDBC client jar + HBase config on classpath; connect sqlline to HBase/ZooKeeper.
sqlline.py localhost:2181
```

## Configuration and usage
```sql
CREATE TABLE orders (
  customer_id VARCHAR NOT NULL,
  order_id VARCHAR NOT NULL,
  amount DECIMAL,
  CONSTRAINT pk PRIMARY KEY (customer_id, order_id)
);

UPSERT INTO orders VALUES ('c-1', 'o-1', 42.50);
SELECT customer_id, SUM(amount) AS total
FROM orders
GROUP BY customer_id;
```

## Limitations and trade-offs
- Phoenix inherits HBase row-key and compaction constraints; SQL convenience does not remove wide-column schema design duties.
- Joins and secondary indexes are planned over HBase scans, so query shapes that ignore row keys can scan far more data than expected.

## Security and trust
- Protect the underlying HBase and ZooKeeper clusters, enforce authentication and TLS, and scope Phoenix/JDBC credentials to the tables each application owns.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin Phoenix and HBase versions as a tested pair from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Exact ACID transaction scope and supported HBase version combinations were not verified in this record. Apache Phoenix (this record) is distinct from the Elixir Phoenix web framework recorded as tech:phoenix.
