---
schema_version: 2.0.0
id: tech:chroma
record_revision: 4
kind: database_engine
name: Chroma
aliases:
- ChromaDB
summary: Open-source embedding database for storing embeddings, documents, and metadata with similarity search, built for AI application data layers.
primary_category: data-systems
subcategory: vector-databases
tags:
- open-source
- vector-search
- embeddings
- rag
- self-hosted
- python
maintainer:
  name: Chroma
  type: company
  url: https://www.trychroma.com
external_ids:
  pypi_package: chromadb
  purl: pkg:pypi/chromadb
  github_repo: chroma-core/chroma
  context7_id: /chroma-core/chroma
links:
  official_site: https://www.trychroma.com
  documentation: https://docs.trychroma.com
  repository: https://github.com/chroma-core/chroma
  changelog: https://github.com/chroma-core/chroma/releases
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: freemium
  summary: Apache-2.0 open-source Chroma is free self-hosted; Chroma Cloud is the paid managed offering.
  status: verified
  evidence_ids:
  - ev-001
  tiers:
    - name: Usage
      price_usd_month: null
      summary: 'Usage-based: $2.50 per logical GiB written (add/update/upsert); reads billed per query unit/TiB scanned ($0.0075); $5 credits for new users.'
platforms:
- linux
- macos
- windows
- cloud
languages:
- Python
- TypeScript
- Go
- Rust
software_status:
  state: active
  replaced_by: null
  note: Actively maintained by Chroma; 1.5.9 verified on 2026-12-11.
verification:
  status: verified
  last_verified_at: '2026-12-11'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 1.5.9
  lts: null
  tracked_majors:
  - major: '1'
    status: current
    released_at: '2026-05-05'
    eol_at: null
    snapshot_path: null
    migration_url: null
fit:
  use_when:
  - statement: You prototype RAG/AI features and want an embed-first store for vectors plus documents and metadata in a few lines.
    evidence_ids:
    - ev-002
  - statement: You need a lightweight self-hosted vector store with simple client APIs and persistent local mode.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You need distributed, high-QPS production vector search with mature scaling/HA; evaluate Qdrant, Milvus, or Weaviate.
    evidence_ids:
    - ev-002
  - statement: Your vectors naturally live beside relational rows in PostgreSQL; pgvector avoids a second system.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Developer-friendly embeddings workflow in exchange for fewer distributed-systems guarantees than dedicated scaled engines.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:python
  relation: works_with
  source_version_range: '>=1.5.9'
  target_version_range: null
  conditions: Chroma's primary client is the Python chromadb package installed from PyPI.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:qdrant
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Qdrant is the dedicated-engine alternative when distributed filtered vector search at scale is required.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:pgvector
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: pgvector is the alternative when embeddings should live inside PostgreSQL with relational data.
  status: verified
  evidence_ids:
  - ev-002
security:
  execution_model: local_code
  osv_ecosystem: PyPI
  openssf_scorecard: 5.3
  permissions_required:
  - outbound_network
  - workspace_read_write
  trust_notes: Chroma stores your documents/embeddings and downloads default embedding models in embedded mode; pin model assets, keep corpora access-controlled, and do not expose an unauthenticated server publicly.
  advisories:
  - id: GHSA-2wm9-hf6c-p5cr
    severity: high
    cvss_vector: "CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:H"
    cvss_score: 8.8
    fixed_in: null
    url: https://osv.dev/vulnerability/GHSA-2wm9-hf6c-p5cr
  - id: GHSA-f4j7-r4q5-qw2c
    severity: critical
    cvss_vector: "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:C/C:H/I:H/A:H"
    cvss_score: 10
    fixed_in: null
    url: https://osv.dev/vulnerability/GHSA-f4j7-r4q5-qw2c
  - id: GHSA-xph7-9rjv-w5fr
    severity: high
    cvss_vector: "CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:H"
    cvss_score: 8.8
    fixed_in: null
    url: https://osv.dev/vulnerability/GHSA-xph7-9rjv-w5fr
  - id: PYSEC-2026-311
    severity: null
    cvss_vector: "CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:H/VI:H/VA:H/SC:H/SI:H/SA:H/E:P"
    cvss_score: null
    fixed_in: null
    url: https://osv.dev/vulnerability/PYSEC-2026-311
  advisories_checked_at: "2026-12-11"
evidence:
- id: ev-001
  claim: Chroma 1.5.9 is published on GitHub by chroma-core under the Apache-2.0 License.
  source_url: https://github.com/chroma-core/chroma/releases/tag/1.5.9
  source_tier: tier1_official_primary
  version_scope: 1.5.9
  observed_at: '2026-12-11'
