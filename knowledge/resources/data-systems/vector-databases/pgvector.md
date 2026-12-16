---
schema_version: 2.0.0
id: tech:pgvector
record_revision: 5
kind: database_engine
name: pgvector
aliases:
  - pg-vector
  - postgres-vector
summary: Open-source PostgreSQL extension adding vector data types and HNSW/IVFFlat approximate nearest-neighbor indexes inside ACID SQL transactions.
primary_category: data-systems
subcategory: vector-databases
tags:
  - open-source
  - self-hosted
  - postgresql
  - sql
  - acid
  - vector-search
  - rag
maintainer:
  name: Andrew Kane & pgvector contributors
  type: community
  url: https://github.com/pgvector/pgvector
external_ids:
  github_repo: pgvector/pgvector
  context7_id: /pgvector/pgvector
links:
  official_site: null
  documentation: https://github.com/pgvector/pgvector/blob/master/README.md
  repository: https://github.com/pgvector/pgvector
  changelog: https://github.com/pgvector/pgvector/releases
  security_advisories: https://github.com/pgvector/pgvector/security/advisories
license:
  spdx: PostgreSQL
  status: verified
  evidence_ids:
    - ev-002
pricing:
  model: open_source_free
  summary: Free, permissive PostgreSQL-licensed extension available across self-hosted and managed PostgreSQL providers.
  status: verified
  evidence_ids:
    - ev-002
platforms:
  - linux
  - macos
  - windows
  - cloud
languages:
  - C
  - SQL
software_status:
  state: active
  replaced_by: null
  note: Actively maintained with support for PostgreSQL 15 through 19 (dropped PostgreSQL 13 and 14 in late 2026).
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: 0.8.7
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: null
fit:
  use_when:
    - statement: You already run PostgreSQL and want transactional vector search joined directly with relational metadata, Row-Level Security (RLS), and full-text search without operating a second database.
      evidence_ids:
        - ev-001
  avoid_when:
    - statement: You need horizontally sharded multi-hundred-million vector clusters with dedicated payload quantization where a specialized vector engine like Qdrant fits better.
      evidence_ids:
        - ev-001
  tradeoffs:
    - statement: Eliminates dual-write drift and honors PostgreSQL ACID/RLS policies, while HNSW index builds consume significant PostgreSQL maintenance_work_mem and RAM.
      evidence_ids:
        - ev-001
relationships:
  - target_id: tech:postgresql
    relation: requires
    source_version_range: '>=0.8.0'
    target_version_range: '>=15'
    conditions: Runs as a native PostgreSQL C extension; latest mainline dropped PostgreSQL 13 and 14.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:qdrant
    relation: alternative_to
    source_version_range: null
    target_version_range: null
    conditions: Compare pgvector's single-database SQL + ACID simplicity against Qdrant's dedicated distributed Rust vector engine.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:supabase
    relation: works_with
    source_version_range: '>=0.7'
    target_version_range: null
    conditions: Pre-installed extension on managed Supabase PostgreSQL instances.
    status: verified
    evidence_ids:
      - ev-001
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: 4.4
  permissions_required:
    - postgres_extension_install
  trust_notes: Inherits PostgreSQL roles and Row-Level Security (RLS); keep upgraded to >=0.8.2 to include the February 2026 buffer-overflow fix.
lock_in:
  level: low
evidence:
  - id: ev-001
    claim: Official pgvector repository confirms v0.8.7 release, HNSW/IVFFlat indexes, iterative index scans, halfvec/sparsevec types, and PostgreSQL 19 support.
    source_url: https://github.com/pgvector/pgvector
    source_tier: tier1_official_primary
    version_scope: 0.8.x
    observed_at: '2026-12-02'
  - id: ev-002
    claim: pgvector is distributed under the permissive PostgreSQL License.
    source_url: https://github.com/pgvector/pgvector/blob/master/LICENSE
    source_tier: tier1_official_primary
    version_scope: all
    observed_at: '2026-12-02'
  - id: ev-003
    claim: Official changelog or releases page for pgvector lists versioned releases and changes.
    source_url: https://github.com/pgvector/pgvector/releases
    source_tier: tier1_official_primary
    version_scope: 0.8.x
    observed_at: '2026-12-11'
  - id: ev-004
    claim: Official security page for pgvector provides the project vulnerability reporting and advisory channel.
    source_url: https://github.com/pgvector/pgvector/security/advisories
    source_tier: tier2_registry_advisory
    version_scope: 0.8.x
    observed_at: '2026-12-11'
unknowns:
  - Recall-vs-latency crossover against dedicated vector databases depends on filter selectivity, vector dimensionality, and iterative scan tuning (`hnsw.iterative_scan`).
spec:
  data_model: relational_plus_vector_extension
  query_languages:
    - SQL
  acid_support: true
  deployment_modes:
    - self_hosted
    - managed
  indexing_engines:
    - HNSW
    - IVFFlat
  replication_modes:
    - PostgreSQL streaming & logical replication
  wire_protocol: PostgreSQL wire protocol
  extension_ecosystem: PostgreSQL (`vector`, `halfvec`, `bit`, `sparsevec`)
  backup_pitr: true
---

# pgvector

## overview
pgvector is an open-source C extension for PostgreSQL that adds vector, half-precision (`halfvec`), binary (`bit`), and sparse (`sparsevec`) column types with exact and approximate nearest-neighbor indexing (`HNSW`, `IVFFlat`).

## when-to-use
Use pgvector when your application already stores operational data in PostgreSQL and needs ACID-consistent embeddings, hybrid SQL + `tsvector` + vector queries, and Row-Level Security multi-tenant isolation without syncing a separate vector database.

## when-to-avoid
Avoid pgvector for massive distributed vector workloads where memory-bound single-node HNSW indexes or heavy concurrent write throughput require a dedicated sharded vector engine such as Qdrant.

## installation-and-setup
Install the extension package for your PostgreSQL major version (or use the official Docker image `pgvector/pgvector:pg19`) and enable it per database with `CREATE EXTENSION vector;`.

## configuration-and-usage
Store embeddings in `vector(1536)` or `halfvec(1536)` columns, create an HNSW index (`USING hnsw (embedding vector_cosine_ops)`), and enable `hnsw.iterative_scan = relaxed_order` when filtering tightly on tenant metadata.

## limitations-and-trade-offs
Keeps architecture simple and transactionally consistent, but large HNSW indexes require tuning `maintenance_work_mem` during index creation and sufficient shared buffers to avoid disk thrashing.

## security-and-trust
Because pgvector runs inside PostgreSQL, standard database roles, TLS, backups, and RLS policies apply automatically. Ensure deployments run `>=0.8.2` (or `0.8.7` latest) to include the February 2026 buffer-overflow fix.

## version-notes
pgvector `0.8.7` (October 2026) adds PostgreSQL 19 support, iterative index scans for filtered queries, and drops legacy PostgreSQL 13 and 14 compatibility.

## sources-and-unknowns
Primary source: `https://github.com/pgvector/pgvector` and `https://github.com/pgvector/pgvector/releases`. Unknowns: workload-specific recall/latency ceiling without benchmarking your selectivity distribution.

| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-003` | Releases and changelog | GitHub releases | 2026-12-11 |
| `ev-004` | Security advisories | Security advisories | 2026-12-11 |
