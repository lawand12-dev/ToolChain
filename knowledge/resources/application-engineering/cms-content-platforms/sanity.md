---
schema_version: "2.0.0"
id: "tech:sanity"
record_revision: 2
kind: "cloud_service"
name: "Sanity"
aliases: []
summary: "Hosted headless content platform with a structured content lake, GROQ queries, real-time collaboration, and a customizable Studio editor."
primary_category: "application-engineering"
subcategory: "cms-content-platforms"
tags: ["managed-saas", "api-first", "javascript", "typescript", "free-tier"]
maintainer: {name: "Sanity", type: "company", url: "https://www.sanity.io"}
external_ids: {github_repo: "sanity-io/sanity"}
links: {official_site: "https://www.sanity.io", documentation: "https://www.sanity.io/docs", repository: "https://github.com/sanity-io/sanity", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Hosted platform with a free tier and paid usage-based plans; current tiers and limits were not verified in this record."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: $0 forever; includes up to 20 user seats, 2 public-only datasets, 2 permission roles, and 10k documents.
    - name: Growth
      price_usd_month: 15
      summary: $15 per seat per month; up to 50 seats, 5 roles, 2 private or public datasets, 25k documents, and pay-as-you-go for higher usage.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing; custom number of seats, roles, datasets, usage quota, and historical retention.
platforms: ["cloud", "browser"]
languages: ["TypeScript", "JavaScript"]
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
  latest_stable: 7.0.0
  lts: null
  tracked_majors:
  - major: "7"
    status: "current"
    released_at: null
fit:
  use_when:
    - {statement: "You want hosted structured content with GROQ queries, live preview, and a React-based Studio you can customize.", evidence_ids: ["ev-002"]}
    - {statement: "Your frontend teams want content APIs plus real-time collaboration without operating a CMS server.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You must self-host the content backend on your own infrastructure.", evidence_ids: ["ev-002"]}
    - {statement: "Your editors need a fixed, non-configurable admin rather than a code-built Studio.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Sanity removes CMS operations, but content lives in a hosted content lake with vendor-specific GROQ querying.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:nextjs", relation: "works_with", status: "conditional", conditions: "Sanity client and Studio packages are commonly embedded in Next.js applications for content retrieval and preview.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:strapi", relation: "alternative_to", status: "conditional", conditions: "Both are headless content platforms with APIs and studios; Sanity provides a hosted content lake and GROQ while Strapi is a self-hosted Node.js CMS.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:contentful", relation: "alternative_to", status: "conditional", conditions: "Both are hosted headless CMS platforms; Sanity uses GROQ and a real-time content lake while Contentful uses its REST and GraphQL content APIs.", evidence_ids: ["ev-002"]}
security:
  execution_model: "network_service"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Sanity API tokens with write access must stay server-side: use scoped tokens, viewer tokens for client reads, and least-privilege Studio roles."
evidence:
  - {id: "ev-001", claim: "Sanity describes its hosted content platform on the official Sanity site; the hosted service is proprietary, so no single SPDX licence expression applies to it.", source_url: "https://www.sanity.io", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Sanity documentation covers the content lake, GROQ, datasets, the Studio, client libraries, and real-time listeners.", source_url: "https://www.sanity.io/docs", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official sanity-io/sanity LICENSE file states the MIT license terms.", "source_url": "https://raw.githubusercontent.com/sanity-io/sanity/HEAD/LICENSE", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-15"}
  - id: "ev-004"
    claim: "Official sanity-io/sanity release v7.0.0 confirms Sanity version 7.0.0."
    source_url: "https://github.com/sanity-io/sanity/releases/tag/v7.0.0"
    source_tier: "tier1_official_primary"
    version_scope: "7.0.0"
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:sanity: pricing.tiers (source: https://www.sanity.io/pricing).'
    source_url: https://www.sanity.io/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact current free-tier and paid plan limits were not verified in this revision; check the official Sanity pricing page."
  - "The MIT-licensed sanity Studio repository terms do not describe the hosted content platform licence."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST", "GROQ over HTTP", "Realtime listeners"]
  auth_methods: ["OAuth", "SAML SSO", "Scoped API tokens"]
---

# Sanity

## Overview
Sanity is a hosted headless content platform. Content is stored as structured documents in a content lake, queried with GROQ, edited in the customizable React-based Sanity Studio (deployed or embedded), and delivered to frontends through client libraries and APIs.

## When to use
- Headless sites and apps needing structured content, preview, and collaboration.
- Frontends that benefit from GROQ's document shaping over fixed REST endpoints.

## When to avoid
- Self-host-only requirements or data-residency constraints the hosted plan cannot meet.
- Simple fixed-schema content where a lighter CMS suffices.

## Installation and setup
Scaffold a Studio and install the client library:

```bash
npm create sanity@latest -- --template clean
npm install @sanity/client
```

## Configuration and usage
Query documents with the Sanity client using GROQ:

```typescript
import { createClient } from "@sanity/client";

const client = createClient({
  projectId: process.env.SANITY_PROJECT_ID ?? "",
  dataset: "production",
  apiVersion: "2024-01-01",
  useCdn: true,
});

const posts = await client.fetch(`*[_type == "post" && defined(slug.current)]{
  title, slug
}`);
```

## Limitations and trade-offs
- Content and queries are tied to Sanity's hosted platform and GROQ language.
- Studio customization is code your team maintains and deploys.
- Usage-based pricing grows with API requests, bandwidth, and seats.

## Security and trust
- Sanity API tokens with write access must stay server-side: use scoped tokens, viewer tokens for client reads, and least-privilege Studio roles.
- Use a read-only/viewer token for browser clients and keep write tokens only on trusted servers.
- Review CORS origins for the Studio and client apps; rotate tokens after staff changes.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Sanity is a continuously updated hosted service; client and Studio package versions are pinned in your app and upgraded with npm.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Sanity describes its hosted content platform on the official Sanity site; the hosted service is proprietary, so no single SPDX licence expression applies to it. | https://www.sanity.io | 2026-12-11 |
| `ev-002` | Official Sanity documentation covers the content lake, GROQ, datasets, the Studio, client libraries, and real-time listeners. | https://www.sanity.io/docs | 2026-12-11 |

**Unknowns:** Exact current free-tier and paid plan limits were not verified in this revision; check the official Sanity pricing page. The MIT-licensed sanity Studio repository terms do not describe the hosted content platform licence.
