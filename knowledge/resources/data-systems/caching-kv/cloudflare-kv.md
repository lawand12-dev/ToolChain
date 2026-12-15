---
schema_version: "2.0.0"
id: tech:cloudflare-kv
record_revision: 2
kind: cloud_service
name: "Cloudflare KV"
aliases: ["Workers KV"]
summary: "Cloudflare edge key-value storage service that replicates data globally for low-latency reads from Workers at the edge."
primary_category: data-systems
subcategory: caching-kv
tags: ["caching", "managed-saas", "serverless", "api-first", "edge-compatible"]
maintainer:
  name: "Cloudflare"
  type: company
  url: "https://www.cloudflare.com"
links:
  official_site: "https://www.cloudflare.com/developer-platform/products/workers-kv/"
  documentation: "https://developers.cloudflare.com/kv/"
  repository: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: usage_based
  summary: "Cloudflare KV is a proprietary managed service billed by usage; plan limits and pricing were not verified in this record."
  status: unknown
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Network & CDN plan; $0/month. For personal or hobby projects that aren't business-critical.
    - name: Pro
      price_usd_month: 25
      summary: Network & CDN plan; $25/month billed monthly, or $20/month billed annually. For professional websites that aren't business-critical.
    - name: Business
      price_usd_month: 250
      summary: Network & CDN plan; $250/month billed monthly, or $200/month billed annually. For small businesses operating online.
    - name: Contract
      price_usd_month: null
      summary: Network & CDN plan; custom pricing, billed annually. For mission-critical applications that are core to your business.
    - name: Pay-as-you-go
      price_usd_month: 7
      summary: SASE / Zero Trust plan; $7 per user/month. For teams over 50 solving narrow SSE use cases without enterprise support; no user limit.
platforms: ["cloud", "edge"]
languages: ["JavaScript", "TypeScript"]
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
    - {statement: "Workers need globally replicated configuration or session data with low-latency edge reads.", evidence_ids: ["ev-002"]}
    - {statement: "Application data is eventually consistent key-value pairs written infrequently.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your workload needs strong consistency, complex queries, or transactional writes across keys.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "KV is eventually consistent and optimized for reads; writes propagate globally over time, so read-after-write assumptions break.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:redis, relation: alternative_to, status: conditional, conditions: "Both store key-value data; Cloudflare KV replicates to the edge for Workers while Redis is a networked cache.", evidence_ids: ["ev-002"]}
  - {target_id: tech:etcd, relation: alternative_to, status: conditional, conditions: "Both are key-value stores; etcd provides strong consistency for coordination while KV targets edge reads.", evidence_ids: ["ev-002"]}
  - {target_id: tech:dynamodb, relation: alternative_to, status: conditional, conditions: "Cloudflare KV and DynamoDB both provide managed key-value data access; KV is optimized for edge reads in Workers.", evidence_ids: ["ev-002"]}
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "cloud_account_credentials"]
  trust_notes: "Scope Cloudflare API tokens to the KV namespace and account; Workers bindings must never expose account credentials to client code."
lock_in:
  level: high
  notes: "Workers bindings, edge replication, and Cloudflare APIs bind storage to the platform."
evidence:
  - {id: ev-001, claim: "Cloudflare describes Workers KV as a global key-value storage service for edge applications.", source_url: "https://www.cloudflare.com/developer-platform/products/workers-kv/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Cloudflare KV documentation covers namespaces, bindings, eventual consistency, and API access.", source_url: "https://developers.cloudflare.com/kv/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official Cloudflare KV documentation describes Workers KV key-value storage for edge applications."
    source_url: "https://developers.cloudflare.com/kv/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:cloudflare-kv: pricing.tiers (source: https://www.cloudflare.com/plans/).'
    source_url: https://www.cloudflare.com/plans/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Cloudflare KV pricing tiers, limits, and regional behavior were not verified in this record."
spec:
  service_model: "edge"
  self_hostable: false
  api_styles: ["REST API", "Workers Binding API"]
  auth_methods: ["API tokens", "Cloudflare account credentials"]
---

# Cloudflare KV

## Overview
Cloudflare KV is a global, eventually consistent key-value store designed to be read from Workers at the edge. Data written to a namespace is replicated worldwide, so edge functions read configuration, sessions, and assets with low latency.

## When to use
- Workers need globally replicated configuration or session data with low-latency edge reads.
- Application data is eventually consistent key-value pairs written infrequently.

## When to avoid
- Your workload needs strong consistency, complex queries, or transactional writes across keys.

## Installation and setup
```bash
npm install -g wrangler
npx wrangler kv namespace create SESSIONS
```

## Configuration and usage
```javascript
export default {
  async fetch(request, env) {
    await env.SESSIONS.put("k", "v");
    return new Response(await env.SESSIONS.get("k"));
  },
};
```

## Limitations and trade-offs
- KV is eventually consistent and optimized for reads; writes propagate globally over time, so read-after-write assumptions break.
- Value size, key length, and write-rate limits are plan-specific; design keys for read-heavy access.

## Security and trust
- Scope Cloudflare API tokens to the KV namespace and account; Workers bindings must never expose account credentials to client code.
- Scope cloud credentials narrowly and audit access logs for the hosted account.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.
- Hosted service; service versions are vendor-controlled.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Cloudflare KV pricing tiers, limits, and regional behavior were not verified in this record.
