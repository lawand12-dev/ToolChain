---
schema_version: 2.0.0
id: tech:postgresql
record_revision: 8
kind: database_engine
name: PostgreSQL
aliases:
  - Postgres
  - PG
summary: Open-source ACID-compliant object-relational database with MVCC concurrency, extensible indexing, JSONB, and a mature extension ecosystem.
primary_category: data-systems
subcategory: relational-databases
tags:
  - open-source
  - sql
  - acid
  - self-hosted
  - extensible
  - jsonb
  - postgresql
maintainer:
  name: PostgreSQL Global Development Group
  type: community
  url: https://www.postgresql.org/community/
external_ids:
  github_repo: postgres/postgres
  wikidata_qid: Q192490
links:
  official_site: https://www.postgresql.org
  documentation: https://www.postgresql.org/docs/current/
  repository: https://github.com/postgres/postgres
  changelog: https://www.postgresql.org/docs/release/
  security_advisories: https://www.postgresql.org/support/security/
license:
  spdx: PostgreSQL
  status: verified
  evidence_ids:
    - ev-001
pricing:
  model: open_source_free
  summary: Permissive PostgreSQL License; free to self-host. Managed cloud hosting billed by third-party providers.
  status: verified
  evidence_ids:
    - ev-001
platforms:
  - linux
  - macos
  - windows
  - cloud
languages:
  - SQL
  - PL/pgSQL
  - C
software_status:
  state: active
  replaced_by: null
  note: Annual major release cadence; each major version receives 5 years of community support.
verification:
  status: verified
  last_verified_at: '2026-12-11'
  review_interval_days: 180
versions:
  scheme: major_minor
  latest_stable: 19.x
  lts: 19.x (supported until 2031-11-19)
  tracked_majors:
    - major: '19'
      status: current
      released_at: '2026-11-19'
      eol_at: '2031-11-19'
      snapshot_path: null
      migration_url: https://www.postgresql.org/docs/19/upgrading.html
    - major: '18'
      status: supported
      released_at: '2025-09-25'
      eol_at: '2030-11-14'
      snapshot_path: knowledge/versions/tech-postgresql/18.md
      migration_url: https://www.postgresql.org/docs/18/upgrading.html
    - major: '17'
      status: supported
      released_at: '2024-09-26'
      eol_at: '2029-11-08'
      snapshot_path: null
      migration_url: https://www.postgresql.org/docs/17/upgrading.html
fit:
  use_when:
    - statement: Workloads require strong ACID transactions, relational integrity, complex joins, or concurrent mixed read/write traffic.
      evidence_ids:
        - ev-002
    - statement: You want one primary operational store extensible to full-text search, geospatial (PostGIS), or vector similarity (pgvector).
      evidence_ids:
        - ev-002
  avoid_when:
    - statement: You need a zero-ops embedded single-file database inside a CLI, desktop app, or edge isolate.
      evidence_ids:
        - ev-002
    - statement: You need petabyte-scale columnar OLAP scans across billions of append-only rows without sharding overhead.
      evidence_ids:
        - ev-002
  tradeoffs:
    - statement: Process-per-connection architecture requires external connection pooling (PgBouncer) under serverless or high-concurrency fan-out.
      evidence_ids:
        - ev-002
relationships:
  - target_id: tech:drizzle-orm
    relation: works_with
    source_version_range: '>=13'
    target_version_range: '>=0.30'
    conditions: Via node-postgres, postgres.js, or serverless HTTP drivers.
    status: verified
    evidence_ids:
      - ev-003
  - target_id: tech:supabase
    relation: integrates_with
    source_version_range: '>=15'
    target_version_range: null
    conditions: Supabase runs managed or self-hosted PostgreSQL as its core database layer.
    status: verified
    evidence_ids:
      - ev-002
  - target_id: tech:prisma
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: Prisma ORM targets PostgreSQL databases through its PostgreSQL connector.
    status: verified
    evidence_ids:
      - ev-002
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: 6.1
  permissions_required:
    - network_socket
    - persistent_storage
  trust_notes: Configure scram-sha-256 auth, TLS, least-privilege roles, and row-level security where multi-tenant.
lock_in:
  level: low
  self_hostable: true
  self_host_complexity: docker_compose
  local_dev_parity: full
ecosystem_health:
  maintainer_bus_factor: foundation_or_org
  governance_model: community
  release_cadence: quarterly
