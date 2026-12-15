---
schema_version: "2.0.0"
id: tech:turbopuffer
record_revision: 2
kind: cloud_service
name: "Turbopuffer"
aliases: []
summary: "Serverless vector database providing filtered nearest-neighbor search over namespaces with instant indexing and attribute filtering."
primary_category: data-systems
subcategory: vector-databases
tags: ["vector-search", "embeddings", "managed-saas", "serverless", "rag"]
maintainer:
  name: "Turbopuffer"
  type: company
  url: "https://turbopuffer.com"
links:
  official_site: "https://turbopuffer.com/"
  documentation: "https://turbopuffer.com/docs/vector"
  repository: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: usage_based
  summary: "Turbopuffer is a proprietary managed service billed by usage; pricing tiers and quotas were not verified in this record."
  status: unknown
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: launch
      price_usd_month: 16
      summary: $16/month minimum usage; usage-based pricing.
    - name: scale
      price_usd_month: 256
      summary: $256/month minimum usage; usage-based pricing.
    - name: enterprise
      price_usd_month: 4096
      summary: At least $4,096/month, with a 35% usage premium.
platforms: ["cloud"]
languages: ["Python", "TypeScript", "REST API"]
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: unversioned
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "Retrieval applications need serverless vector search with attribute filters and no index or cluster operations.", evidence_ids: ["ev-002"]}
    - {statement: "Writes must appear in search results immediately while scaling across many namespaces.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You require self-hosted deployment, on-premises data residency, or a fully open-source vector engine.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Serverless SPFresh indexing delivers fresh filtered search without tuning, at the cost of hosted-only data placement.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:qdrant, relation: alternative_to, status: conditional, conditions: "Both perform filtered vector search; Turbopuffer is serverless and hosted-only while Qdrant can be self-hosted.", evidence_ids: ["ev-002"]}
  - {target_id: tech:pinecone, relation: alternative_to, status: conditional, conditions: "Both are managed vector search services; they differ in indexing, filtering, and deployment models despite similar retrieval workloads.", evidence_ids: ["ev-002"]}
  - target_id: "tech:weaviate"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Weaviate is a vector database you can self-host or run managed while Turbopuffer is a hosted serverless service."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "cloud_account_credentials"]
  trust_notes: "Keep API keys server-side, scope keys per application, and treat stored embeddings and attributes as sensitive application data."
lock_in:
  level: high
  notes: "Managed namespaces, filtering semantics, and SDK surface create significant vendor lock-in despite portable embeddings."
evidence:
  - {id: ev-001, claim: "Turbopuffer publishes official vector search documentation describing namespaces, SPFresh indexing, and filtered queries.", source_url: "https://turbopuffer.com/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Turbopuffer documentation shows Python SDK usage with regions, namespaces, and embedding-aware queries.", source_url: "https://turbopuffer.com/docs/vector", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official Turbopuffer site presents its serverless vector search service built for high-performance retrieval."
    source_url: "https://turbopuffer.com/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:turbopuffer: pricing.tiers (source: https://turbopuffer.com/pricing).'
    source_url: https://turbopuffer.com/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Turbopuffer pricing tiers, quotas, regions, and retention terms were not verified in this record."
spec:
  service_model: "serverless"
  self_hostable: false
  api_styles: ["REST API", "Python SDK", "TypeScript SDK"]
  auth_methods: ["API keys"]
---

# Turbopuffer

## Overview
Turbopuffer is a serverless vector database organized into namespaces. Vectors are indexed incrementally with the SPFresh index so writes appear in results immediately, queries combine nearest-neighbor ranking with attribute filters, and embeddings can be supplied by the caller or generated on insert.

## When to use
- Retrieval applications need serverless vector search with attribute filters and no index or cluster operations.
- Writes must appear in search results immediately while scaling across many namespaces.

## When to avoid
- You require self-hosted deployment, on-premises data residency, or a fully open-source vector engine.

## Installation and setup
```bash
pip install turbopuffer
```

## Configuration and usage
```python
import turbopuffer

tpuf = turbopuffer.Turbopuffer(api_key="...", region="gcp-us-central1")
ns = tpuf.namespace("docs")
ns.write([{"id": 1, "vector": [0.1, 0.2], "text": "hello"}], upsert=True)
result = ns.query(rank_by="vector", vector=[0.1, 0.2], filters=["eq", "text", "hello"])
print(result.rows)
```

## Limitations and trade-offs
- Serverless SPFresh indexing delivers fresh filtered search without tuning, at the cost of hosted-only data placement.
- Filter design and namespace partitioning drive latency and cost; hosted regions constrain where vectors may reside.

## Security and trust
- Keep API keys server-side, scope keys per application, and treat stored embeddings and attributes as sensitive application data.
- Scope cloud credentials narrowly and audit access logs for the hosted account.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.
- Hosted service; service versions are vendor-controlled.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Turbopuffer pricing tiers, quotas, regions, and retention terms were not verified in this record.
