---
schema_version: "2.0.0"
id: "tech:builder"
record_revision: 2
kind: "cloud_service"
name: "Builder.io"
aliases: ["Builder"]
summary: "Managed visual CMS and page builder that lets marketing teams compose responsive pages from components and delivers content to any frontend via APIs."
primary_category: "application-engineering"
subcategory: "cms-content-platforms"
tags: ["managed-saas", "api-first", "frontend", "components"]
maintainer: {name: "Builder.io", type: "company", url: "https://www.builder.io"}
links: {official_site: "https://www.builder.io", documentation: "https://www.builder.io/c/docs", repository: "https://github.com/builderio/builder", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Hosted plans include a free tier; current limits and pricing were not verified in this revision."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: $0 per user/month; 1 user included (up to 5), 60 credits/month (15/day max), 1 design system.
    - name: Pro
      price_usd_month: 24
      summary: $24 per user/month; 1 user included (up to 5), 500 monthly credits, up to 3 design systems.
    - name: Team
      price_usd_month: 40
      summary: $40 per user/month; 1 user included (up to 20), 500 monthly credits, up to 3 design systems.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing; custom user seats and credits, unlimited design systems.
platforms: ["cloud", "browser"]
software_status:
  state: "active"
  replaced_by: null
  note: "Builder.io is a continuously updated managed SaaS; features and pricing change by plan."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "Marketing teams need a visual editor to compose and publish pages from registered frontend components without developer tickets.", evidence_ids: ["ev-002"]}
    - {statement: "You want hosted content delivery to an existing React, Vue, or other frontend through SDKs and APIs.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You require self-hosting or full control of the content database inside your own infrastructure.", evidence_ids: ["ev-002"]}
    - {statement: "Your content model needs a developer-defined headless CMS schema rather than visual page composition.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Builder removes hosting operations and speeds page publishing, but content, previews, and editor behaviour are governed by the vendor tenant and plan.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:react", relation: "works_with", status: "conditional", conditions: "Builder content can be rendered inside React components registered from your codebase via Builder SDKs.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:nextjs", relation: "works_with", status: "conditional", conditions: "Builder pages and components can be integrated into Next.js applications through its SDKs.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:strapi", relation: "alternative_to", status: "conditional", conditions: "Strapi is a self-hosted headless CMS with an admin panel; Builder is a managed visual page builder.", evidence_ids: ["ev-002"]}
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access_to_builder_tenant", "api_key"]
  trust_notes: "Scope Builder API keys minimally, restrict tenant admins with SSO/MFA where available, and review published content and custom components for unsafe code."
evidence:
  - {id: "ev-001", claim: "Builder.io presents Builder on builder.io as its managed visual CMS and page-building platform.", source_url: "https://www.builder.io", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Builder documentation covers the visual editor, registered components, SDKs, content APIs, and publishing workflows.", source_url: "https://www.builder.io/c/docs", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official Builder pricing page lists plans for Builder's managed visual CMS and page-building platform."
    source_url: "https://www.builder.io/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official Builder pricing page lists subscription plans for its managed visual builder and CMS."
    source_url: "https://www.builder.io/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact/latest version does not apply to the hosted service; SDK versions were not pinned in this revision."
  - "Builder pricing, seat limits, bandwidth, and plan-gated features were not verified in this revision."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST", "GraphQL", "Visual editor API", "Client SDKs"]
  auth_methods: ["api_key", "OAuth"]
---

# Builder.io

## Overview
Builder.io is a managed visual CMS where non-developers compose responsive pages in a drag-and-drop editor from components registered by developers. Content is delivered to any frontend through Builder APIs and SDKs, while hosting, preview, and publishing operations are vendor-managed.

## When to use
- Marketing pages and landing pages that need frequent visual publishing.
- Existing React or Next.js apps that want editor-composed sections from real components.
- See the fit evidence IDs in the frontmatter for the documented basis of these conditions.

## When to avoid
- Self-hosted content backends or offline content operations.
- Pure headless content modelling better served by a headless CMS schema.

## Installation and setup
Create a Builder space, register your components, then install an SDK in your frontend:

```bash
npm install @builder.io/react
```

## Configuration and usage
Render Builder content fetched for a URL or model (token and model from your Builder space):

```tsx
import { RenderBuilderContent } from "@builder.io/sdk-react";

export default function Page({ content }: { content: any }) {
  return <RenderBuilderContent content={content} model="page" />;
}
```

## Limitations and trade-offs
- Content portability depends on Builder models and registered component mappings.
- Per-seat and usage pricing can dominate cost for large editorial teams.
- Visual composition still needs component discipline to stay responsive and accessible.

## Security and trust
- Scope Builder API keys minimally, restrict tenant admins with SSO/MFA where available, and review published content and custom components for unsafe code.
- Keep private keys server-side and treat editor-published content as untrusted for injection.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Builder is a continuously updated SaaS with versioned SDKs; pin SDK versions and follow Builder release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Builder.io presents Builder on builder.io as its managed visual CMS and page-building platform. | https://www.builder.io | 2026-12-11 |
| `ev-002` | Official Builder documentation covers the visual editor, registered components, SDKs, content APIs, and publishing workflows. | https://www.builder.io/c/docs | 2026-12-11 |

**Unknowns:** Exact/latest version does not apply to the hosted service; SDK versions were not pinned in this revision. Builder pricing, seat limits, bandwidth, and plan-gated features were not verified in this revision.
