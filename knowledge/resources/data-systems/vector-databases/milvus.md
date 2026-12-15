---
schema_version: 2.0.0
id: tech:milvus
record_revision: 3
kind: database_engine
name: Milvus
aliases:
- milvus-db
- zilliz-open-source
summary: Cloud-native distributed vector database by Zilliz/LF AI & Data for scalable billion-scale ANN search, hybrid retrieval, and multi-tenancy, Apache-2.0 licensed.
primary_category: data-systems
subcategory: vector-databases
tags:
- open-source
- vector-search
- hybrid-search
- distributed-systems
- rag
maintainer:
  name: Zilliz / LF AI & Data Foundation
  type: foundation
  url: https://milvus.io
external_ids:
  purl: pkg:docker/milvusdb/milvus
  github_repo: milvus-io/milvus
  context7_id: /milvus-io/milvus
links:
  official_site: https://milvus.io
  documentation: https://milvus.io/docs
  repository: https://github.com/milvus-io/milvus
  changelog: https://github.com/milvus-io/milvus/releases
  security_advisories: https://github.com/milvus-io/milvus/security/advisories
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: Apache-2.0 open-source engine; Zilliz Cloud managed Milvus is billed separately.
  status: verified
  evidence_ids:
  - ev-001
platforms:
- linux
- cloud
languages:
- Go
- C++
- Python
software_status:
  state: active
  replaced_by: null
  note: Milvus v3.0.7 verified on 2026-12-11 from GitHub releases/latest; Apache-2.0 confirmed via GitHub license endpoint; Docker tag milvusdb/milvus:v3.0.7 verified on Docker Hub.
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 3.0.7
  lts: null
  tracked_majors:
  - major: '3'
    status: current
    released_at: null
    eol_at: null
    snapshot_path: null
    migration_url: null
fit:
  use_when:
  - statement: You need distributed, billion-scale vector search with hybrid (dense+sparse) retrieval, partitions/multi-tenancy, and managed-cluster path via Zilliz Cloud.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: Your vector data is small or already lives in Postgres and pgvector/Qdrant covers recall/latency needs with less cluster machinery.
    evidence_ids:
    - ev-002
  - statement: You need a single-binary embedded vector store for local/edge use.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Horizontal scalability and rich indexing (HNSW/IVF/DiskANN/SPARSE) under Apache-2.0, traded against cluster component complexity (etcd/MinIO-or-S3/message queue) when self-hosting distributed mode.
    evidence_ids:
    - ev-001
    - ev-002
relationships:
- target_id: tech:qdrant
  relation: alternative_to
  source_version_range: '>=3.0'
  target_version_range: '>=1.0'
  conditions: 'Vector-database alternative: Qdrant favors simpler single-cluster operations; Milvus favors large-scale distributed deployments.'
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:pgvector
  relation: alternative_to
  source_version_range: '>=3.0'
  target_version_range: '>=0.8'
  conditions: Postgres-resident vector alternative when data already lives in PostgreSQL and operational simplicity wins.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:postgresql
  relation: alternative_to
  source_version_range: '>=3.0'
  target_version_range: '>=19.0'
  conditions: Relational system of record when vectors are a minor feature rather than the primary query workload.
  status: verified
  evidence_ids:
  - ev-002
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: 4.4
  permissions_required:
  - network_listener
  - filesystem_read_write
  - object_storage_access
  trust_notes: 'Milvus standalone exposes gRPC/REST without auth by default in dev images: enable authentication/RBAC and TLS before any shared deployment, and scope S3/MinIO credentials to the Milvus buckets only.'
evidence:
- id: ev-001
  claim: Milvus v3.0.7 is the latest GitHub release of milvus-io/milvus (2026-11-30) and the repository is Apache-2.0 licensed.
  source_url: https://github.com/milvus-io/milvus/releases
  source_tier: tier1_official_primary
  version_scope: 3.0.7
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Milvus docs describe collections/partitions, index types (FLAT/HNSW/IVF/DiskANN/SPARSE), hybrid search, standalone vs distributed deployment, and backup/restore.
  source_url: https://milvus.io/docs
  source_tier: tier1_official_primary
  version_scope: 3.x
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Official milvus-io/milvus LICENSE file at master presents the Apache-2.0 terms governing the project codebase."
  source_url: "https://github.com/milvus-io/milvus/blob/master/LICENSE"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