capabilities:
  - slug: pgvector-similarity
    name: Vector similarity search via pgvector extension
    docs_url: https://www.postgresql.org/docs/current/intro-whatis.html
    can_replace:
      - tech:pinecone
      - tech:qdrant
    summary: Keep embeddings inside primary Postgres transactions for small-to-medium RAG workloads without running a separate vector store.
    evidence_id: ev-002
  - slug: full-text-search
    name: Built-in tsvector/GIN full-text search
    docs_url: https://www.postgresql.org/docs/current/textsearch.html
    summary: Native tokenized full-text search and ranking inside SQL queries.
    evidence_id: ev-002
  - slug: skip-locked-queues
    name: Transactional job queues with FOR UPDATE SKIP LOCKED
    docs_url: https://www.postgresql.org/docs/current/sql-select.html
    can_replace:
      - tech:bullmq
    summary: Run durable background job queues directly on Postgres for moderate throughput without adding Redis.
    evidence_id: ev-002
evidence:
  - id: ev-001
    claim: PostgreSQL is released under the permissive PostgreSQL License.
    source_url: https://www.postgresql.org/about/licence/
    source_tier: tier1_official_primary
    version_scope: all
    observed_at: '2026-12-01'
  - id: ev-002
    claim: Official documentation confirms MVCC, ACID compliance, JSONB, and extension architecture.
    source_url: https://www.postgresql.org/docs/current/intro-whatis.html
    source_tier: tier1_official_primary
    version_scope: 19.x
    observed_at: '2026-12-01'
  - id: ev-003
    claim: Drizzle ORM officially documents PostgreSQL dialect and drivers.
    source_url: https://orm.drizzle.team/docs/get-started-postgresql
    source_tier: tier1_official_primary
    version_scope: '>=13'
    observed_at: '2026-12-01'
  - id: ev-004
    claim: Official PostgreSQL tutorial introduces SQL queries, tables, and database access in PostgreSQL.
    source_url: https://www.postgresql.org/docs/current/tutorial.html
    source_tier: tier1_official_primary
    version_scope: current
    observed_at: '2026-12-11'
unknowns:
  - Managed cloud provider GA rollout timelines for PostgreSQL 19.x vary by vendor and are not tracked in this record.
spec:
  data_model: relational
  query_languages:
    - SQL
    - PL/pgSQL
  acid_support: true
  deployment_modes:
    - self_hosted
    - managed
  indexing_engines:
    - B-tree
    - GIN
    - GiST
    - BRIN
    - Hash
    - SP-GiST
  replication_modes:
    - streaming_physical
    - logical
  wire_protocol: postgresql_v3
  extension_ecosystem: mature (PostGIS, pgvector, pg_trgm, TimescaleDB)
  backup_pitr: true
---

# PostgreSQL

## Overview
PostgreSQL is an open-source object-relational database management system built around Multi-Version Concurrency Control (MVCC), strict SQL standards compliance, and an extensible type and index architecture.

## When to use
- Transactional backend systems requiring foreign keys, unique constraints, serializable isolation, and crash-safe WAL durability.
- Teams consolidating relational data, semi-structured JSONB payloads, and moderate full-text or pgvector search into one operational footprint.

## When to avoid
- Local-first desktop or CLI tools where running a database daemon is unnecessary overhead.
- Petabyte-scale analytical telemetry better served by columnar OLAP engines.

## Installation and setup
```bash
docker run --name pg17 -e POSTGRES_PASSWORD=devpass -p 5432:5432 -d postgres:17-alpine
```

## Configuration and usage
```sql
CREATE EXTENSION IF NOT EXISTS pg_trgm;
CREATE TABLE projects (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb
);
```

## Limitations and trade-offs
- Native backend processes consume per-connection memory; serverless fleets require connection pooling.
- Major version upgrades require `pg_upgrade` or logical replication rather than in-place binary swaps.

## Security and trust
- Enforce `scram-sha-256` authentication, TLS (`sslmode=verify-full`), and least-privilege roles.
- Track advisories via `https://www.postgresql.org/support/security/`.

## Version notes
- Each major version receives 5 years of community support (`19.x` through November 2031, `18.x` through November 2030, `17.x` through November 2029).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PostgreSQL License | Official license page | 2026-12-01 |
| `ev-002` | MVCC, ACID, JSONB, extensions | Official docs | 2026-12-01 |
| `ev-003` | Drizzle ORM compatibility | Drizzle PostgreSQL docs | 2026-12-01 |
| `ev-004` | SQL tutorial for beginners | PostgreSQL tutorial | 2026-12-11 |

**Unknowns:** Managed cloud provider GA rollout timelines for PostgreSQL 19.x vary by vendor and are not tracked in this record.
