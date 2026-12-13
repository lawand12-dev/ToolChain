---
schema_version: "2.0.0"
id: tech:pgvectorscale
record_revision: 1
kind: library
name: "pgvectorscale (Timescale)"
aliases: ["pgvectorscale"]
summary: "PostgreSQL extension adding scalable DiskANN vector indexing and streaming disk-based nearest-neighbor search beyond in-memory HNSW limits."
primary_category: data-systems
subcategory: vector-databases
tags: ["vector-search", "postgresql", "sql", "open-source", "performance", "embeddings", "rag"]
maintainer:
  name: "Timescale"
  type: company
  url: "https://www.timescale.com"
external_ids:
  github_repo: timescale/pgvectorscale
links:
  official_site: "https://www.timescale.com/"
  documentation: "https://docs.timescale.com/"
  repository: "https://github.com/timescale/pgvectorscale"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "pgvectorscale is Apache-2.0 open source; Timescale Cloud hosting embedding it is billed separately."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "cloud"]
languages: ["Rust", "SQL"]
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: partially_verified
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "0.9.1"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2023-09-21"
fit:
  use_when:
    - {statement: "PostgreSQL deployments whose vector indexes outgrow RAM and need disk-based DiskANN search with SQL filtering and joins.", evidence_ids: ["ev-002"]}
    - {statement: "RAG and recommendation workloads already on PostgreSQL or TimescaleDB that want scalable vector search without a separate vector service.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a standalone distributed vector database, or small in-memory indexes where pgvector HNSW is simpler and sufficient.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "DiskANN scaling extends PostgreSQL vector search to larger corpora, at the cost of extension installation and index-tuning complexity.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:pgvector, relation: alternative_to, status: conditional, conditions: "Both add vector search inside PostgreSQL; pgvectorscale uses scalable DiskANN streaming indexes while pgvector provides HNSW and IVFFlat built-in types.", evidence_ids: ["ev-002"]}
  - {target_id: tech:postgresql, relation: requires, status: conditional, conditions: "pgvectorscale runs as a PostgreSQL extension, so a supported PostgreSQL or TimescaleDB instance is required.", evidence_ids: ["ev-002"]}
  - {target_id: tech:timescaledb, relation: works_with, status: conditional, conditions: "TimescaleDB deployments can enable pgvectorscale for vector search alongside time-series hypertables and SQL analytics.", evidence_ids: ["ev-002"]}
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["persistent_storage", "database_credentials"]
  trust_notes: "pgvectorscale runs inside PostgreSQL; apply host database roles, TLS, and extension allowlist controls for the instance."
lock_in:
  level: low
  notes: "Apache-2.0 PostgreSQL extension using standard vector columns; switching to pgvector indexes requires rebuilding indexes."
evidence:
  - {id: ev-001, claim: "pgvectorscale GitHub repository publishes pgvectorscale under the Apache License 2.0.", source_url: https://github.com/timescale/pgvectorscale, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Timescale documentation covers vector search with pgvectorscale, DiskANN indexes, and PostgreSQL integration.", source_url: https://docs.timescale.com/, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms timescale/pgvectorscale latest stable version 0.9.1 (accessed 2026-12-12).","source_url":"https://github.com/timescale/pgvectorscale/releases/tag/0.9.1","source_tier":"tier2_registry_advisory","version_scope":"0.9.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:pgvectorscale: versions.tracked_majors (source: https://github.com/timescale/pgvectorscale/releases).'
    source_url: https://github.com/timescale/pgvectorscale/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Supported PostgreSQL versions, Timescale Cloud availability, and benchmark claims for pgvectorscale were not verified in this record."
spec:
  package_ecosystem: "PostgreSQL extension"
  package_name: "pgvectorscale"
  install_command: "CREATE EXTENSION pgvectorscale;"
  module_formats: ["postgresql extension"]
---

# pgvectorscale (Timescale)

## Overview
pgvectorscale is a PostgreSQL extension from Timescale implementing scalable vector search with DiskANN. It streams graph traversal from disk so indexes larger than RAM remain queryable, while vectors stay in PostgreSQL tables joinable with relational filters.

## When to use
- PostgreSQL deployments whose vector indexes outgrow RAM and need disk-based DiskANN search with SQL filtering and joins.
- RAG and recommendation workloads already on PostgreSQL or TimescaleDB that want scalable vector search without a separate vector service.

## When to avoid
- You need a standalone distributed vector database, or small in-memory indexes where pgvector HNSW is simpler and sufficient.

## Installation and setup
```bash
psql "$DATABASE_URL" -c "CREATE EXTENSION IF NOT EXISTS pgvectorscale;"
```

## Configuration and usage
```sql
CREATE TABLE documents (id BIGINT PRIMARY KEY, embedding vector(1536), text TEXT);
CREATE INDEX documents_embedding_idx ON documents USING vscale (embedding vector_cosine_ops);
SELECT id FROM documents ORDER BY embedding <=> '[0.1,0.2]' LIMIT 10;
```

## Limitations and trade-offs
- DiskANN scaling extends PostgreSQL vector search to larger corpora, at the cost of extension installation and index-tuning complexity.
- DiskANN recall and latency depend on graph parameters and cache sizing; benchmark filtered queries at production scale before committing.

## Security and trust
- pgvectorscale runs inside PostgreSQL; apply host database roles, TLS, and extension allowlist controls for the instance.
- Run database files as trusted local data; apply the same input validation as any in-process library code.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Supported PostgreSQL versions, Timescale Cloud availability, and benchmark claims for pgvectorscale were not verified in this record.
