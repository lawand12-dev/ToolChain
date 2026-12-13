---
schema_version: "2.0.0"
id: tech:faiss
record_revision: 1
kind: library
name: "Faiss"
aliases: []
summary: "Meta library for efficient similarity search providing flat, inverted-file, and product-quantization indexes over dense vectors in C++ and Python."
primary_category: data-systems
subcategory: vector-databases
tags: ["vector-search", "embeddings", "open-source", "performance", "rag"]
maintainer:
  name: "Meta"
  type: company
  url: "https://ai.meta.com"
external_ids:
  context7_id: "/facebookresearch/faiss"
  github_repo: facebookresearch/faiss
links:
  official_site: "https://faiss.ai/"
  documentation: "https://github.com/facebookresearch/faiss/blob/main/INSTALL.md"
  repository: "https://github.com/facebookresearch/faiss"
license:
  spdx: "MIT"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Faiss is MIT-licensed open source; vector services built on it are operated separately."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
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
  latest_stable: "1.16.1"
  lts: null
  tracked_majors:
    - major: '1'
      status: current
      released_at: "2019-07-17"
fit:
  use_when:
    - {statement: "Applications embedding dense-vector search in-process needing flat exact search, IVF, or product quantization tuned to memory budgets.", evidence_ids: ["ev-002"]}
    - {statement: "Offline indexing pipelines and services that need CPU or GPU Faiss indexes without operating a separate vector database.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a managed network vector service with replication, tenancy, and REST APIs rather than an embeddable index library.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Faiss indexes are fast and flexible in-process, at the cost of building persistence, distribution, and filtering services around them.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:hnswlib, relation: alternative_to, status: conditional, conditions: "Both embed vector indexes in applications; Faiss additionally provides IVF and quantization families while HNSWLib focuses on HNSW graphs.", evidence_ids: ["ev-002"]}
  - {target_id: tech:pgvector, relation: alternative_to, status: conditional, conditions: "Both support similarity search; Faiss is an embeddable C++/Python library while pgvector stores vectors and indexes inside PostgreSQL SQL.", evidence_ids: ["ev-002"]}
  - {target_id: tech:milvus, relation: works_with, status: conditional, conditions: "Faiss indexes can be embedded by larger vector systems; system-level replication and APIs belong to those systems, not Faiss.", evidence_ids: ["ev-002"]}
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["persistent_storage"]
  trust_notes: "Faiss runs in-process; treat index files as trusted local data and validate untrusted vectors before building or loading indexes."
lock_in:
  level: low
  notes: "MIT library with portable vector files; index formats and quantization choices shape rebuild effort when moving engines."
evidence:
  - {id: ev-001, claim: "Faiss GitHub repository publishes Faiss under the MIT License.", source_url: https://github.com/facebookresearch/faiss, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Faiss documentation covers index factories, Flat, IVF, PQ, HNSW, and GPU usage.", source_url: https://faiss.ai/, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms facebookresearch/faiss latest stable version 1.16.1 (accessed 2026-12-12).","source_url":"https://github.com/facebookresearch/faiss/releases/tag/v1.16.1","source_tier":"tier2_registry_advisory","version_scope":"1.16.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:faiss: versions.tracked_majors (source: https://pypi.org/pypi/faiss-cpu/json).'
    source_url: https://pypi.org/pypi/faiss-cpu/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:faiss: PyPI requires_dist of faiss-cpu@1.16.1: numpy>=1.25 (source: https://pypi.org/pypi/faiss-cpu/json).'
    source_url: https://pypi.org/pypi/faiss-cpu/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:packaging for tech:faiss: PyPI requires_dist of faiss-cpu@1.16.1: packaging (source: https://pypi.org/pypi/faiss-cpu/json).'
    source_url: https://pypi.org/pypi/faiss-cpu/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Faiss GPU build availability and index factory defaults per platform were not verified in this record."
spec:
  package_ecosystem: "PyPI"
  package_name: "faiss-cpu"
  install_command: "pip install faiss-cpu"
  module_formats: ["python package", "c++ library"]
---

# Faiss

## Overview
Faiss is Meta's library for similarity search over dense vectors. It provides exact flat indexes, inverted-file indexes, product quantization, and HNSW graphs through C++ and Python APIs that applications embed directly.

## When to use
- Applications embedding dense-vector search in-process needing flat exact search, IVF, or product quantization tuned to memory budgets.
- Offline indexing pipelines and services that need CPU or GPU Faiss indexes without operating a separate vector database.

## When to avoid
- You need a managed network vector service with replication, tenancy, and REST APIs rather than an embeddable index library.

## Installation and setup
```bash
pip install faiss-cpu
```

## Configuration and usage
```python
import faiss, numpy as np
index = faiss.IndexFlatL2(128)
index.add(np.random.random((1000, 128)).astype("float32"))
distances, ids = index.search(np.random.random((1, 128)).astype("float32"), 5)
```

## Limitations and trade-offs
- Faiss indexes are fast and flexible in-process, at the cost of building persistence, distribution, and filtering services around them.
- Faiss has no server, replication, or tenancy model; persistence, updates, and multi-node serving are the host application responsibility.

## Security and trust
- Faiss runs in-process; treat index files as trusted local data and validate untrusted vectors before building or loading indexes.
- Run indexed content and index files as trusted local data; apply the same input validation as any in-process library code.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Faiss GPU build availability and index factory defaults per platform were not verified in this record.
