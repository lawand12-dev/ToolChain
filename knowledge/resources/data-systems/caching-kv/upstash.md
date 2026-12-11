---
schema_version: "2.0.0"
id: tech:upstash
record_revision: 1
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
  spdx: null
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: usage_based
  summary: "Upstash Redis is a proprietary managed service billed by usage; pricing tiers and limits were not verified in this record."
  status: unknown
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["cloud", "edge"]
languages: ["TypeScript", "Python"]
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: partially_verified
  last_verified_at: "2026-12-11"
  review_interval_days: 180
versions:
  scheme: unversioned
  latest_stable: null
  lts: null
  tracked_majors: []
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
