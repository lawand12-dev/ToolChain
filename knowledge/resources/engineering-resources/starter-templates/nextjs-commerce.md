---
schema_version: "2.0.0"
id: "resource:nextjs-commerce"
record_revision: 2
kind: "engineering_resource"
name: "Next.js Commerce template"
aliases: ["Next.js Commerce", "vercel/commerce"]
summary: "Archived official Vercel Next.js Commerce starter template (vercel/commerce): a headless Shopify storefront on Next.js App Router, retained for existing projects and superseded by vercel/shop."
primary_category: "engineering-resources"
subcategory: "starter-templates"
tags: ["starter-template", "nextjs", "react", "typescript", "ssr", "rsc", "frontend"]
maintainer:
  name: "Vercel"
  type: "company"
  url: "https://vercel.com"
external_ids:
  github_repo: "vercel/commerce"
links:
  official_site: null
  documentation: "https://github.com/vercel/commerce/blob/main/README.md"
  repository: "https://github.com/vercel/commerce"
  changelog: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed official Vercel template repository; the underlying Shopify storefront service is billed by Shopify."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "archived"
  replaced_by: null
  note: "Repository archived and template deprecated per README; development moved to vercel/shop — prefer the successor for new storefronts."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1"
  tracked_majors:
    - major: '1'
      status: current
      released_at: "2023-04-18"
fit:
  use_when:
    - {statement: "You maintain or fork an existing Next.js Commerce storefront built from the archived vercel/commerce template.", evidence_ids: ["ev-001", "ev-002"]}
    - {statement: "You study App Router commerce patterns (React Server Components, Server Actions, Suspense) in a complete storefront example.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You start a new storefront; the README states the template is deprecated and development moved to vercel/shop.", evidence_ids: ["ev-001"]}
    - {statement: "You need a non-Shopify commerce backend without rewiring the template data layer; Next.js Commerce is built around a headless Shopify storefront.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Complete opinionated commerce example on current App Router patterns, traded against an archived, unmaintained upstream and Shopify-specific wiring.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:nextjs", relation: "requires", conditions: "Next.js Commerce is a Next.js App Router storefront template using React Server Components and Server Actions.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:react", relation: "works_with", conditions: "The template builds its storefront UI with React Server Components, Suspense, and useOptimistic.", status: "verified", evidence_ids: ["ev-002"]}
  - target_id: "tech:shopify"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "This template Shopify provider implementation targets Shopify stores per the official README."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_write", "outbound_network"]
  trust_notes: "Archived template: audit dependencies before extending it, and supply Shopify/Vercel credentials only via environment variables (for example vercel env pull), never committed files."
evidence:
  - {id: "ev-001", claim: "The official vercel/commerce repository states it is archived and the template deprecated, with development moved to vercel/shop; the repository is MIT-licensed.", source_url: "https://github.com/vercel/commerce", source_tier: "tier1_official_primary", version_scope: "archived", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The Next.js Commerce README describes a template using React Server Components, Server Actions, Suspense, and useOptimistic, run locally after linking Vercel and pulling environment variables.", source_url: "https://github.com/vercel/commerce/blob/main/README.md", source_tier: "tier1_official_primary", version_scope: "archived", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 1 confirmed via Official vercel/commerce GitHub releases: /releases/latest redirects to the sole release tag 'v1' (archived template; ls-remote shows v1 is the only tag). (accessed 2026-12-12).", "source_url": "https://github.com/vercel/commerce/releases/tag/v1", "source_tier": "tier1_official_primary", "version_scope": "1", "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official vercel/commerce releases page publishes the template versioned releases."
    source_url: "https://github.com/vercel/commerce/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Next.js Commerce README lists Shopify as this repository commerce provider (Providers: Shopify, this repository)."
    source_url: "https://github.com/vercel/commerce/blob/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact dependency and environment-variable set must be taken from the archived commit you fork; upstream no longer updates the template."
  - "Migration path to the successor vercel/shop template was not pinned for this record; follow the archived README pointer for new storefronts."
spec:
  resource_subtype: "starter_template"
  format: "Headless commerce starter template repository (Next.js App Router storefront, cloned or forked rather than npm-scaffolded)"
  intended_audience: "Next.js e-commerce engineers maintaining existing Next.js Commerce storefronts"
  standard_body: "Vercel"
---

# Next.js Commerce template
## Overview
Next.js Commerce is Vercel's official starter template for a headless e-commerce storefront built with Next.js App Router and Shopify. It demonstrates current App Router patterns — React Server Components, Server Actions, Suspense, and `useOptimistic` — in a complete storefront rather than a minimal scaffold. The vercel/commerce repository is now archived and the template is deprecated: development moved to vercel/shop, Vercel's Shopify storefront built with Next.js. This record is retained honestly for existing projects forked from the template, not as a recommendation for new storefronts.

## When to use
- You maintain or fork an existing Next.js Commerce storefront built from the archived vercel/commerce template.
- You study App Router commerce patterns (React Server Components, Server Actions, Suspense) in a complete storefront example.

## When to avoid
- You start a new storefront; the README states the template is deprecated and development moved to vercel/shop.
- You need a non-Shopify commerce backend without rewiring the template data layer; Next.js Commerce is built around a headless Shopify storefront.

## Installation and setup
Clone or fork the archived template, install dependencies, then link Vercel and pull environment variables as the README documents:

```bash
git clone https://github.com/vercel/commerce.git
cd commerce
npm install
vercel link
vercel env pull
```

Pin the exact archived commit you fork; the upstream repository receives no further updates.

## Configuration and usage
Configure the Shopify storefront connection through the template's environment variables (pulled into your local env file via Vercel), and confirm exact variable names in the archived README/env example for your pinned commit:

```text
.env.local   Shopify/Vercel values pulled with `vercel env pull` — never commit real tokens
app/         App Router storefront routes and layouts from the template
lib/         commerce data-layer wiring you adapt to your store
```

## Limitations and trade-offs
- Archived upstream: no security or dependency updates, so forked projects own the template's ongoing maintenance.
- Complete opinionated commerce example on current App Router patterns, traded against Shopify-specific wiring throughout; successor features land in vercel/shop.

## Security and trust
- Archived template: audit dependencies and the lockfile before extending it, and plan migration to the successor for production use.
- Supply Shopify/Vercel credentials only via environment variables (for example `vercel env pull`); never commit tokens.
- Review Server Actions and webhook handling in the template before exposing a forked storefront to real traffic.

## Version notes
- No numbered latest_stable release is recorded; pin the archived commit you fork.
- Repository archived and template deprecated per README; development moved to vercel/shop. Template code is MIT-licensed; Shopify itself is a paid third-party platform.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official repository archived/deprecated, moved to vercel/shop, MIT | github.com | 2026-12-11 |
| `ev-002` | README: RSC/Server Actions template, Vercel env setup | github.com | 2026-12-11 |

**Unknowns:** Exact dependency and environment-variable set must be taken from the archived commit you fork; upstream no longer updates the template. Migration path to the successor vercel/shop template was not pinned for this record; follow the archived README pointer for new storefronts.
