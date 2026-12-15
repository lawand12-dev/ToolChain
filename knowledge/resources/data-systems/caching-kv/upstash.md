---
schema_version: "2.0.0"
id: tech:upstash
record_revision: 2
kind: database_engine
name: "Upstash"
summary: "Serverless managed data platform offering Redis-compatible databases and messaging over HTTP and RESP with usage-based pricing."
primary_category: data-systems
subcategory: caching-kv
tags: ["caching", "serverless", "managed-saas", "api-first", "edge-compatible"]
maintainer:
  name: "Upstash"
  type: company
  url: "https://upstash.com"
links:
  official_site: "https://upstash.com"
  documentation: "https://upstash.com/docs/redis/"
  repository: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: usage_based
  summary: "Upstash Redis is a proprietary managed service billed by usage; pricing tiers and limits were not verified in this record."
  status: unknown
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Free tier with 250 MB data, 10 GB bandwidth, 10,000 commands/sec
    - name: Pay as You Go
      price_usd_month: null
      summary: $0.20 per 100K commands, unlimited bandwidth, 10,000 commands/sec
    - name: Fixed 250MB
      price_usd_month: 10
      summary: $10/month (+$5/region), 250 MB data, 50 GB bandwidth
    - name: Fixed 1GB
      price_usd_month: 20
      summary: $20/month (+$10/region), 1 GB data, 100 GB bandwidth
    - name: Fixed 5GB
      price_usd_month: 100
      summary: $100/month (+$50/region), 5 GB data, 500 GB bandwidth
    - name: Fixed 10GB
      price_usd_month: 200
      summary: $200/month (+$100/region), 10 GB data, 1 TB bandwidth
    - name: Fixed 50GB
      price_usd_month: 400
      summary: $400/month (+$200/region), 50 GB data, 5 TB bandwidth
    - name: Fixed 100GB
      price_usd_month: 800
      summary: $800/month (+$400/region), 100 GB data, 10 TB bandwidth
    - name: Fixed 500GB
      price_usd_month: 1500
      summary: $1500/month (+$750/region), 500 GB data, 20 TB bandwidth
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing for 10 TB data, unlimited bandwidth
platforms: ["cloud", "edge"]
languages: ["TypeScript", "Python"]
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
    - {statement: "Serverless or edge functions need Redis-style commands over HTTP without connection-pooling infrastructure.", evidence_ids: ["ev-002"]}
    - {statement: "You want managed Redis-compatible storage with usage-based pricing and no server operations.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a self-hosted Redis deployment, exact local latency control, or full module ecosystem control.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "HTTP-backed access changes latency and pipelining characteristics versus a local Redis server.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:redis, relation: alternative_to, status: conditional, conditions: "Upstash provides managed Redis-compatible databases over HTTP for serverless and edge runtimes.", evidence_ids: ["ev-002"]}
  - {target_id: tech:valkey, relation: alternative_to, status: conditional, conditions: "Valkey is self-hostable open source, while Upstash is a managed serverless Redis-compatible service.", evidence_ids: ["ev-002"]}
  - target_id: "tech:dragonfly"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Dragonfly is a self-hostable Redis-compatible in-memory store while Upstash is a managed serverless service."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Keep Upstash tokens server-side, use least-privilege tokens per app, and rotate them after any exposure."
lock_in:
  level: medium
  notes: "Redis-compatible commands ease exit; HTTP access patterns and pricing are vendor-specific."
evidence:
  - {id: ev-001, claim: "Upstash describes its platform as serverless managed data services including Redis-compatible databases.", source_url: "https://upstash.com/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Upstash Redis documentation covers managed Redis-compatible databases, commands, and HTTP access.", source_url: "https://upstash.com/docs/redis/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - id: ev-003
    claim: 'Staging draft evidence: context draft applied to tech:upstash: pricing.tiers (source: https://upstash.com/pricing).'
    source_url: https://upstash.com/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: "ev-004"
    claim: "Official Upstash site presents serverless managed data services including Redis-compatible databases."
    source_url: "https://upstash.com"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Upstash pricing tiers, regional availability, and command limits were not verified in this record."
spec:
  data_model: "key_value_and_data_structures"
  query_languages: ["RESP", "HTTP API"]
  acid_support: false
  deployment_modes: ["managed"]
---

# Upstash

## Overview
Upstash provides serverless managed databases including a Redis-compatible offering accessed over HTTP APIs and RESP. It targets serverless and edge applications that cannot keep persistent TCP connections.

## When to use
- Serverless or edge functions need Redis-style commands over HTTP without connection-pooling infrastructure.
- You want managed Redis-compatible storage with usage-based pricing and no server operations.

## When to avoid
- You need a self-hosted Redis deployment, exact local latency control, or full module ecosystem control.

## Installation and setup
```bash
npm install @upstash/redis
```

## Configuration and usage
```typescript
import { Redis } from "@upstash/redis";
const redis = Redis.fromEnv();
await redis.set("key", "value");
const value = await redis.get("key");
```

## Limitations and trade-offs
- HTTP-backed access changes latency and pipelining characteristics versus a local Redis server.
- Managed-service limits and pricing tiers change over time; validate request costs with production patterns.

## Security and trust
- Keep Upstash tokens server-side, use least-privilege tokens per app, and rotate them after any exposure.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.
- Hosted service; database versions are vendor-controlled.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Upstash product page | Official source | 2026-12-11 |
| `ev-002` | Official docs | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Upstash pricing tiers, regional availability, and command limits were not verified in this record.
