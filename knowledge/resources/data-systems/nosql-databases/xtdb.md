---
schema_version: "2.0.0"
id: tech:xtdb
record_revision: 2
kind: database_engine
name: "XTDB"
aliases: []
summary: "Immutable bitemporal SQL database providing point-in-time queries, PostgreSQL-wire compatibility, and XTQL declarative queries over application data."
primary_category: data-systems
subcategory: nosql-databases
tags: ["nosql", "sql", "acid", "open-source", "self-hosted", "distributed-systems"]
maintainer:
  name: "JUXT"
  type: company
  url: "https://juxt.pro"
external_ids:
  github_repo: xtdb/xtdb
links:
  official_site: "https://xtdb.com/"
  documentation: "https://xtdb.com/docs"
  repository: "https://github.com/xtdb/xtdb"
license:
  spdx: "MPL-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "XTDB is MPL-2.0 open source; hosted XTDB offerings and support are billed separately by their providers."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["SQL", "Kotlin", "Java"]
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
  latest_stable: "2.2.1"
  lts: null
  tracked_majors:
    - major: '1'
      status: unknown
      released_at: "2021-06-30"
    - major: '2'
      status: current
      released_at: "2025-06-12"
fit:
  use_when:
    - {statement: "Applications needing bitemporal reporting and audit history with SQL or PostgreSQL-wire drivers and immutable inserts of documents.", evidence_ids: ["ev-002"]}
    - {statement: "Regulated domains where valid-time and transaction-time queries must reconstruct past states without event-sourcing plumbing.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need mutable row updates with conventional ORM CRUD, or a mature ecosystem matching PostgreSQL extension breadth.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Bitemporal immutability simplifies compliance queries, at the cost of insert-only modelling and a younger SQL dialect surface.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:datomic, relation: alternative_to, status: conditional, conditions: "Both are immutable bitemporal databases queried declaratively; XTDB adds SQL and XTQL over documents while Datomic queries facts with Datalog.", evidence_ids: ["ev-002"]}
  - {target_id: tech:postgresql, relation: alternative_to, status: conditional, conditions: "Both speak SQL over the PostgreSQL wire; XTDB is bitemporal and insert-only while PostgreSQL supports mutable tables and extensions.", evidence_ids: ["ev-002"]}
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "XTDB's official installation runs the XTDB container with Docker and connects over the PostgreSQL wire."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "XTDB nodes hold application credentials; restrict node network access, scope client credentials, and protect object-storage backends."
lock_in:
  level: medium
  notes: "MPL-2.0 engine with SQL and PostgreSQL wire, but bitemporal modelling and XTQL queries shape migration away from mutable designs."
evidence:
  - {id: ev-001, claim: "XTDB GitHub repository publishes XTDB under the Mozilla Public License 2.0.", source_url: https://github.com/xtdb/xtdb, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official XTDB documentation covers bitemporal tables, SQL, XTQL, PostgreSQL wire compatibility, and clustering.", source_url: https://xtdb.com/docs, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official xtdb/xtdb release v2.2.1 confirms latest stable version 2.2.1.", source_url: "https://github.com/xtdb/xtdb/releases/tag/v2.2.1", source_tier: "tier1_official_primary", version_scope: "2.2.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official xtdb/xtdb releases page publishes the 2.x release history used for tracked majors."
    source_url: "https://github.com/xtdb/xtdb/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official XTDB site describes running XTDB using Docker (docker run ghcr.io/xtdb/xtdb) and connecting via a PostgreSQL wire-compatible connection."
    source_url: "https://xtdb.com/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "XTDB managed-service pricing, cloud-region availability, and SQL feature parity with PostgreSQL were not verified in this record."
spec:
  data_model: "bitemporal_relational_document"
  query_languages: ["SQL", "XTQL"]
  acid_support: true
  deployment_modes: ["self_hosted", "distributed"]
---

# XTDB

## Overview
XTDB is an immutable, bitemporal database. Applications insert facts and documents without updates, and queries can ask what was valid at a business time and known at a transaction time, over SQL, XTQL, and the PostgreSQL wire protocol.

## When to use
- Applications needing bitemporal reporting and audit history with SQL or PostgreSQL-wire drivers and immutable inserts of documents.
- Regulated domains where valid-time and transaction-time queries must reconstruct past states without event-sourcing plumbing.

## When to avoid
- You need mutable row updates with conventional ORM CRUD, or a mature ecosystem matching PostgreSQL extension breadth.

## Installation and setup
```bash
docker run -d --name xtdb -p 3000:3000 xtdb/xtdb:latest
```

## Configuration and usage
```sql
-- XTDB SQL: insert an immutable document, then read current state.
INSERT INTO docs (id, name) VALUES (1, 'Ada');
SELECT id, name FROM docs;
```

## Limitations and trade-offs
- Bitemporal immutability simplifies compliance queries, at the cost of insert-only modelling and a younger SQL dialect surface.
- Insert-only modelling and bitemporal semantics require redesigning update-heavy CRUD flows and testing temporal query performance.

## Security and trust
- XTDB nodes hold application credentials; restrict node network access, scope client credentials, and protect object-storage backends.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. XTDB managed-service pricing, cloud-region availability, and SQL feature parity with PostgreSQL were not verified in this record.