- id: ev-002
  claim: Chroma documentation describes an open-source embedding database for storing, indexing, and searching embeddings and metadata.
  source_url: https://docs.trychroma.com
  source_tier: tier1_official_primary
  version_scope: 1.x
  observed_at: '2026-12-11'
- id: ev-003
  claim: The LICENSE file in the chroma-core/chroma repository is the Apache License 2.0 text.
  source_url: https://github.com/chroma-core/chroma/blob/main/LICENSE
  source_tier: tier1_official_primary
  version_scope: 1.5.9
  observed_at: '2026-12-11'
unknowns:
- Exact Docker image coordinates for running the pinned Chroma 1.5.9 server should be confirmed in release tooling before automating deployment.
spec:
  data_model: vector_documents
  query_languages:
  - REST JSON
  - Python/TypeScript client APIs
  acid_support: false
  deployment_modes:
  - self_hosted
  - managed
  - embedded
  indexing_engines:
  - HNSW
  - exact search
  - metadata filtering
  replication_modes:
  - single-node server or embedded persistent client; cloud replication is service-specific
  wire_protocol: http_and_rest (client/server mode)
  extension_ecosystem: official Python, TypeScript and other SDKs, embedding functions ecosystem
  backup_pitr: false
---


# Chroma

## Overview
Chroma is an Apache-2.0 embedding database for AI applications. It stores embeddings with their source documents and metadata, indexes them for similarity search (HNSW with filtering), and offers embedded persistent mode for development plus a client/server mode and Chroma Cloud. The Python `chromadb` package is the canonical client.

## When to use
- RAG and semantic-search prototypes that need vectors, documents, and metadata in one simple store.
- Local-first development with persistent embedded mode before committing to a distributed engine.
- Small-to-moderate corpora where developer ergonomics matter more than cluster scale-out.

## When to avoid
- Large, latency-critical, multi-tenant vector services needing replication, sharding, and rich filtering guarantees.
- Workloads already centered on PostgreSQL rows where pgvector keeps one system to operate.

## Installation and setup
Install the pinned Python client:

```bash
pip install chromadb==1.5.9
```

## Configuration and usage
Use a persistent client, create a collection, add documents, and query by meaning:

```python
import chromadb

client = chromadb.PersistentClient(path="./chroma-db")
collection = client.get_or_create_collection(name="docs")

collection.add(
    ids=["1", "2"],
    documents=[
        "Vector databases index embeddings for similarity search.",
        "PostgreSQL stores relational data with transactions.",
    ],
    metadatas=[{"source": "handbook"}, {"source": "handbook"}],
)

results = collection.query(
    query_texts=["how do I search by meaning?"],
    n_results=2,
    where={"source": "handbook"},
)
print(results["documents"])
```
For a shared service, run Chroma as a server and connect with `HttpClient` using the same collection API:
```python
import chromadb

client = chromadb.HttpClient(host="chroma.internal", port=8000)
collection = client.get_or_create_collection(name="docs")
print(collection.count())
```

## Limitations and trade-offs
- Embedded mode downloads a default embedding model on first use; pin model assets for reproducible, offline installs.
- Horizontal scale, replication, and multi-tenancy are more limited than Qdrant/Milvus-class engines; load-test before production commitment.
- Metadata filters are powerful but not a substitute for designing tenant isolation into ids/metadata from day one.

## Security and trust
- Treat a Chroma server as a data store: keep it on trusted networks or behind authenticated gateways; embedded mode inherits your process privileges.
- Documents stored in collections may contain sensitive text; apply the same access controls as your source corpus.

## Version notes
- `1.5.9` is the latest verified stable release as of 2026-12-11 (published 2026-05-05).
- Pin `chromadb` and the embedding-function model revision together.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Chroma 1.5.9 is published on GitHub by chroma-core under the Apache-2.0 License. | https://github.com/chroma-core/chroma/releases/tag/1.5.9 | 2026-12-11 |
| `ev-002` | Chroma documentation describes an open-source embedding database for storing, indexing, and searching embeddings and metadata. | https://docs.trychroma.com | 2026-12-11 |
| `ev-003` | The LICENSE file in the chroma-core/chroma repository is the Apache License 2.0 text. | https://github.com/chroma-core/chroma/blob/main/LICENSE | 2026-12-11 |

**Unknowns:** Exact Docker image coordinates for running the pinned Chroma 1.5.9 server should be confirmed in release tooling before automating deployment.
