---
schema_version: "2.0.0"
id: tech:lancedb
record_revision: 2
kind: database_engine
name: "LanceDB"
summary: "Embedded open-source database for storing, indexing, and querying vectors and multimodal data built on the Lance format."
primary_category: data-systems
subcategory: vector-databases
tags: ["vector-search", "embeddings", "embedded", "open-source", "rag"]
maintainer:
  name: "LanceDB"
  type: company
  url: "https://www.lancedb.com"
external_ids:
  github_repo: lancedb/lancedb
links:
  official_site: "https://www.lancedb.com"
  documentation: "https://lancedb.github.io/lancedb/"
  repository: "https://github.com/lancedb/lancedb"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "LanceDB open-source library is Apache-2.0; LanceDB Cloud is a separate commercial offering."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python", "Rust"]
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "0.42.1"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2025-06-20"
fit:
  use_when:
    - {statement: "You need embedded vector search inside a Python or TypeScript application without running a database server.", evidence_ids: ["ev-002"]}
    - {statement: "Your RAG or multimodal dataset lives in files/object storage and should stay versionable with data.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a centrally operated multi-tenant vector service with managed replication and access control.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Embedded file-based operation shifts durability, backup, and concurrency duties onto your deployment.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:qdrant, relation: alternative_to, status: conditional, conditions: "Both store vectors; LanceDB is embedded/file-based while Qdrant runs as a server.", evidence_ids: ["ev-002"]}
  - {target_id: tech:duckdb, relation: works_with, status: conditional, conditions: "DuckDB can query Lance datasets for analytics alongside vector search.", evidence_ids: ["ev-002"]}
  - target_id: "tech:polars"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "LanceDB supports Polars; Lance and Polars both speak Arrow for passing data back and forth."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["persistent_storage"]
  trust_notes: "Treat local data files as application data: encrypt disks containing sensitive embeddings and control file access."
lock_in:
  level: low
  notes: "Open Lance file format and local files keep data portable across engines."
evidence:
  - {id: ev-001, claim: "LanceDB GitHub repository publishes the embedded vector database under the Apache License 2.0.", source_url: "https://github.com/lancedb/lancedb", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official LanceDB documentation describes embedded vector tables, indexes, and Python, JavaScript, and Rust SDKs.", source_url: "https://lancedb.github.io/lancedb/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official lancedb/lancedb release v0.42.1 confirms latest stable version 0.42.1.", source_url: "https://github.com/lancedb/lancedb/releases/tag/v0.42.1", source_tier: "tier1_official_primary", version_scope: "0.42.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official lancedb/lancedb releases page publishes the versioned release history used for tracked majors."
    source_url: "https://github.com/lancedb/lancedb/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official LanceDB Polars integration documentation states LanceDB supports Polars and that Lance and Polars both speak Arrow for passing data back and forth."
    source_url: "https://docs.lancedb.com/integrations/data/polars_arrow"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "LanceDB Cloud pricing and managed feature limits were not verified in this record."
spec:
  data_model: "embedded_vector_and_multimodal_tables"
  query_languages: ["Python SDK", "JavaScript SDK", "Rust SDK"]
  acid_support: false
  deployment_modes: ["embedded", "managed"]
---

# LanceDB

## Overview
LanceDB is an embedded database for vector and multimodal data built on the Lance columnar format. It stores embeddings with metadata in local files and exposes search through language SDKs without a separate server.

## When to use
- You need embedded vector search inside a Python or TypeScript application without running a database server.
- Your RAG or multimodal dataset lives in files/object storage and should stay versionable with data.

## When to avoid
- You need a centrally operated multi-tenant vector service with managed replication and access control.

## Installation and setup
```bash
pip install lancedb
```

## Configuration and usage
```python
import lancedb
db = lancedb.connect("data")
table = db.create_table("docs", data=[{"vector": [0.1, 0.2], "text": "hello"}])
print(table.search([0.1, 0.2]).to_pandas())
```

## Limitations and trade-offs
- Embedded file-based operation shifts durability, backup, and concurrency duties onto your deployment.
- Managed cloud features, quantization options, and scale limits differ from the open-source library.

## Security and trust
- Treat local data files as application data: encrypt disks containing sensitive embeddings and control file access.
- Review dependencies and pin versions in lockfiles; keep credentials out of source control.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GitHub repository | Official source | 2026-12-11 |
| `ev-002` | Official docs | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. LanceDB Cloud pricing and managed feature limits were not verified in this record.
