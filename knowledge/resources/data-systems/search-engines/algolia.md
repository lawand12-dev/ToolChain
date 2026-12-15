---
schema_version: "2.0.0"
id: tech:algolia
record_revision: 2
kind: database_engine
name: "Algolia"
summary: "Hosted search-as-a-service platform providing typo-tolerant full-text and hybrid search APIs with merchandising and relevance controls."
primary_category: data-systems
subcategory: search-engines
tags: ["full-text-search", "managed-saas", "api-first", "hybrid-search"]
maintainer:
  name: "Algolia"
  type: company
  url: "https://www.algolia.com"
links:
  official_site: "https://www.algolia.com"
  documentation: "https://www.algolia.com/doc/"
  repository: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: usage_based
  summary: "Algolia is a proprietary hosted service billed by usage; pricing tiers and limits were not verified in this record."
  status: unknown
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Elevate
      price_usd_month: null
      summary: Annual contract; custom, volume-based pricing. Custom search requests and records.
    - name: Grow Plus
      price_usd_month: 0
      summary: Pay as you go, billed monthly; 10K search requests/month included, then $1.75 per additional 1K requests; 100K records included, then $0.40 per additional 1K records. 10,000 rules/index; 90 days analytics retention.
    - name: Grow
      price_usd_month: 0
      summary: Pay as you go, billed monthly; 10K search requests/month included, then $0.50 per additional 1K requests; 100K records included, then $0.40 per additional 1K records. 10 rules/index; 30 days analytics retention.
    - name: Free
      price_usd_month: 0
      summary: Free plan; includes 10K search requests/month, 50K records, 5K recommendation requests/month, and 5K crawls/month.
platforms: ["cloud", "browser"]
languages: ["JavaScript", "Python"]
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
  tracked_majors: [{major: "0", status: "current", released_at: null}]
fit:
  use_when:
    - {statement: "You want hosted search with relevance tuning and merchandising without operating a search cluster.", evidence_ids: ["ev-002"]}
    - {statement: "Your product search needs typo tolerance, facets, and analytics out of the box.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You must self-host search data or require full control over indexing and storage.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Hosted pricing scales with records and requests; budget for indexing-heavy workloads.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:meilisearch, relation: alternative_to, status: conditional, conditions: "Both provide search APIs; Algolia is fully hosted while Meilisearch can be self-hosted.", evidence_ids: ["ev-002"]}
  - {target_id: tech:typesense, relation: alternative_to, status: conditional, conditions: "Both offer typo-tolerant search; Algolia adds hosted merchandising and relevance tooling.", evidence_ids: ["ev-002"]}
  - target_id: "tech:elasticsearch"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both provide full-text search APIs; Algolia is a managed hosted service while Elasticsearch is typically self-hosted or run as a managed cluster you operate."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Use scoped search-only API keys in browsers; keep admin keys server-side and rotate them after any exposure."
lock_in:
  level: high
  notes: "Hosted indexes and vendor-specific relevance settings do not transfer to self-hosted engines."
evidence:
  - {id: ev-001, claim: "Algolia describes its platform as a hosted search and discovery service with search APIs and relevance tooling.", source_url: "https://www.algolia.com", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Algolia documentation covers indexing, search configuration, facets, and API clients.", source_url: "https://www.algolia.com/doc/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official Algolia site presents Algolia as a hosted search and discovery platform sold under commercial plans."
    source_url: "https://www.algolia.com"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:algolia: pricing.tiers (source: https://www.algolia.com/pricing).'
    source_url: https://www.algolia.com/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Algolia pricing tiers, usage limits, and regional options were not verified in this record."
spec:
  data_model: "document_search"
  query_languages: ["REST API"]
  acid_support: false
  deployment_modes: ["managed"]
---

# Algolia

## Overview
Algolia is a hosted search-as-a-service platform offering typo-tolerant, faceted, and hybrid search APIs. Developers index records into hosted indexes and query them from browsers and backends.

## When to use
- You want hosted search with relevance tuning and merchandising without operating a search cluster.
- Your product search needs typo tolerance, facets, and analytics out of the box.

## When to avoid
- You must self-host search data or require full control over indexing and storage.

## Installation and setup
```bash
npm install algoliasearch
```

## Configuration and usage
```javascript
import { algoliasearch } from "algoliasearch";
const client = algoliasearch(process.env.ALGOLIA_APP_ID, process.env.ALGOLIA_API_KEY);
const index = client.initIndex('products');
await index.saveObject({ objectID: '1', name: 'Keyboard' });
```

## Limitations and trade-offs
- Hosted pricing scales with records and requests; budget for indexing-heavy workloads.
- Relevance behavior is tuned through vendor-specific settings that do not transfer to self-hosted engines.

## Security and trust
- Use scoped search-only API keys in browsers; keep admin keys server-side and rotate them after any exposure.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.
- Hosted service; search internals and versions are vendor-controlled.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Algolia product page | Official source | 2026-12-11 |
| `ev-002` | Official docs | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Algolia pricing tiers, usage limits, and regional options were not verified in this record.
