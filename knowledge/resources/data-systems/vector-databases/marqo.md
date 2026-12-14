---
schema_version: "2.0.0"
id: tech:marqo
record_revision: 1
kind: database_engine
name: "Marqo"
aliases: []
summary: "Vector search database combining dense embeddings with lexical ranking for hybrid search and retrieval over documents without managing embedding pipelines."
primary_category: data-systems
subcategory: vector-databases
tags: ["vector-search", "embeddings", "hybrid-search", "rag", "open-source", "self-hosted"]
maintainer:
  name: "Marqo"
  type: company
  url: "https://www.marqo.ai"
external_ids:
  github_repo: marqo-ai/marqo
links:
  official_site: "https://www.marqo.ai/"
  documentation: "https://docs.marqo.ai/"
  repository: "https://github.com/marqo-ai/marqo"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: freemium
  summary: "Marqo open-source engine is Apache-2.0; hosted Marqo Cloud offerings are billed by the provider."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python", "JavaScript"]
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
  latest_stable: "2.26.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2022-10-10'
    - major: '1'
      status: eol
      released_at: '2023-07-24'
    - major: '2'
      status: current
      released_at: '2024-01-16'
fit:
  use_when:
    - {statement: "Document search needs hybrid lexical and vector ranking from one index without wiring a separate embedding service.", evidence_ids: ["ev-002"]}
    - {statement: "RAG retrieval must run over text the team already stores, with self-hosting as an option.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your workload needs raw ANN control over index parameters, quantization, and embedding models per collection in detail.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Built-in inference simplifies setup but couples recall quality to Marqo-managed models and chunking defaults.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:qdrant, relation: alternative_to, status: conditional, conditions: "Both serve vector search; Marqo bundles hybrid ranking and inference while Qdrant is a bring-your-own-embeddings store.", evidence_ids: ["ev-002"]}
  - {target_id: tech:elasticsearch, relation: alternative_to, status: conditional, conditions: "Both support hybrid search; Marqo focuses on embedding-based document retrieval while Elasticsearch is a general search platform.", evidence_ids: ["ev-002"]}
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Put API keys server-side only, restrict index management endpoints, and prefer self-hosting for sensitive corpora sent for inference."
lock_in:
  level: medium
  notes: "Apache-2.0 engine, but indexes, tensors, and built-in inference settings are Marqo-specific shapes to export early."
evidence:
  - {id: ev-001, claim: "Marqo GitHub repository publishes the vector search engine under the Apache License 2.0.", source_url: "https://github.com/marqo-ai/marqo", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Marqo documentation covers indexes, hybrid search, document ingestion, and inference settings.", source_url: "https://docs.marqo.ai/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms marqo-ai/marqo latest stable version 2.26.0 (accessed 2026-12-12).","source_url":"https://github.com/marqo-ai/marqo/releases/tag/2.26.0","source_tier":"tier2_registry_advisory","version_scope":"2.26.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:marqo: versions.tracked_majors (source: https://github.com/marqo-ai/marqo/releases).'
    source_url: https://github.com/marqo-ai/marqo/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://github.com/marqo-ai/marqo). GitHub repo archived (archived_at absent)'
    source_url: https://github.com/marqo-ai/marqo
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Marqo Cloud pricing, region availability, and default model versions were not verified in this record."
spec:
  data_model: "vector_document"
  query_languages: ["REST API", "Python client"]
  acid_support: false
  deployment_modes: ["self_hosted", "managed"]
---

# Marqo

## Overview
Marqo is a vector search database that indexes documents with built-in embedding models and combines dense vector scores with lexical signals. Applications add documents to an index and query it through REST or client SDKs without operating a separate embedding pipeline.

## When to use
- Document search needs hybrid lexical and vector ranking from one index without wiring a separate embedding service.
- RAG retrieval must run over text the team already stores, with self-hosting as an option.

## When to avoid
- Your workload needs raw ANN control over index parameters, quantization, and embedding models per collection in detail.

## Installation and setup
```bash
pip install marqo
docker run -d -p 8882:8882 --name marqo marqoai/marqo:latest
```

## Configuration and usage
```python
from marqo import Client

client = Client(url="http://localhost:8882")
client.create_index("docs", model="hf/all-MiniLM-L12-v2")
client.index("docs").add_documents([
    {"title": "Keyboard guide", "body": "Mechanical keyboards explained"}
])
print(client.index("docs").search("switch types"))
```

## Limitations and trade-offs
- Built-in inference simplifies setup but couples recall quality to managed models and chunking defaults.
- Index settings hide ANN internals; benchmark recall and latency on your corpus before production rollout.

## Security and trust
- Put API keys server-side only, restrict index management endpoints, and prefer self-hosting for sensitive corpora sent for inference.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GitHub repository | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Marqo Cloud pricing, region availability, and default model versions were not verified in this record.
