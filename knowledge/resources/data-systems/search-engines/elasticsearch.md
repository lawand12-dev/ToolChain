---
schema_version: "2.0.0"
id: tech:elasticsearch
record_revision: 1
kind: database_engine
name: "Elasticsearch"
summary: "Distributed search and analytics engine storing JSON documents with Lucene indexing, powering full-text search, observability, and vector retrieval."
primary_category: data-systems
subcategory: search-engines
tags: ["full-text-search", "distributed-systems", "analytics", "self-hosted"]
maintainer:
  name: "Elastic"
  type: company
  url: "https://www.elastic.co"
external_ids:
  github_repo: elastic/elasticsearch
links:
  official_site: "https://www.elastic.co/elasticsearch/"
  documentation: https://www.elastic.co/products/elasticsearch
  repository: "https://github.com/elastic/elasticsearch"
license:
  spdx: AGPL-3.0-only OR SSPL-1.0 OR Elastic-2.0
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: freemium
  summary: "Elasticsearch components are released under mixed Elastic and AGPL terms by edition; exact license and Elastic Cloud pricing were not verified in this record."
  status: unknown
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Platinum
      price_usd_month: null
      summary: Subscription tier; 99.95% Monthly Uptime SLA for Hosted and Serverless, and identical support SLA to Enterprise for self-managed.
    - name: Enterprise
      price_usd_month: null
      summary: Subscription tier; 99.95% Monthly Uptime SLA for Hosted and Serverless, and identical support SLA to Platinum for self-managed.
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Java"]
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
  latest_stable: "9.6.0"
  lts: null
  tracked_majors:
    - major: '6'
      status: eol
      released_at: '2019-06-20'
      eol_at: '2022-02-10'
    - major: '7'
      status: eol
      released_at: '2019-06-25'
      snapshot_path: "knowledge/versions/tech-elasticsearch/7.md"
      migration_url: "https://endoflife.date/api/v1/products/elasticsearch/releases/6"
      eol_at: '2026-01-15'
    - major: '8'
      status: unknown
      released_at: '2022-02-10'
    - major: '9'
      status: current
      released_at: '2025-04-15'
fit:
  use_when:
    - {statement: "You need distributed full-text search and analytics over large document volumes with shard replication.", evidence_ids: ["ev-002"]}
    - {statement: "Your stack already uses Elastic clients, ingest pipelines, or the Elastic observability platform.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a small embedded search library or strict single-license open-source terms for every component.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Licensing is edition- and component-dependent (Elastic License and AGPL components); audit your exact distribution.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:opensearch, relation: alternative_to, status: conditional, conditions: "OpenSearch is the Apache-2.0 fork of the Elasticsearch 7.10 codebase; compare features and licensing.", evidence_ids: ["ev-002"]}
  - {target_id: tech:solr, relation: alternative_to, status: conditional, conditions: "Both are Lucene-based search engines; Elasticsearch combines search with a broader analytics platform.", evidence_ids: ["ev-002"]}
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Never expose an unauthenticated cluster; enable TLS and role-based security before binding beyond localhost."
lock_in:
  level: medium
  notes: "OpenSearch fork exists, but edition- and component-dependent licensing complicates portability."
evidence:
  - {id: ev-001, claim: "Elasticsearch GitHub repository is the primary source for the distributed search engine, whose components carry mixed Elastic and AGPL license terms.", source_url: "https://github.com/elastic/elasticsearch", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Elastic describes Elasticsearch as the distributed search and analytics engine powering search, observability, and AI applications.", source_url: "https://www.elastic.co/elasticsearch/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms elastic/elasticsearch latest stable version 9.6.0 (accessed 2026-12-12).","source_url":"https://github.com/elastic/elasticsearch/releases/tag/v9.6.0","source_tier":"tier2_registry_advisory","version_scope":"9.6.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:elasticsearch: links.documentation (source: https://github.com/elastic/elasticsearch).'
    source_url: https://github.com/elastic/elasticsearch
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:elasticsearch: versions.tracked_majors (source: https://github.com/elastic/elasticsearch/releases).'
    source_url: https://github.com/elastic/elasticsearch/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:elasticsearch: license.spdx (source: https://raw.githubusercontent.com/elastic/elasticsearch/HEAD/LICENSE.txt).'
    source_url: https://raw.githubusercontent.com/elastic/elasticsearch/HEAD/LICENSE.txt
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://endoflife.date/api/v1/products/elasticsearch/releases/6). endoflife.date product ''elasticsearch'' (https://endoflife.date/api/v1/products/elasticsearch), latest cycl…'
    source_url: https://endoflife.date/api/v1/products/elasticsearch/releases/6
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-008
    claim: 'Staging draft evidence: context draft applied to tech:elasticsearch: pricing.tiers (source: https://www.elastic.co/pricing/self-managed).'
    source_url: https://www.elastic.co/pricing/self-managed
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Exact license terms for the Elasticsearch edition and components being deployed were not verified in this record."
  - "Elastic Cloud pricing and managed feature boundaries were not verified in this record."
spec:
  data_model: "document_search_and_vector"
  query_languages: ["Query DSL", "SQL", "ES|QL"]
  acid_support: false
  deployment_modes: ["self_hosted", "managed", "distributed"]
---

# Elasticsearch

## Overview
Elasticsearch is a distributed search and analytics engine built on Apache Lucene for JSON documents. Clusters shard and replicate indexes to serve full-text search, observability, and vector retrieval workloads.

## When to use
- You need distributed full-text search and analytics over large document volumes with shard replication.
- Your stack already uses Elastic clients, ingest pipelines, or the Elastic observability platform.

## When to avoid
- You need a small embedded search library or strict single-license open-source terms for every component.

## Installation and setup
```bash
docker run -p 9200:9200 -e "discovery.type=single-node" docker.elastic.co/elasticsearch/elasticsearch:8
```

## Configuration and usage
```bash
curl -X PUT "http://localhost:9200/products" \
  -H "Content-Type: application/json" \
  -d '{"mappings":{"properties":{"name":{"type":"text"}}}}'
```

## Limitations and trade-offs
- Licensing is edition- and component-dependent (Elastic License and AGPL components); audit your exact distribution.
- Cluster operations - shards, JVM memory, upgrades - are significant compared with managed or embedded search.

## Security and trust
- Never expose an unauthenticated cluster; enable TLS and role-based security before binding beyond localhost.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GitHub repository | Official source | 2026-12-11 |
| `ev-002` | Elastic product page | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Exact license terms for the Elasticsearch edition and components being deployed were not verified in this record. Elastic Cloud pricing and managed feature boundaries were not verified in this record.
