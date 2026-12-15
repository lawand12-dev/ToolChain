---
schema_version: "2.0.0"
id: tech:zilliz
record_revision: 2
kind: cloud_service
name: "Zilliz Cloud"
aliases: ["Zilliz"]
summary: "Fully managed cloud vector database service based on Milvus for hosting embeddings and similarity search without operating clusters."
primary_category: data-systems
subcategory: vector-databases
tags: ["vector-search", "embeddings", "managed-saas", "api-first", "rag"]
maintainer:
  name: "Zilliz"
  type: company
  url: "https://www.zilliz.com"
links:
  official_site: "https://www.zilliz.com/cloud"
  documentation: "https://docs.zilliz.com/"
  repository: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: usage_based
  summary: "Zilliz Cloud is a proprietary managed service billed by usage; plan prices and limits were not verified in this record."
  status: unknown
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: $0; includes 5 GB storage, 2.5M vCUs per month, and up to 5 collections.
    - name: Standard
      price_usd_month: null
      summary: Usage-based; from $0/month for Serverless or $126/month for Dedicated. Managed core APIs, backup, restore, and basic monitoring.
    - name: Enterprise
      price_usd_month: null
      summary: Dedicated pricing starts at $197/month; no fixed monthly price is specified. Includes 99.95% uptime SLA, audit logs, SSO, granular RBAC, multi-replica and elastic scaling, and enterprise support.
    - name: Business Critical
      price_usd_month: null
      summary: Contact sales; no fixed monthly price shown. Includes global cluster availability and disaster recovery, advanced security, HIPAA eligibility, and priority support.
platforms: ["cloud"]
languages: ["Python", "Java", "Go"]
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
    - {statement: "You want Milvus capabilities as a managed service without operating vector database clusters.", evidence_ids: ["ev-002"]}
    - {statement: "Semantic search or RAG features need hosted vector indexes with managed scaling.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You must self-host vectors or keep embeddings inside your own VPC or on-premises network.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Fully managed operation puts data, APIs, and pricing under vendor control; plan collection export before adopting.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:milvus, relation: works_with, status: conditional, conditions: "Zilliz Cloud is the managed service built around the Milvus vector database.", evidence_ids: ["ev-002"]}
  - {target_id: tech:qdrant, relation: alternative_to, status: conditional, conditions: "Both serve vector search; Zilliz Cloud is fully managed around Milvus while Qdrant can be self-hosted.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:pinecone", relation: "alternative_to", conditions: "Managed vector database alternative to Pinecone; Zilliz Cloud is built on Milvus while Pinecone is a dedicated vector database service.", status: "conditional", evidence_ids: ["ev-001"]}
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "cloud_account_credentials"]
  trust_notes: "Keep Zilliz Cloud API keys server-side only, scope them per project, and rotate them immediately if exposed."
lock_in:
  level: high
  notes: "Hosted collections, indexes, and APIs are vendor-controlled; Milvus compatibility eases export but not operations."
evidence:
  - {id: ev-001, claim: "Zilliz describes Zilliz Cloud as a fully managed vector database service built on Milvus.", source_url: "https://www.zilliz.com/cloud", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Zilliz documentation covers clusters, collections, vector indexes, and SDK access.", source_url: "https://docs.zilliz.com/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official Zilliz terms and conditions govern use of Zilliz Cloud and Zilliz services."
    source_url: "https://www.zilliz.com/terms-and-conditions"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:zilliz: pricing.tiers (source: https://zilliz.com/pricing).'
    source_url: https://zilliz.com/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Zilliz Cloud pricing, region availability, and index limits were not verified in this record."
spec:
  service_model: "baas"
  self_hostable: false
  api_styles: ["REST API", "Milvus SDKs"]
  auth_methods: ["API key", "Zilliz Cloud account"]
---

# Zilliz Cloud

## Overview
Zilliz Cloud is Zilliz's fully managed vector database service based on the open-source Milvus engine. Applications create collections and indexes through the cloud control plane and query hosted clusters through Milvus SDKs and APIs.

## When to use
- You want Milvus capabilities as a managed service without operating vector database clusters.
- Semantic search or RAG features need hosted vector indexes with managed scaling.

## When to avoid
- You must self-host vectors or keep embeddings inside your own VPC or on-premises network.

## Installation and setup
```bash
pip install pymilvus
```

## Configuration and usage
```python
import os
from pymilvus import MilvusClient

client = MilvusClient(
    uri=os.environ["ZILLIZ_CLOUD_ENDPOINT"],
    token=os.environ["ZILLIZ_CLOUD_API_KEY"],
)
print(client.list_collections())
```

## Limitations and trade-offs
- Fully managed operation puts data, APIs, and pricing under vendor control; plan collection export before adopting.
- Index types, metrics, and capacity limits are plan-specific; benchmark recall and latency with production-sized vectors.

## Security and trust
- Keep Zilliz Cloud API keys server-side only, scope them per project, and rotate them immediately if exposed.
- Scope cloud credentials narrowly and audit access logs for the hosted account.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.
- Hosted service; service versions are vendor-controlled.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Zilliz Cloud pricing, region availability, and index limits were not verified in this record.
