---
schema_version: "2.0.0"
id: tech:azure-ai-search
record_revision: 2
kind: cloud_service
name: "Azure AI Search"
aliases: []
summary: "Microsoft Azure managed search service providing full-text, vector, and hybrid retrieval with indexing over Azure data sources."
primary_category: data-systems
subcategory: vector-databases
tags: ["vector-search", "embeddings", "rag", "hybrid-search", "managed-saas", "api-first", "full-text-search"]
maintainer:
  name: "Microsoft"
  type: company
  url: "https://azure.microsoft.com"
links:
  official_site: "https://azure.microsoft.com/en-us/products/ai-search"
  documentation: "https://learn.microsoft.com/en-us/azure/search/"
  repository: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: usage_based
  summary: "Azure AI Search is a proprietary Azure managed service billed by usage; SKU and indexer pricing were not verified in this record."
  status: unknown
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Serverless
      price_usd_month: null
      summary: Usage-based billing for compute resources (Compute Units, billed per Compute Unit-Hour) and storage (GB, billed hourly); no upfront capacity planning. Listed rates are $0.2712 per compute-unit hour and $0.246 per GB-month, not fixed monthly
    - name: Basic
      price_usd_month: 73.73
      summary: Dedicated tier; base price per month for one scale unit and one replica. Includes 15 indexes and 15 GB storage per scale unit; supports up to three scale units.
    - name: Standard S1
      price_usd_month: 245.28
      summary: Dedicated tier; base price per month for one scale unit and one replica. Includes 50 indexes and 160 GB storage per scale unit.
    - name: Standard S2
      price_usd_month: 981.12
      summary: Dedicated tier; base price per month for one scale unit and one replica. Includes 200 indexes and 512 GB storage per scale unit.
    - name: Standard S3
      price_usd_month: 1962.24
      summary: Dedicated tier; base price per month for one scale unit and one replica. Includes 200 indexes and 1 TB storage per scale unit.
    - name: Storage Optimized L1
      price_usd_month: 2802.47
      summary: Dedicated tier; base price per month for one scale unit and one replica. Includes 10 indexes and 2 TB storage per scale unit.
    - name: Storage Optimized L2
      price_usd_month: 5604.21
      summary: Dedicated tier; base price per month for one scale unit and one replica. Includes 10 indexes and 4 TB storage per scale unit.
platforms: ["cloud"]
languages: ["REST", "Python"]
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
    - {statement: "Azure applications needing managed hybrid search combining keyword relevance with vector similarity for RAG retrieval.", evidence_ids: ["ev-002"]}
    - {statement: "Teams wanting managed indexing over Azure Blob, Cosmos DB, and SQL sources without operating search clusters.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a self-hosted search engine, data residency outside Azure, or vector-only storage with custom indexing internals.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Azure AI Search bundles indexing, hybrid ranking, and Azure integrations, at the cost of Azure-bound data planes and SKU limits.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:elasticsearch, relation: alternative_to, status: conditional, conditions: "Both provide full-text and vector search; Azure AI Search is Microsoft managed on Azure while Elasticsearch can be self-hosted or cloud operated.", evidence_ids: ["ev-002"]}
  - {target_id: tech:opensearch, relation: alternative_to, status: conditional, conditions: "Both serve keyword and vector retrieval; Azure AI Search is an Azure managed service while OpenSearch is open-source software you operate.", evidence_ids: ["ev-002"]}
  - {target_id: tech:vertex-ai, relation: alternative_to, status: conditional, conditions: "Azure AI Search and Vertex AI both offer managed search and retrieval for cloud applications in their respective clouds.", evidence_ids: ["ev-002"]}
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "cloud_account_credentials"]
  trust_notes: "Scope Azure AI Search admin and query keys per application, use Microsoft Entra ID where supported, and keep keys server-side only."
lock_in:
  level: high
  notes: "Indexer pipelines, skillsets, and Azure data-plane APIs bind retrieval design to Azure."
evidence:
  - {id: ev-001, claim: "Microsoft describes Azure AI Search as a managed search service for building search and RAG experiences.", source_url: https://azure.microsoft.com/en-us/products/ai-search, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Azure AI Search documentation covers indexers, hybrid search, vector fields, and skillsets.", source_url: https://learn.microsoft.com/en-us/azure/search/, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official Azure pricing page presents pricing details for Azure AI Search."
    source_url: "https://azure.microsoft.com/en-us/pricing/details/search/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:azure-ai-search: pricing.tiers (source: https://azure.microsoft.com/en-us/pricing/details/search/).'
    source_url: https://azure.microsoft.com/en-us/pricing/details/search/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Exact Azure AI Search SKU pricing, vector limits, and regional availability were not verified in this record."
spec:
  service_model: "paas"
  self_hostable: false
  api_styles: ["REST API", "Azure SDKs"]
  auth_methods: ["Microsoft Entra ID", "API keys"]
---

# Azure AI Search

## Overview
Azure AI Search is Microsoft's managed cloud search service combining full-text indexing with vector and semantic search. Indexers ingest Azure data sources, and applications query hybrid results through REST APIs and SDKs for search and retrieval-augmented generation features.

## When to use
- Azure applications needing managed hybrid search combining keyword relevance with vector similarity for RAG retrieval.
- Teams wanting managed indexing over Azure Blob, Cosmos DB, and SQL sources without operating search clusters.

## When to avoid
- You need a self-hosted search engine, data residency outside Azure, or vector-only storage with custom indexing internals.

## Installation and setup
```bash
# Provision a search service in your Azure subscription, then configure an API key for the data plane:
az search service create --resource-group rg-prod --name orders-search --sku standard
```

## Configuration and usage
```bash
curl -X POST "https://orders-search.search.windows.net/indexes/orders-index/docs/search?api-version=2024-07-01" -H "Content-Type: application/json" -H "api-key: $SEARCH_KEY" -d '{"search": "", "vectorQueries": [{"kind": "text", "text": "refund policy", "fields": "content_vector"}], "queryType": "semantic"}'
```

## Limitations and trade-offs
- Azure AI Search bundles indexing, hybrid ranking, and Azure integrations, at the cost of Azure-bound data planes and SKU limits.
- Vector capacity, indexer throughput, and semantic ranker availability vary by SKU and region; benchmark hybrid queries before committing.

## Security and trust
- Scope Azure AI Search admin and query keys per application, use Microsoft Entra ID where supported, and keep keys server-side only.
- Scope cloud credentials narrowly and audit access logs for the hosted account.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.
- Hosted service; service versions are vendor-controlled.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Exact Azure AI Search SKU pricing, vector limits, and regional availability were not verified in this record.
