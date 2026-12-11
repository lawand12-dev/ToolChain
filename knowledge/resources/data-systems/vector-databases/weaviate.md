---
schema_version: 2.0.0
id: tech:weaviate
record_revision: 1
kind: database_engine
name: Weaviate
aliases:
- Weaviate DB
- weaviate/weaviate
summary: Open-source vector database with hybrid (vector+keyword) search, rich filtering, and pluggable vectorizer modules; enterprise features under a separate license.
primary_category: data-systems
subcategory: vector-databases
tags:
- open-source
- vector-search
- hybrid-search
- rag
- self-hosted
maintainer:
  name: Weaviate
  type: company
  url: https://weaviate.io
external_ids:
  github_repo: weaviate/weaviate
links:
  official_site: https://weaviate.io
  documentation: https://weaviate.io/developers/weaviate
  repository: https://github.com/weaviate/weaviate
  changelog: https://github.com/weaviate/weaviate/releases
  pricing: https://weaviate.io/pricing
license:
  spdx: BSD-3-Clause
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: freemium
  summary: Community edition (outside wl/) is BSD-3-Clause; Weaviate Cloud and enterprise (wl/) features are paid.
  status: verified
  evidence_ids:
  - ev-001
  - ev-004
  tiers:
    - name: Free
      price_usd_month: 0
      summary: $0/mo forever managed AI database with 1 collection and up to 3 tenants.
    - name: Flex
      price_usd_month: 45
      summary: Starts at $45/mo pay-as-you-go zero-commitment entry point.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing; contact sales.
platforms:
- linux
- macos
- windows
- cloud
languages:
- Go
- Python
- TypeScript
software_status:
  state: active
  replaced_by: null
  note: Actively maintained by Weaviate; v1.41.3 verified on 2026-12-11.
verification:
  status: verified
  last_verified_at: '2026-12-11'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 1.41.3
  lts: null
  tracked_majors:
  - major: '1'
    status: current
    released_at: '2026-12-10'
    eol_at: null
    snapshot_path: null
    migration_url: null
fit:
  use_when:
  - statement: You need hybrid vector+keyword search with rich metadata filtering and pluggable embedding vectorizers.
    evidence_ids:
    - ev-002
  - statement: You want a dedicated vector database with client libraries across Python, TypeScript, Go, and Java.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You need only SQL-side embeddings beside relational rows; pgvector is simpler.
    evidence_ids:
    - ev-002
  - statement: Your license policy cannot accommodate mixed BSD community + enterprise feature licensing in one codebase.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Powerful hybrid retrieval and module ecosystem in exchange for split community/enterprise licensing boundaries to track per feature.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:docker
  relation: works_with
  source_version_range: '>=1.41'
  target_version_range: null
  conditions: Weaviate community server is commonly deployed as a Docker container for development and self-hosting.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:qdrant
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Qdrant is the alternative dedicated engine emphasizing filtered vector search performance and simplicity.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:milvus
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Milvus is the alternative when a fully distributed, scale-out vector architecture is the priority.
  status: verified
  evidence_ids:
  - ev-002
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
  - outbound_network
  - workspace_read_write
  trust_notes: 'The repository LICENSE splits licensing by path: BSD-3-Clause outside wl/, separate enterprise license inside wl/; keep license keys and vectorizer API keys in secrets management and never enable enterprise modules unintentionally.'
evidence:
- id: ev-001
  claim: Weaviate v1.41.3 is published on GitHub by weaviate under a LICENSE that places code outside wl/ under BSD-3-Clause.
  source_url: https://github.com/weaviate/weaviate/releases/tag/v1.41.3
  source_tier: tier1_official_primary
  version_scope: 1.41.3
  observed_at: '2026-12-11'
- id: ev-002
  claim: Weaviate documentation describes an open-source vector database with hybrid search, filtering, and pluggable vectorizers/embeddings modules.
  source_url: https://weaviate.io/developers/weaviate
  source_tier: tier1_official_primary
  version_scope: 1.41.x
  observed_at: '2026-12-11'
- id: ev-003
  claim: The weaviate/weaviate LICENSE states source outside the wl directory is BSD-3-Clause while wl/ enterprise code needs a separate license.
  source_url: https://github.com/weaviate/weaviate/blob/main/LICENSE
  source_tier: tier1_official_primary
  version_scope: 1.41.3
  observed_at: '2026-12-11'
