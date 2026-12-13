---
schema_version: "2.0.0"
id: tech:hnswlib
record_revision: 1
kind: library
name: "hnswlib"
aliases: []
summary: "C++ library implementing HNSW approximate nearest-neighbor search over dense vectors for in-process embedding retrieval."
primary_category: data-systems
subcategory: vector-databases
tags: ["vector-search", "embeddings", "embedded", "open-source", "python"]
maintainer:
  name: "hnswlib contributors"
  type: community
  url: "https://github.com/nmslib/hnswlib"
external_ids:
  github_repo: nmslib/hnswlib
links:
  official_site: null
  documentation: "https://github.com/nmslib/hnswlib/blob/master/README.md"
  repository: "https://github.com/nmslib/hnswlib"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "hnswlib is Apache-2.0 open source; you operate the process embedding the library."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["C++", "Python"]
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
  latest_stable: "0.9.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2019-08-23"
fit:
  use_when:
    - {statement: "An application needs in-process approximate nearest-neighbor search over embeddings without a vector database server.", evidence_ids: ["ev-002"]}
    - {statement: "Retrieval prototypes need controllable HNSW graph parameters with fast C++ core performance.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need durable multi-node vector storage, filtering, or hosted operations; use a vector database service instead.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Embedding delivers low-latency search, but index persistence, scaling, and updates are the embedding application responsibility.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:qdrant, relation: alternative_to, status: conditional, conditions: "Both perform HNSW-based vector search; hnswlib is an embeddable library while Qdrant is a full vector database server.", evidence_ids: ["ev-002"]}
  - {target_id: tech:milvus, relation: alternative_to, status: conditional, conditions: "Both index dense vectors for similarity search; hnswlib runs in-process while Milvus is a distributed vector database system.", evidence_ids: ["ev-002"]}
  - {target_id: tech:pgvector, relation: alternative_to, status: conditional, conditions: "Both build HNSW indexes; hnswlib is a standalone library while pgvector integrates HNSW inside PostgreSQL.", evidence_ids: ["ev-002"]}
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["persistent_storage"]
  trust_notes: "hnswlib runs in-process; treat serialized indexes as trusted local data and validate vector inputs before insertion."
lock_in:
  level: low
  notes: "Apache-2.0 header and C++ library; vector data remains portable and indexes can be rebuilt from source embeddings."
evidence:
  - {id: ev-001, claim: "hnswlib GitHub repository publishes the HNSW library under the Apache License 2.0.", source_url: "https://github.com/nmslib/hnswlib", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official hnswlib README documents the HNSW algorithm, Python bindings, and index parameters.", source_url: "https://github.com/nmslib/hnswlib/blob/master/README.md", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms nmslib/hnswlib latest stable version 0.9.0 (accessed 2026-12-12).","source_url":"https://github.com/nmslib/hnswlib/releases/tag/v0.9.0","source_tier":"tier2_registry_advisory","version_scope":"0.9.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:hnswlib: versions.tracked_majors (source: https://pypi.org/pypi/hnswlib/json).'
    source_url: https://pypi.org/pypi/hnswlib/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:hnswlib: PyPI requires_dist of hnswlib@0.8.0: numpy (source: https://pypi.org/pypi/hnswlib/json).'
    source_url: https://pypi.org/pypi/hnswlib/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "hnswlib options beyond dense-vector HNSW search in related forks were not verified in this record."
spec:
  package_ecosystem: "PyPI"
  package_name: "hnswlib"
  install_command: "pip install hnswlib"
  module_formats: ["c++ library", "python package"]
---

# hnswlib

## Overview
hnswlib implements the Hierarchical Navigable Small World algorithm for approximate nearest-neighbor search over dense vectors. The C++ core builds layered navigable graphs that answer queries in logarithmic time, with Python bindings for research and application use.

## When to use
- An application needs in-process approximate nearest-neighbor search over embeddings without a vector database server.
- Retrieval prototypes need controllable HNSW graph parameters with fast C++ core performance.

## When to avoid
- You need durable multi-node vector storage, filtering, or hosted operations; use a vector database service instead.

## Installation and setup
```bash
pip install hnswlib
```

## Configuration and usage
```python
import hnswlib, numpy as np
index = hnswlib.Index(space='l2', dim=4)
index.init_index(max_elements=10000, ef_construction=200, M=16)
index.add_items(np.random.rand(100, 4).astype('float32'))
labels, dists = index.knn_query(np.random.rand(1, 4).astype('float32'), k=5)
```

## Limitations and trade-offs
- Embedding delivers low-latency search, but index persistence, scaling, and updates are the embedding application responsibility.
- Graph quality depends on M and ef parameters the caller must tune; deletes and persistence need application handling.

## Security and trust
- hnswlib runs in-process; treat serialized indexes as trusted local data and validate vector inputs before insertion.
- Run index files as trusted local data; apply the same input validation as any in-process library code.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. hnswlib options beyond dense-vector HNSW search in related forks were not verified in this record.
