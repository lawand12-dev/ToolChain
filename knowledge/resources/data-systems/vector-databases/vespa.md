---
schema_version: "2.0.0"
id: tech:vespa
record_revision: 2
kind: database_engine
name: "Vespa"
summary: "Open-source search and ranking engine combining vector, text, and structured search with machine-learned ranking at large scale."
primary_category: data-systems
subcategory: vector-databases
tags: ["vector-search", "full-text-search", "hybrid-search", "open-source", "distributed-systems"]
maintainer:
  name: "Vespa.ai"
  type: company
  url: "https://vespa.ai"
external_ids:
  github_repo: vespa-engine/vespa
links:
  official_site: "https://vespa.ai"
  documentation: "https://docs.vespa.ai"
  repository: "https://github.com/vespa-engine/vespa"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: freemium
  summary: "The Vespa engine is Apache-2.0 open source; Vespa Cloud and enterprise support are commercial offerings."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Basic
      price_usd_month: null
      summary: 'Resource-based, per-hour pricing for Cloud and Enclave: Cloud vCPU $0.10, memory GB $0.01, disk GB $0.0004; Enclave vCPU $0.08, memory GB $0.008, disk GB $0.0003. Non-critical production workloads; next-business-day response and CI validati'
    - name: Professional
      price_usd_month: null
      summary: 'Resource-based, per-hour pricing for Cloud and Enclave: Cloud vCPU $0.145, memory GB $0.0145, disk GB $0.0005; Enclave vCPU $0.12, memory GB $0.012, disk GB $0.0004. Customer-facing production workloads; 24/7 support, one-hour response for '
    - name: Premium
      price_usd_month: null
      summary: Custom pricing, with a $20,000/month minimum. Critical workloads; 24/7 support, 15-minute response for production issues, backups and DR, and named experts.
platforms: ["linux", "cloud"]
languages: ["Java", "C++"]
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
  latest_stable: "8.804.15"
  lts: null
  tracked_majors:
    - major: '7'
      status: unknown
      released_at: "2022-03-28"
    - major: '8'
      status: current
      released_at: "2022-06-22"
fit:
  use_when:
    - {statement: "You need hybrid lexical, vector, and structured retrieval with custom ranking over one corpus.", evidence_ids: ["ev-002"]}
    - {statement: "You operate large-scale search where ranking quality matters as much as raw retrieval.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You want a lightweight embedded search library or a simple hosted search API with minimal configuration.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Vespa's schema, document processing, and ranking configuration are powerful but operationally complex.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:qdrant, relation: alternative_to, status: conditional, conditions: "Both do vector retrieval; Vespa additionally combines text and structured search with learned ranking.", evidence_ids: ["ev-002"]}
  - {target_id: tech:meilisearch, relation: alternative_to, status: conditional, conditions: "Vespa targets large-scale ranked search, while Meilisearch emphasizes simple typo-tolerant search APIs.", evidence_ids: ["ev-002"]}
  - target_id: "tech:elasticsearch"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both provide search over documents and vectors; Vespa combines text and structured search with learned ranking, while Elasticsearch provides distributed search and analytics."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Secure config-server and query endpoints with authentication and TLS in production; application packages can execute Java components."
lock_in:
  level: low
  notes: "Apache-2.0 engine is self-hostable; application packages and ranking logic are portable source."
evidence:
  - {id: ev-001, claim: "Vespa engine repository on GitHub publishes the Vespa search engine under the Apache License 2.0.", source_url: "https://github.com/vespa-engine/vespa", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Vespa documentation describes YQL queries, document types, ranking, and vector search.", source_url: "https://docs.vespa.ai", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official vespa-engine/vespa release tag v8.804.15 confirms latest stable version 8.804.15.", source_url: "https://github.com/vespa-engine/vespa/releases/tag/v8.804.15", source_tier: "tier1_official_primary", version_scope: "8.804.15", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official vespa-engine/vespa releases page publishes the 8.x release history used for tracked majors."
    source_url: "https://github.com/vespa-engine/vespa/releases"
    source_tier: "tier1_official_primary"
    version_scope: "8.x"
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:vespa: pricing.tiers (source: https://vespa.ai/pricing/).'
    source_url: https://vespa.ai/pricing/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
  - id: "ev-006"
    claim: "Official Elastic site describes Elasticsearch as a distributed search and analytics engine and as a vector database for creating, storing, and searching vector embeddings."
    source_url: "https://www.elastic.co/elasticsearch"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Vespa Cloud pricing and enterprise support terms were not verified in this record."
spec:
  data_model: "document_search_and_vector_ranking"
  query_languages: ["YQL", "REST API"]
  acid_support: false
  deployment_modes: ["self_hosted", "managed", "distributed"]
---

# Vespa

## Overview
Vespa is an open-source engine for search, recommendation, and ranking at large scale. It combines vector search, full-text search, and structured data with ranking models in a distributed architecture.

## When to use
- You need hybrid lexical, vector, and structured retrieval with custom ranking over one corpus.
- You operate large-scale search where ranking quality matters as much as raw retrieval.

## When to avoid
- You want a lightweight embedded search library or a simple hosted search API with minimal configuration.

## Installation and setup
```bash
docker run -d -p 8080:8080 -p 19071:19071 --hostname vespa-container vespaengine/vespa:latest
```

## Configuration and usage
```bash
# With the Vespa CLI installed, deploy an application package:
vespa deploy ./myapp
```

## Limitations and trade-offs
- Vespa's schema, document processing, and ranking configuration are powerful but operationally complex.
- Self-hosting a distributed Vespa cluster demands capacity planning; cloud pricing is separate.

## Security and trust
- Secure config-server and query endpoints with authentication and TLS in production; application packages can execute Java components.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GitHub repository | Official source | 2026-12-11 |
| `ev-002` | Official docs | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Vespa Cloud pricing and enterprise support terms were not verified in this record.
