---
schema_version: "2.0.0"
id: "tech:segment"
record_revision: 1
kind: "cloud_service"
name: "Segment (Twilio Segment)"
aliases:
  - "Twilio Segment"
  - "Segment"
summary: "Twilio Segment is a hosted customer data platform collecting event, identify, and track calls from apps and servers and routing them to warehouses, ads, and analytics destinations."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["managed-saas", "api-first", "analytics", "product-analytics"]
maintainer: {name: "Twilio Segment", type: "company", url: "https://segment.com"}
external_ids: {github_repo: "segmentio/analytics-node", npm_package: "@segment/analytics-node"}
links: {official_site: "https://segment.com", documentation: "https://segment.com/docs", repository: "https://github.com/segmentio/analytics-node", changelog: null, pricing: "https://segment.com/pricing/", security_advisories: null}
license:
  spdx: "MIT"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Hosted CDP billed by tracked users/events with entry tiers; verify current MTU/event pricing on the official pricing page."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Free permanently, capped at 1,000 visitors (MTUs).
    - name: Team
      price_usd_month: 120
      summary: $120/month base fee includes first 10,000 MTUs; overages $12 per 1,000 MTUs (10,001-25,000), $11 per 1,000 MTUs (25,001-100,000), $10 per 1,000 MTUs (over 100,000).
platforms: ["cloud", "linux", "macos", "windows", "ios", "android"]
languages: ["TypeScript", "JavaScript", "Python", "Java", "Swift", "Kotlin", "Ruby", "PHP"]
software_status: {state: "active", replaced_by: null, note: "Hosted customer data infrastructure: collection sources and destination routing are vendor-operated; not self-hostable as a service."}
verification: {status: "partially_verified", last_verified_at: "2026-12-11", review_interval_days: 180}
versions: {scheme: "unversioned", latest_stable: "6.2.0", lts: null, tracked_majors: []}
fit:
  use_when:
    - {statement: "Product apps that must send one consistent event taxonomy to many analytics, marketing, and warehouse destinations.", evidence_ids: ["ev-002"]}
    - {statement: "Teams replacing scattered per-tool SDK snippets with a single collection layer and destination routing.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Apps needing only a simple page-view counter where a lightweight analytics snippet is enough.", evidence_ids: ["ev-002"]}
    - {statement: "Self-hosted event pipelines that must keep raw event data on owned infrastructure (consider a self-hosted collector instead).", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Value depends on downstream destinations: each destination adds its own schema, consent, and delivery semantics to govern.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:nodejs", relation: "works_with", status: "verified", conditions: "Segment ships server SDKs such as analytics-node for emitting identify/track calls from Node.js backends.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:nextjs", relation: "integrates_with", status: "conditional", conditions: "Segment browser/edge sources are commonly added to Next.js applications to capture product analytics events client- and server-side.", evidence_ids: ["ev-002"]}
  - target_id: tech:jose
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:tslib
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_outbound", "secret_api_key"]
  trust_notes: "Keep server write keys in server environment variables; validate consent/privacy settings before forwarding identifying traits."
evidence:
  - {id: "ev-001", claim: "Twilio Segment official documentation describes Sources collecting identify/track/page/screen calls and routing them to connected destinations.", source_url: "https://segment.com/docs", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Segment official site describes its customer data platform for unifying event data and forwarding it to warehouses and downstream tools.", source_url: "https://segment.com", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"npm registry confirms @segment/analytics-node license MIT (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/@segment%2fanalytics-node","source_tier":"tier2_registry_advisory","version_scope":null,"observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:jose for tech:segment: npm registry dependencies of @segment/analytics-node@3.1.0: jose ^5.1.0 (source: https://registry.npmjs.org/%40segment%2Fanalytics-node).'
    source_url: https://registry.npmjs.org/%40segment%2Fanalytics-node
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:tslib for tech:segment: npm registry dependencies of @segment/analytics-node@3.1.0: tslib ^2.4.1 (source: https://registry.npmjs.org/%40segment%2Fanalytics-node).'
    source_url: https://registry.npmjs.org/%40segment%2Fanalytics-node
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:segment: versions.latest_stable (source: https://github.com/segmentio/analytics-node/releases/tag/v6.2.0).'
    source_url: https://github.com/segmentio/analytics-node/releases/tag/v6.2.0
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: context draft applied to tech:segment: pricing.tiers (source: https://www.twilio.com/en-us/products/connections/pricing).'
    source_url: https://www.twilio.com/en-us/products/connections/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "MTU/event billing definitions, free-tier allowances, and destination add-on costs change with pricing; check the official pricing page."
  - "Warehouse-native deployment requirements per plan were not pinned in this revision."
spec:
  service_model: saas_api
  self_hostable: false
  api_styles: ["REST", "Webhooks"]
  auth_methods: ["api_key"]
  free_tier_limits: Documented entry tier on the official pricing page; verify current MTU/event allowances before rollout.
---

# Segment (Twilio Segment)

## Overview
Twilio Segment is a customer data platform. Client and server Sources emit identify, track, page, and screen calls using a shared taxonomy; Segment validates, transforms, and routes them to warehouses and SaaS destinations. Protocols can enforce tracking-plan schemas at the edge.

## When to use
- Product apps that must send one consistent event taxonomy to many analytics, marketing, and warehouse destinations.
- Teams replacing scattered per-tool SDK snippets with a single collection layer and destination routing.

## When to avoid
- Apps needing only a simple page-view counter where a lightweight analytics snippet is enough.
- Self-hosted event pipelines that must keep raw event data on owned infrastructure (consider a self-hosted collector instead).

## Installation and setup
```bash
npm install @segment/analytics-node
```

## Configuration and usage
Minimal server-side usage with credentials from the environment:

```typescript
import { Analytics } from "@segment/analytics-node";

const analytics = new Analytics({ writeKey: process.env.SEGMENT_WRITE_KEY ?? "" });
analytics.track({
  userId: "user-123",
  event: "Signed Up",
  properties: { plan: "trial" },
});
analytics.identify({ userId: "user-123", traits: { email: "user@example.com" } });
```

## Limitations and trade-offs
- Value depends on downstream destinations: each destination adds its own schema, consent, and delivery semantics to govern.
- Event volume/MTU pricing can grow quickly; sampling and schema discipline matter at scale.
- Write keys must be treated carefully: browser sources expose write keys by design, so server sources belong server-side only.
- Licence, pricing, and feature claims in this record are limited to ev-001/ev-002 (official sources, observed 2026-12-11); exact current versions/prices are listed under Unknowns.

## Security and trust
- Keep server write keys in server environment variables; validate consent/privacy settings before forwarding identifying traits.
- Review destination connections and data-sharing settings regularly so PII is not routed to unintended tools.
- Official documentation: https://segment.com/docs

## Version notes
- Segment SDKs are versioned per library; pin majors and review destination/connection changelogs when changing event schemas.
- `latest_stable` is intentionally null in this revision (partially_verified, 2026-12-11); confirm the current release on the official repository/docs before pinning.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Twilio Segment official documentation describes Sources collecting identify/track/page/screen calls and routing them to connected destinations. | https://segment.com/docs | 2026-12-11 |
| `ev-002` | Segment official site describes its customer data platform for unifying event data and forwarding it to warehouses and downstream tools. | https://segment.com | 2026-12-11 |

**Unknowns:** MTU/event billing definitions, free-tier allowances, and destination add-on costs change with pricing; check the official pricing page. Warehouse-native deployment requirements per plan were not pinned in this revision.
