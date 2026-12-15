---
schema_version: "2.0.0"
id: tech:cosmosdb
record_revision: 2
kind: database_engine
name: "Azure Cosmos DB"
aliases: ["Cosmos DB"]
summary: "Microsoft Azure globally distributed multi-model database exposing document, key-value, relational, and graph APIs with tunable consistency."
primary_category: data-systems
subcategory: nosql-databases
tags: ["nosql", "distributed-systems", "managed-saas", "api-first", "jsonb"]
maintainer:
  name: "Microsoft"
  type: company
  url: "https://azure.microsoft.com"
links:
  official_site: "https://azure.microsoft.com/en-us/products/cosmos-db"
  documentation: "https://learn.microsoft.com/en-us/azure/cosmos-db/"
  repository: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: usage_based
  summary: "Azure Cosmos DB is a proprietary Azure managed service billed by usage; pricing tiers and request-unit rates were not verified in this record."
  status: unknown
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: General Purpose
      price_usd_month: null
      summary: Service tier for the majority of workloads; autoscale pricing is $5.84/month per 100 RU/s, billed by usage (100 RU/s × 1.5 per region); high-availability SLA up to 99.995% for reads and writes, with dynamic scalability.
    - name: Business Critical
      price_usd_month: null
      summary: Service tier for mission-critical workloads; autoscale pricing is $11.68/month per 100 RU/s per region, billed by usage; high-availability SLA up to 99.999% for reads and writes, with dynamic scalability.
platforms: ["cloud"]
languages: ["SQL", "JavaScript", "Python", "Java"]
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
    - {statement: "A globally distributed application needs low-latency reads and writes close to users in many Azure regions.", evidence_ids: ["ev-002"]}
    - {statement: "Workloads fit document or key-value models and want a choice of consistency levels per container.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your data model needs unrestricted cross-partition relational joins and transactions, or must be self-hosted.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Partition keys control scale and transaction scope; poor keys throttle throughput and limit multi-partition operations.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:dynamodb, relation: alternative_to, status: conditional, conditions: "Both are managed globally distributed NoSQL databases; Cosmos DB offers multiple APIs and consistency levels on Azure.", evidence_ids: ["ev-002"]}
  - {target_id: tech:mongodb, relation: alternative_to, status: conditional, conditions: "Both store JSON documents; Cosmos DB is Azure-managed with global replication while MongoDB can be self-hosted.", evidence_ids: ["ev-002"]}
  - {target_id: tech:couchdb, relation: alternative_to, status: conditional, conditions: "Azure Cosmos DB and CouchDB both store JSON documents; Cosmos DB is Azure-managed and globally distributed.", evidence_ids: ["ev-002"]}
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "cloud_account_credentials"]
  trust_notes: "Use Azure RBAC and per-container keys sparingly; keep account keys server-side only and rotate them if exposed."
lock_in:
  level: high
  notes: "APIs, request-unit pricing, and partition model are Azure-specific, so export through a wire-compatible API before committing."
evidence:
  - {id: ev-001, claim: "Microsoft describes Azure Cosmos DB as a fully managed globally distributed multi-model database service.", source_url: "https://azure.microsoft.com/en-us/products/cosmos-db", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Cosmos DB documentation covers APIs, consistency levels, partition keys, and global distribution.", source_url: "https://learn.microsoft.com/en-us/azure/cosmos-db/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Microsoft presents Azure Cosmos DB as a globally distributed database service on its official Cosmos DB page."
    source_url: "https://azure.microsoft.com/en-us/products/cosmos-db"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:cosmosdb: pricing.tiers (source: https://azure.microsoft.com/en-us/pricing/details/cosmos-db/autoscale-provisioned/).'
    source_url: https://azure.microsoft.com/en-us/pricing/details/cosmos-db/autoscale-provisioned/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Cosmos DB pricing tiers, request-unit rates, and regional availability were not verified in this record."
spec:
  data_model: "multi_model_document_key_value"
  query_languages: ["SQL API", "MongoDB API", "Cassandra API", "Gremlin"]
  acid_support: true
  deployment_modes: ["managed", "distributed"]
---

# Azure Cosmos DB

## Overview
Azure Cosmos DB is Microsoft's globally distributed multi-model database service. A single account can expose document, key-value, wide-column, and graph APIs over data replicated across Azure regions with a selectable consistency level per container.

## When to use
- A globally distributed application needs low-latency reads and writes close to users in many Azure regions.
- Workloads fit document or key-value models and want a choice of consistency levels per container.

## When to avoid
- Your data model needs unrestricted cross-partition relational joins and transactions, or must be self-hosted.

## Installation and setup
```bash
az cosmosdb create --resource-group rg-prod --name orders-prod
```

## Configuration and usage
```sql
SELECT TOP 10 c.id, c.customer
FROM c
WHERE c.status = "shipped"
ORDER BY c._ts DESC
```

## Limitations and trade-offs
- Partition keys control scale and transaction scope; poor keys throttle throughput and limit multi-partition operations.
- Native API query languages differ per model, so SQL portability across containers is limited.

## Security and trust
- Use Azure RBAC and per-container keys sparingly; keep account keys server-side only and rotate them if exposed.
- Scope cloud credentials narrowly and audit access logs for the hosted account.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.
- Hosted service; service versions are vendor-controlled.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Cosmos DB pricing tiers, request-unit rates, and regional availability were not verified in this record.
