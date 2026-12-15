---
schema_version: "2.0.0"
id: "tech:vectara"
record_revision: 2
kind: "cloud_service"
name: "Vectara"
aliases: ["Vectara RAG platform"]
summary: "Managed RAG-as-a-service platform providing grounded retrieval and generation over your documents with citations, guardrails, and usage-based pricing."
primary_category: "ai-ml"
subcategory: "rag-retrieval"
tags: ["managed-saas", "api-first", "rag", "vector-search", "hybrid-search", "llm-api"]
maintainer:
  name: "Vectara"
  type: "company"
  url: "https://www.vectara.com"
links:
  official_site: "https://www.vectara.com"
  documentation: "https://docs.vectara.com"
  repository: null
  changelog: null
  pricing: "https://www.vectara.com/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Commercial usage-based plans for the managed platform; exact tiers and rates are on the official pricing page."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: 30 Day Free Trial
      price_usd_month: null
      summary: '30-day free trial: all features included for 30 days (request access); no monthly price published'
    - name: SaaS
      price_usd_month: null
      summary: 'Starting at $100K/year (sales-led ''Let''s talk''): 1 SaaS deployment; no monthly figure published'
    - name: VPC
      price_usd_month: null
      summary: 'Starting at $250K/year (sales-led ''Let''s talk''): 1 VPC deployment in any VPC; no monthly figure published'
    - name: On-prem
      price_usd_month: null
      summary: 'Starting at $500K/year (sales-led ''Let''s talk''): 1 on-premise deployment; no monthly figure published'
platforms: ["cloud"]
languages: ["HTTP/JSON", "Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted retrieval/generation platform (indexing, hybrid search, summarisation/generation, guardrails) operated by Vectara."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - {"statement": "You want managed indexing, hybrid retrieval, and grounded generation over private documents without operating a vector stack.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need enterprise RAG features (citations, filtering, guardrails) behind an API quickly.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "Your documents cannot leave your VPC/jurisdiction, or you need full control of the retrieval internals.", "evidence_ids": ["ev-001"]}
    - {"statement": "Your corpus or query load makes managed per-usage pricing more expensive than self-hosting.", "evidence_ids": ["ev-001"]}
  tradeoffs:
    - {"statement": "Managed end-to-end RAG and enterprise controls trade against vendor lock-in, usage pricing, and less retrieval customisation.", "evidence_ids": ["ev-001"]}
relationships:
  - {"target_id": "tech:ragflow", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Managed RAG-as-a-service instead of self-hosting the open-source RAGFlow application.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:haystack", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Hosted retrieval/generation API instead of building pipelines with the Haystack framework.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:context-dev", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Vectara grounds answers in your indexed private corpora; Context.dev primarily fetches live web context.", "status": "conditional", "evidence_ids": ["ev-001"]}
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access", "api_key"]
  trust_notes: "Documents indexed in Vectara leave your boundary; confirm data-processing/retention terms, use scoped API keys, and avoid indexing secrets."
evidence:
  - {"id": "ev-001", "claim": "Vectara documentation describes its RAG platform APIs for indexing corpora and querying with grounded generation.", "source_url": "https://docs.vectara.com", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Vectara pricing page lists commercial plans for its managed RAG platform.", "source_url": "https://www.vectara.com/pricing", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "Vectara's pricing page lists commercial plans for its managed RAG platform."
    source_url: "https://www.vectara.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact API versions/endpoints, plan tiers, and per-usage prices change and were not pinned here."
  - "Data retention, residency, and sub-processor terms must be confirmed in Vectara's enterprise terms for your deployment."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST"]
  auth_methods: ["api_key"]
---

# Vectara

## Overview
Vectara is a managed retrieval-augmented generation platform: you index documents into corpora, then query them through APIs that combine hybrid search with grounded generation, citations, filtering, and guardrail features. It replaces operating embedding, vector-index, and re-ranking infrastructure with a hosted service.

## When to use
- Production RAG over private documents where you want managed indexing and grounded answers.
- Teams needing citations, metadata filters, and guardrails without building the retrieval stack.

## When to avoid
- Air-gapped or residency-bound corpora that must stay inside your own infrastructure.
- Workloads needing deep customisation of chunking, ranking, or model plumbing.

## Installation and setup
No local service required; use the HTTPS APIs or an official SDK with an API key.
```bash
# No local installation required: use the REST API or an official SDK from the docs.
```

## Configuration and usage
Query a Vectara corpus over REST (confirm the current API version and headers in the docs for your account):
```bash
curl -X POST "https://api.vectara.io/v2/query" \
  -H "Content-Type: application/json" \
  -H "x-api-key: $VECTARA_API_KEY" \
  -H "customer-id: $VECTARA_CUSTOMER_ID" \
  -d '{"query":"What is our refund window?","search":{"corpora":[{"corpus_key":"support-docs"}]}}' 
```

## Limitations and trade-offs
- Managed abstraction limits visibility into chunking/ranking internals versus self-hosted pipelines.
- Usage-based pricing scales with indexing/query volume; model cost at production load before adopting.

## Security and trust
- Confirm data-processing, retention, and residency terms before indexing sensitive documents; exclude secrets from corpora.
- Issue scoped API keys per environment/corpus and rotate them on access changes.

## Version notes
- Hosted platform APIs are versioned by the vendor; confirm the current API version and pricing on the official docs/pricing pages.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Vectara documentation | https://docs.vectara.com | 2026-12-11 |
| `ev-002` | Vectara pricing | https://www.vectara.com/pricing | 2026-12-11 |

**Unknowns:** Exact API versions/endpoints, plan tiers, and per-usage prices change and were not pinned here. Data retention, residency, and sub-processor terms must be confirmed in Vectara's enterprise terms for your deployment. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