- id: ev-004
  claim: Official Weaviate pricing page lists Free at $0/mo forever, Flex starting at $45/mo, and Enterprise at custom pricing via contact sales.
  source_url: https://weaviate.io/pricing
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
unknowns:
- Exact Docker image repository coordinates for the 1.41.3 community server should be confirmed in Weaviate release tooling before automating pulls.
spec:
  data_model: vector_and_json_objects
  query_languages:
  - GraphQL
  - REST
  - gRPC (clients)
  acid_support: false
  deployment_modes:
  - self_hosted
  - managed
  - distributed
  indexing_engines:
  - HNSW
  - inverted index (BM25 keywords)
  - filtered vector search
  replication_modes:
  - raft-based replication in clustered deployments
  wire_protocol: http_and_grpc
  extension_ecosystem: official Python/TypeScript/Go/Java clients, vectorizer modules (text2vec-*, img2vec-*), backup modules
  backup_pitr: true
---


# Weaviate

## Overview
Weaviate is a vector database from Weaviate (formerly SeMI Technologies) combining HNSW vector search with an inverted index for hybrid BM25+vector queries and rich filtering over object payloads. Embedding generation is delegated to pluggable vectorizer modules. Licensing is split by path in the repository: BSD-3-Clause outside the `wl/` directory, with enterprise features in `wl/` under a separate license.

## When to use
- RAG/recommendation systems needing hybrid search plus structured filters over documents and metadata.
- Teams wanting server-side vectorization modules or bring-your-own embedding providers behind one API.
- Multi-language clients (Python, TypeScript, Go, Java) against a dedicated vector service.

## When to avoid
- Minimal embedded vector needs inside PostgreSQL (pgvector) or a prototype store (Chroma).
- License-sensitive estates that cannot track community-vs-enterprise feature boundaries in one server binary.

## Installation and setup
Run the pinned community server with Docker (confirm exact image coordinates in Weaviate release tooling):

```bash
docker run --name weaviate-dev -p 8080:8080 -p 50051:50051 -d semitechnologies/weaviate:1.41.3
```

## Configuration and usage
Install the Python client and create a collection with a built-in vectorizer (v4 client API):

```p
i
```
Create a collection, insert objects, and run a hybrid query:
```python
import weaviate
from weaviate.classes.config import Configure, Property, DataType

client = weaviate.connect_to_local()
try:
    collection = client.collections.create(
        name="Article",
        properties=[
            Property(name="title", data_type=DataType.TEXT),
            Property(name="source", data_type=DataType.TEXT),
        ],
        vectorizer=Configure.Vectorizer.text2vec_weaviate(),
    )
    collection.data.insert(
        {"title": "Hybrid search notes", "source": "handbook"},
        uuid="b3d5a1c2-0000-4000-8000-000000000002",
    )
    response = collection.query.hybrid(
        query="hybrid search ranking",
        alpha=0.7,
        filters=None,
        limit=5,
    )
    for obj in response.objects:
        print(obj.properties)
finally:
    client.close()
```

## Limitations and trade-offs
- Feature licensing splits by directory (`wl/` enterprise vs BSD-3-Clause community); audit which features/modules your deployment enables.
- Vectorizer choice creates external API dependencies and costs; some modules call hosted embedding services.
- Clustered replication and upgrades are operational work beyond single-node Docker evaluation.

## Security and trust
- Keep any enterprise license key and vectorizer provider keys in a secrets manager; do not bake them into images.
- Weaviate stores your document text and embeddings; network-restrict the server and authenticate clients in shared environments.

## Version notes
- `v1.41.3` is the latest verified stable release as of 2026-12-11 (published 2026-12-10).
- The LICENSE file defines the boundary: BSD-3-Clause outside `wl/`, enterprise license inside `wl/`.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Weaviate v1.41.3 is published on GitHub by weaviate under a LICENSE that places code outside wl/ under BSD-3-Clause. | https://github.com/weaviate/weaviate/releases/tag/v1.41.3 | 2026-12-11 |
| `ev-002` | Weaviate documentation describes an open-source vector database with hybrid search, filtering, and pluggable vectorizers/embeddings modules. | https://weaviate.io/developers/weaviate | 2026-12-11 |
| `ev-003` | The weaviate/weaviate LICENSE states source outside the wl directory is BSD-3-Clause while wl/ enterprise code needs a separate license. | https://github.com/weaviate/weaviate/blob/main/LICENSE | 2026-12-11 |
| `ev-004` | Weaviate Cloud Free, Flex and Enterprise pricing | Weaviate pricing | 2026-12-11 |

**Unknowns:** Exact Docker image repository coordinates for the 1.41.3 community server should be confirmed in Weaviate release tooling before automating pulls.
