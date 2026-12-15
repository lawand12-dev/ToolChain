---
schema_version: "2.0.0"
id: "tech:contentful"
record_revision: 2
kind: "cloud_service"
name: "Contentful"
aliases: []
summary: "Hosted headless content platform providing structured content modeling, delivery and preview APIs, and editorial workflows for omnichannel publishing."
primary_category: "application-engineering"
subcategory: "cms-content-platforms"
tags: ["managed-saas", "api-first", "free-tier"]
maintainer: {name: "Contentful", type: "company", url: "https://www.contentful.com"}
links: {official_site: "https://www.contentful.com", documentation: "https://www.contentful.com/developers/docs/", repository: null, changelog: null, pricing: null, security_advisories: null}
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Proprietary hosted platform with a free tier and paid plans; current tiers, limits, and prices were not verified in this record."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Free forever; includes 10 users, 2 roles, 2 locales, 100K API calls/month, 50 GB/month CDN bandwidth, and 1 Starter Space.
    - name: Lite
      price_usd_month: 300
      summary: $300/month; includes up to 20 users, 3 roles, 3 locales, 1M API calls/month, 100 GB/month CDN bandwidth, 1 Starter Space, and 1 Lite Space available for additional purchase.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing; custom users, roles, locales, and CDN bandwidth; unlimited API calls/month and Spaces.
    - name: Start
      price_usd_month: null
      summary: Contact sales; Personalization tier for Enterprise Platform plans, includes 100K monthly active profiles, 100 AI Suggestions, and 1 enabled Space.
    - name: Core
      price_usd_month: null
      summary: Contact sales; Personalization tier for Enterprise Platform plans, includes 500K monthly active profiles, 500 AI Suggestions, and up to 5 enabled Spaces.
    - name: Scale
      price_usd_month: null
      summary: Contact sales; Personalization tier for Enterprise Platform plans, includes 1M monthly active profiles, 1,000 AI Suggestions, and unlimited custom Spaces.
platforms: ["cloud", "browser"]
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You want a hosted headless CMS with content modeling, media delivery, and editorial roles for many channels.", evidence_ids: ["ev-002"]}
    - {statement: "Your frontends prefer REST or GraphQL content delivery APIs managed by the vendor.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You must self-host the CMS backend or run it offline on your infrastructure.", evidence_ids: ["ev-002"]}
    - {statement: "Your budget cannot accept usage-based SaaS pricing for API calls and seats.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Contentful removes CMS operations, but the content model and APIs are a hosted vendor platform's.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:nextjs", relation: "works_with", status: "conditional", conditions: "Contentful delivery and preview APIs are commonly consumed from Next.js server components at build/request time.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:sanity", relation: "alternative_to", conditions: "Both are hosted headless content platforms with structured content APIs; Contentful and Sanity differ in modeling and query layers.", status: "conditional", evidence_ids: ["ev-001"]}
  - {target_id: "tech:strapi", relation: "alternative_to", conditions: "Contentful is a hosted headless CMS, while Strapi is a self-hostable open-source headless CMS.", status: "conditional", evidence_ids: ["ev-001"]}
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Contentful delivery tokens can be public for published content, but preview and management tokens must stay server-side and scoped."
evidence:
  - {id: "ev-001", claim: "Contentful describes its hosted headless content platform on the official Contentful site under proprietary SaaS terms; no single SPDX licence expression applies.", source_url: "https://www.contentful.com", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Contentful developer documentation covers the Content Delivery and Preview APIs, content modeling, GraphQL, and management APIs.", source_url: "https://www.contentful.com/developers/docs/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official Contentful Management API client repository documents the JavaScript library for Contentful's Management API."
    source_url: "https://github.com/contentful/contentful-management.js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact current plan tiers, API limits, and prices were not verified in this revision; check the official Contentful pricing page."
  - "Regional and compliance offerings per plan were not verified in this revision."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST", "GraphQL"]
  auth_methods: ["Content delivery tokens", "Preview tokens", "Management API tokens", "OAuth"]
---

# Contentful

## Overview
Contentful is a hosted headless CMS. Editors model and publish structured content in Contentful's web app, and applications fetch published (or preview) content through the Content Delivery API, the GraphQL Content API, or client SDKs for websites and apps.

## When to use
- Omnichannel products managed by a vendor-hosted content platform.
- Teams wanting content modeling and delivery APIs without CMS servers.

## When to avoid
- Self-hosting mandates or offline content backends.
- Very high API-call volumes without a pricing review.

## Installation and setup
Install the Contentful JavaScript SDK for browser/server apps:

```bash
npm install contentful
```

## Configuration and usage
Fetch entries with the SDK (server-side token handling recommended):

```javascript
import { createClient } from "contentful";

const client = createClient({
  space: process.env.CONTENTFUL_SPACE_ID,
  accessToken: process.env.CONTENTFUL_DELIVERY_TOKEN,
});

const entries = await client.getEntries({ content_type: "article", limit: 10 });
console.log(entries.items.map((item) => item.fields.title));
```

## Limitations and trade-offs
- The platform is proprietary SaaS: content modeling and APIs follow vendor conventions.
- Costs scale with API calls, records, and seats on paid plans.
- Editorial customization is configuration within Contentful, not your own code.

## Security and trust
- Contentful delivery tokens can be public for published content, but preview and management tokens must stay server-side and scoped.
- Keep management and preview tokens secret and server-only; restrict token scopes by environment.
- Cache delivery responses at the edge/CDN to control API-call volume.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Contentful is continuously updated SaaS; SDKs are versioned npm packages, so pin contentful and lockfile versions in your app.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Contentful describes its hosted headless content platform on the official Contentful site under proprietary SaaS terms; no single SPDX licence expression applies. | https://www.contentful.com | 2026-12-11 |
| `ev-002` | Official Contentful developer documentation covers the Content Delivery and Preview APIs, content modeling, GraphQL, and management APIs. | https://www.contentful.com/developers/docs/ | 2026-12-11 |

**Unknowns:** Exact current plan tiers, API limits, and prices were not verified in this revision; check the official Contentful pricing page. Regional and compliance offerings per plan were not verified in this revision.
