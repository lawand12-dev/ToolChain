---
schema_version: "2.0.0"
id: tech:azure-cache
record_revision: 2
kind: cloud_service
name: "Azure Cache for Redis"
aliases: []
summary: "Microsoft Azure managed Redis-compatible cache service providing low-latency in-memory data structures without operating Redis clusters."
primary_category: data-systems
subcategory: caching-kv
tags: ["caching", "managed-saas", "distributed-systems", "api-first"]
maintainer:
  name: "Microsoft"
  type: company
  url: "https://azure.microsoft.com"
links:
  official_site: "https://azure.microsoft.com/en-us/products/cache/"
  documentation: "https://learn.microsoft.com/en-us/azure/azure-cache-for-redis/"
  repository: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: usage_based
  summary: "Azure Cache for Redis is a proprietary Azure managed service billed by usage; tier pricing was not verified in this record."
  status: unknown
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Basic
      price_usd_month: null
      summary: Pay-as-you-go per cache/month; 250 MB–53 GB. Listed C0–C6 configurations are priced from $16.06 to $613.20/month.
    - name: Standard
      price_usd_month: null
      summary: Pay-as-you-go per two-node cache/month; 250 MB–53 GB. Listed C0–C6 configurations are priced from $40.15 to $1,533/month.
    - name: Premium
      price_usd_month: null
      summary: Pay as you go per shard (two nodes), with separate pricing for additional nodes; 6–120 GB. Listed P1–P5 configurations are priced from $404.42 to $7,329.20/month per shard; 1- and 3-year reservations are also shown.
    - name: Enterprise
      price_usd_month: null
      summary: Pay as you go per two data nodes, with infrastructure and software IP costs; 1–400 GB. Listed E1–E400 total prices range from $81.176 to $35,631.30/month; reserved pricing requires contacting sales.
platforms: ["cloud"]
languages: ["Redis protocol", "Python"]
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
    - {statement: "Azure applications needing managed Redis-compatible caching, queues, or pub/sub without operating Redis infrastructure.", evidence_ids: ["ev-002"]}
    - {statement: "Workloads wanting Azure-integrated high availability, persistence options, and private networking for cache tiers.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need to run Redis modules or versions Azure does not offer, self-host cache clusters, or operate outside Azure.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Azure Cache removes Redis operations, at the cost of Azure tier limits, pricing shape, and control-plane coupling.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:redis, relation: alternative_to, status: conditional, conditions: "Both provide Redis-compatible in-memory data structures; Azure Cache for Redis is Microsoft managed on Azure while Redis is the open-source server you operate.", evidence_ids: ["ev-002"]}
  - {target_id: tech:memcached, relation: alternative_to, status: conditional, conditions: "Both are managed-style caches in common comparisons; Azure Cache offers rich Redis data structures while Memcached is a simpler network cache daemon.", evidence_ids: ["ev-002"]}
  - {target_id: tech:valkey, relation: alternative_to, status: conditional, conditions: "Azure Cache for Redis and Valkey both provide a Redis-compatible in-memory data store; Azure Cache is Microsoft managed.", evidence_ids: ["ev-002"]}
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "cloud_account_credentials"]
  trust_notes: "Use Microsoft Entra ID authentication where available, scope access keys per application, and enable TLS and private endpoints."
lock_in:
  level: high
  notes: "Azure provisioning, tiers, and data-plane controls bind cache operations to Azure despite Redis protocol compatibility."
evidence:
  - {id: ev-001, claim: "Microsoft describes Azure Cache for Redis as a managed in-memory cache service based on Redis.", source_url: https://azure.microsoft.com/en-us/products/cache/, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Azure Cache for Redis documentation covers tiers, high availability, persistence, and client configuration.", source_url: https://learn.microsoft.com/en-us/azure/azure-cache-for-redis/, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Microsoft presents Azure Cache for Redis as a managed in-memory cache service on Azure."
    source_url: "https://azure.microsoft.com/en-us/products/cache/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:azure-cache: pricing.tiers (source: https://azure.microsoft.com/en-us/pricing/details/cache/).'
    source_url: https://azure.microsoft.com/en-us/pricing/details/cache/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Exact Azure Cache tier pricing, Redis version offerings, and regional availability were not verified in this record."
spec:
  service_model: "paas"
  self_hostable: false
  api_styles: ["Redis protocol", "Azure Resource Manager API"]
  auth_methods: ["Microsoft Entra ID", "Access keys"]
---

# Azure Cache for Redis

## Overview
Azure Cache for Redis is Microsoft's managed Redis-compatible in-memory cache on Azure. Applications connect with standard Redis clients while Azure operates provisioning, patching, replication, and optional persistence across service tiers.

## When to use
- Azure applications needing managed Redis-compatible caching, queues, or pub/sub without operating Redis infrastructure.
- Workloads wanting Azure-integrated high availability, persistence options, and private networking for cache tiers.

## When to avoid
- You need to run Redis modules or versions Azure does not offer, self-host cache clusters, or operate outside Azure.

## Installation and setup
```bash
# Create a cache instance in Azure, then retrieve its primary connection string:
az redis create --resource-group rg-prod --name orders-cache --sku Premium --vm-size P1
```

## Configuration and usage
```python
import redis
cache = redis.Redis(host='orders-cache.redis.cache.windows.net', port=6380, ssl=True, password=PRIMARY_KEY)
cache.set('order:1', 'value', ex=300)
```

## Limitations and trade-offs
- Azure Cache removes Redis operations, at the cost of Azure tier limits, pricing shape, and control-plane coupling.
- Redis module support and maximum dataset sizes depend on tier; memory-heavy datasets should be measured against Azure tier ceilings.

## Security and trust
- Use Microsoft Entra ID authentication where available, scope access keys per application, and enable TLS and private endpoints.
- Scope cloud credentials narrowly and audit access logs for the hosted account.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.
- Hosted service; service versions are vendor-controlled.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Exact Azure Cache tier pricing, Redis version offerings, and regional availability were not verified in this record.
