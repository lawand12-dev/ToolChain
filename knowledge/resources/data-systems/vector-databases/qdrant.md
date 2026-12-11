---
schema_version: "2.0.0"
id: "tech:qdrant"
record_revision: 2
kind: "database_engine"
name: "Qdrant"
aliases: ["qdrant-engine"]
summary: "Open-source Rust vector database and similarity search engine for embedding retrieval, supporting HNSW indexing, payload filtering, quantization, and hybrid dense+sparse retrieval."
primary_category: "data-systems"
subcategory: "vector-databases"
tags: ["open-source", "rust", "vector-search", "embeddings", "rag", "self-hosted", "api-first"]
maintainer:
  name: "Qdrant Solutions GmbH"
  type: "company"
  url: "https://qdrant.tech"
external_ids:
  github_repo: "qdrant/qdrant"
  context7_id: "/qdrant/qdrant"
links:
  official_site: "https://qdrant.tech"
  documentation: "https://qdrant.tech/documentation/overview/"
  repository: "https://github.com/qdrant/qdrant"
  changelog: "https://github.com/qdrant/qdrant/releases"
  pricing: "https://qdrant.tech/pricing/"
  security_advisories: "https://github.com/qdrant/qdrant/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Apache-2.0 self-hosted engine free; optional Qdrant Cloud managed clusters with free tier."
  status: "verified"
  evidence_ids: ["ev-002", "ev-005"]
  tiers:
    - name: Free Tier
      price_usd_month: 0
      summary: Free forever single-node cluster with 0.5 vCPU, 1GB RAM and 4GB disk.
    - name: Qdrant Cloud
      price_usd_month: null
      summary: Dedicated clusters priced by resources used, billed hourly by compute, memory and storage.
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Rust", "Python", "TypeScript", "Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively maintained single-binary Rust vector database."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.20.2"
  lts: null
  tracked_majors:
    - major: "1"
      status: "current"
      released_at: "2026-11-16"
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You need high-throughput filtered vector search, scalar/binary quantization, or millions of embeddings beyond single-node pgvector limits."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You have fewer than ~500k vectors already sitting beside relational rows in PostgreSQL (evaluate pgvector first to avoid operating a second database)."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Adds a dedicated service to keep in sync with your primary operational database in exchange for low-latency HNSW filtering and quantization."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:postgresql"
    relation: "works_with"
    source_version_range: ">=1.10"
    target_version_range: ">=15"
    conditions: "Commonly paired with PostgreSQL as the primary source of truth for metadata and transactional state."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:pgvector"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Qdrant is a dedicated vector database alternative to storing vectors in PostgreSQL with pgvector."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Qdrant publishes a Docker image for local deployment of the vector database."
    status: "verified"
    evidence_ids:
      - "ev-001"
security:
  execution_model: "network_service"
  osv_ecosystem: "crates.io"
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Enable API key authentication and TLS when exposing HTTP/gRPC ports beyond localhost."
evidence:
  - id: "ev-001"
    claim: "GitHub release v1.20.2 published 2026-11-16 under Apache-2.0 license."
    source_url: "https://github.com/qdrant/qdrant/releases/tag/v1.20.2"
    source_tier: "tier1_official_primary"
    version_scope: "1.20.2"
    observed_at: "2026-12-01"
  - id: "ev-002"
    claim: "Official Qdrant overview documents open-source and cloud vector retrieval with payload filtering."
    source_url: "https://qdrant.tech/documentation/overview/"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-01"
  - id: "ev-003"
    claim: "Official changelog or releases page for Qdrant lists versioned releases and changes."
    source_url: "https://github.com/qdrant/qdrant/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official site for Qdrant describes the product, its features, and intended use."
    source_url: "https://qdrant.tech"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-11"
  - id: "ev-005"
    claim: "Official Qdrant Cloud pricing page lists a Free Tier free forever and paid dedicated clusters priced by resource usage billed hourly by compute, memory and storage."
    source_url: https://qdrant.tech/pricing/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: 2026-12-11
unknowns:
  - "Exact RAM/disk footprint depends heavily on embedding dimensionality and scalar/binary quantization settings."
spec:
  data_model: "vector_and_json_payload"
  query_languages: ["REST JSON", "gRPC"]
  acid_support: false
  deployment_modes: ["self_hosted", "managed", "distributed"]
  indexing_engines: ["HNSW", "Payload Inverted Index", "Sparse Vector Index"]
  replication_modes: ["raft_consensus_sharding"]
  wire_protocol: "http_and_grpc"
  extension_ecosystem: "official Python, TypeScript, Rust, and Go SDKs"
  backup_pitr: false
---

# Qdrant

## Overview
Qdrant is an Apache-2.0 vector similarity search engine written in Rust, combining HNSW approximate nearest-neighbor search with structured JSON payload filtering and memory-saving quantization.

## When to use
- Dedicated RAG, semantic search, or recommendation pipelines operating at millions of vectors with strict metadata filters.

## When to avoid
- Small embedding sets where PostgreSQL + pgvector or lexical SQLite FTS5 avoids running an extra distributed store.

## Installation and setup
```bash
docker run -p 6333:6333 -p 6334:6334 qdrant/qdrant:v1.20.2
```

## Configuration and usage
Connect via REST (`:6333`) or gRPC (`:6334`) using `@qdrant/js-client-rest` or `qdrant-client` in Python.

## Limitations and trade-offs
- Not a transactional source of truth; synchronize vector updates from your primary relational store.

## Security and trust
- Configure `QDRANT__SERVICE__API_KEY` and TLS before exposing Qdrant on non-loopback networks.

## Version notes
- `v1.20.2` released 2026-11-16.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `v1.20.2` & Apache-2.0 | GitHub release | 2026-12-01 |
| `ev-002` | Vector search & cloud/self-host overview | qdrant.tech/documentation | 2026-12-01 |
| `ev-003` | Releases and changelog | GitHub releases | 2026-12-11 |
| `ev-004` | Official site | Official site | 2026-12-11 |
| `ev-005` | Qdrant Free Tier and usage-based cloud cluster pricing | Qdrant Cloud pricing | 2026-12-11 |

**Unknowns:** Hardware sizing depends on embedding count, dimensions, and quantization mode.
