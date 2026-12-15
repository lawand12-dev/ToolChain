---
schema_version: "2.0.0"
id: tech:pinecone
record_revision: 2
kind: database_engine
name: "Pinecone"
summary: "Fully managed vector database service for storing embeddings and serving low-latency similarity search at application scale."
primary_category: data-systems
subcategory: vector-databases
tags: ["vector-search", "embeddings", "managed-saas", "rag", "api-first"]
maintainer:
  name: "Pinecone Systems"
  type: company
  url: "https://www.pinecone.io"
links:
  official_site: "https://www.pinecone.io"
  documentation: "https://docs.pinecone.io"
  repository: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: usage_based
  summary: "Pinecone is a proprietary managed service billed by usage; plan prices and limits were not verified in this record."
  status: unknown
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Starter
      price_usd_month: 0
      summary: 'Free; includes monthly usage allowances and a storage cap: up to 2 GB storage, 2M write units, 1M read units, and 1 GB egress per month; up to 5 indexes.'
    - name: Builder
      price_usd_month: 20
      summary: $20/month flat; includes up to 10 GB storage, 5M write units, 2M read units, and 10 GB egress per month; up to 10 indexes per project.
    - name: Standard
      price_usd_month: 50
      summary: Usage-based, with a $50 monthly minimum that usage counts toward; pay-as-you-go above it, with no monthly usage caps. Up to 20 indexes per project.
    - name: Enterprise
      price_usd_month: 500
      summary: Usage-based, with a $500 monthly minimum that usage counts toward; pay-as-you-go above it, with no monthly usage caps. Up to 200 indexes per project; 99.95% uptime SLA with annual commitment.
platforms: ["cloud"]
languages: ["Python", "TypeScript"]
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: partially_verified
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: unversioned
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You want managed vector search with no cluster operations for embeddings-backed retrieval features.", evidence_ids: ["ev-002"]}
    - {statement: "Your team prefers a dedicated hosted vector service over running a vector database yourself.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need to self-host embeddings data, control the storage engine, or keep vectors inside PostgreSQL.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Fully managed operation means data, APIs, and pricing are controlled by the vendor; plan export paths.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:qdrant, relation: alternative_to, status: conditional, conditions: "Both serve vector search; Pinecone is fully managed while Qdrant can be self-hosted.", evidence_ids: ["ev-002"]}
  - {target_id: tech:pgvector, relation: alternative_to, status: conditional, conditions: "pgvector keeps vectors inside PostgreSQL, while Pinecone is a dedicated managed vector service.", evidence_ids: ["ev-002"]}
  - {target_id: tech:weaviate, relation: alternative_to, status: conditional, conditions: "Both are vector databases; Pinecone is fully managed while Weaviate can be self-hosted.", evidence_ids: ["ev-002"]}
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Keep API keys server-side only; scope keys per project and rotate them immediately if exposed."
lock_in:
  level: high
  notes: "Hosted indexes, APIs, and pricing are vendor-controlled; plan data export before adopting."
evidence:
  - {id: ev-001, claim: "Pinecone describes its product as a managed vector database for building vector search applications.", source_url: "https://www.pinecone.io", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Pinecone documentation covers indexes, namespaces, upserts, and similarity queries.", source_url: "https://docs.pinecone.io", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official Pinecone site presents Pinecone as a managed vector database for vector search applications."
    source_url: "https://www.pinecone.io"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:pinecone: pricing.tiers (source: https://www.pinecone.io/pricing/).'
    source_url: https://www.pinecone.io/pricing/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Pinecone pricing tiers, region availability, and index limits were not verified in this record."
spec:
  data_model: "vector_and_metadata"
  query_languages: ["REST API"]
  acid_support: false
  deployment_modes: ["managed"]
---

# Pinecone

## Overview
Pinecone is a fully managed vector database service for embedding storage and similarity search. Applications call hosted indexes through SDKs and APIs without operating vector infrastructure.

## When to use
- You want managed vector search with no cluster operations for embeddings-backed retrieval features.
- Your team prefers a dedicated hosted vector service over running a vector database yourself.

## When to avoid
- You need to self-host embeddings data, control the storage engine, or keep vectors inside PostgreSQL.

## Installation and setup
```bash
pip install pinecone
```

## Configuration and usage
```python
import os
from pinecone import Pinecone
pc = Pinecone(api_key=os.environ["PINECONE_API_KEY"])
index = pc.Index("docs")
index.upsert(vectors=[{"id": "1", "values": [0.1, 0.2], "metadata": {"text": "hello"}}])
```

## Limitations and trade-offs
- Fully managed operation means data, APIs, and pricing are controlled by the vendor; plan export paths.
- Index capacity, dimensions, and metadata-filtering limits are plan-specific; benchmark with real vectors.

## Security and trust
- Keep API keys server-side only; scope keys per project and rotate them immediately if exposed.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.
- Hosted service; index internals and versions are vendor-controlled.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Pinecone product page | Official source | 2026-12-11 |
| `ev-002` | Official docs | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Pinecone pricing tiers, region availability, and index limits were not verified in this record.