unknowns:
- Zilliz Cloud feature/version parity with self-hosted 3.0.7 should be confirmed for managed deployments.
spec:
  data_model: vector_documents
  query_languages:
  - REST/gRPC APIs
  - PyMilvus Python SDK (expression language)
  acid_support: false
  deployment_modes:
  - self_hosted
  - managed
  - distributed
  - embedded
  indexing_engines:
  - FLAT
  - HNSW
  - IVF
  - DiskANN
  - SPARSE (BM25)
  replication_modes:
  - distributed query/data/coordination nodes with etcd metadata and object-storage segments
  wire_protocol: gRPC (19530) and REST (8080) in standalone image
  extension_ecosystem: PyMilvus, Zilliz Cloud, Milvus Backup, model integrations (embedders/rerankers)
  backup_pitr: true
---

# Milvus

## Overview
Milvus is an Apache-2.0 distributed vector database (Zilliz, LF AI & Data Foundation) built for billion-scale approximate-nearest-neighbor search. Collections hold embedding columns plus scalars for filtered/hybrid queries; indexes span FLAT, HNSW, IVF, DiskANN, and sparse BM25. Standalone mode (single Docker container with embedded etcd/MinIO) suits development, while distributed mode scales query/data nodes independently — the same technology behind Zilliz Cloud.

## When to use
- Large-scale semantic/hybrid search where corpus size outgrows single-node stores.
- Multi-tenant RAG with partitions, database-level isolation, and scalar filtering.
- Teams wanting an Apache-2.0 path from self-hosted standalone to Zilliz managed cloud.

## When to avoid
- Small corpora or Postgres-centric stacks where pgvector is operationally simpler.
- Embedded/local-first apps needing an in-process vector library (choose a lighter engine).

## Installation and setup
```bash
# Standalone (dev/local) with the official pinned image:
docker run -d --name milvus-standalone \
  -p 19530:19530 -p 9091:9091 \
  -v "$PWD/volumes/milvus:/var/lib/milvus" \
  -e ETCD_USE_EMBED=true -e COMMON_STORAGETYPE=local \
  milvusdb/milvus:v3.0.7 milvus run standalone
```

## Configuration and usage
Create a collection and run hybrid search with pymilvus:

```python
from pymilvus import MilvusClient

client = MilvusClient(uri="http://localhost:19530")
client.create_collection(
    collection_name="resources",
    dimension=384,
    metric_type="COSINE",
    auto_id=True,
)
client.insert("resources", data=[{"vector": emb, "kind": "database_engine"} for emb in embeddings])
hits = client.search("resources", data=[query_emb], filter='kind == "database_engine"', limit=10)
```

Tune `index_params` (HNSW `M`/`efConstruction`, IVF `nlist`/`nprobe`) against recall/latency targets on representative data.

## Limitations and trade-offs
- Distributed self-hosting pulls in etcd, object storage, and a message queue — use standalone or Zilliz Cloud unless you need the scale.
- No relational joins/transactions; keep the system of record elsewhere and treat Milvus as an index.
- Index parameter tuning (HNSW/IVF) materially affects recall — benchmark, don't guess defaults.

## Security and trust
- Standalone dev images run without authentication: enable Milvus RBAC/auth and TLS before shared deployments.
- Scope object-storage credentials to Milvus buckets; snapshot/backup (Milvus Backup) regularly and test restores.

## Version notes
- `3.0.7` (`v3.0.7`) is the latest verified stable release (2026-11-30, observed 2026-12-11; Docker tag verified).
- Milvus minor releases track Zilliz Cloud rollouts; check managed-service parity before upgrades.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `v3.0.7` and `Apache-2.0` license | GitHub milvus-io/milvus releases + license | 2026-12-11 |
| `ev-002` | Collections, indexes, hybrid search, deployments | milvus.io/docs | 2026-12-11 |

**Unknowns:** Zilliz Cloud parity with self-hosted 3.0.7 should be confirmed for managed use.
