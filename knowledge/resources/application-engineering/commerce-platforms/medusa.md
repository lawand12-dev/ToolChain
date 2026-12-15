---
schema_version: "2.0.0"
id: "tech:medusa"
record_revision: 2
kind: "framework"
name: "Medusa"
aliases: ["Medusa.js", "Medusa commerce"]
summary: "Open-source headless commerce platform and TypeScript framework on Node.js and PostgreSQL, exposing REST Store and Admin APIs with modules and workflows for custom logic."
primary_category: "application-engineering"
subcategory: "commerce-platforms"
tags: ["open-source", "self-hosted", "api-first", "typescript", "nodejs", "postgresql", "payments"]
maintainer: {name: "Medusa", type: "company", url: "https://medusajs.com"}
external_ids: {github_repo: "medusajs/medusa"}
links: {official_site: "https://medusajs.com", documentation: "https://docs.medusajs.com/", repository: "https://github.com/medusajs/medusa", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Open-source core under MIT; Medusa Cloud hosting and Enterprise features such as RBAC and SSO are paid, with current tiers not verified here."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Develop
      price_usd_month: 29
      summary: From $29/month; includes 600 compute hours/month, 10 GB/month data transfer, 1,000,000 edge requests/month, and 1 Cloud seat (additional usage and seats billed separately).
    - name: Launch
      price_usd_month: 99
      summary: From $99/month; includes 1,000 compute hours/month, 40 GB/month data transfer, 5,000,000 edge requests/month, 3 preview environments, and 1 Cloud seat (additional usage and seats billed separately).
    - name: Scale
      price_usd_month: 299
      summary: From $299/month; includes 2,800 compute hours/month, 100 GB/month data transfer, 10,000,000 edge requests/month, 5 preview environments, and 3 Cloud seats (additional usage and seats billed separately).
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing; tailored license, support and SLAs, with custom resource limits and enterprise features.
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Medusa core is MIT-licensed; some Enterprise Edition features are excluded from that licence as noted in official comparisons."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.24.0"
  lts: null
  tracked_majors:
    - major: '1'
      status: unknown
      released_at: "2022-08-29"
    - major: '2'
      status: current
      released_at: "2024-10-23"
fit:
  use_when:
    - {statement: "You are a TypeScript team building custom headless commerce with REST APIs, modules, and workflows on PostgreSQL.", evidence_ids: ["ev-002"]}
    - {statement: "Your store needs commerce logic customised in code rather than only theme and plugin configuration.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a fully managed SaaS storefront with no server, database, or upgrades to operate.", evidence_ids: ["ev-002"]}
    - {statement: "Your team standardises on PHP or Python commerce stacks and does not write TypeScript.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Medusa gives TypeScript-native custom commerce logic over REST APIs, but self-hosting means operating Node.js, PostgreSQL, and upgrades.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:nodejs", relation: "requires", status: "verified", conditions: "Medusa runs on Node.js and its framework is written in TypeScript.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:postgresql", relation: "requires", status: "verified", conditions: "Medusa stores commerce data in PostgreSQL.", evidence_ids: ["ev-002"]}
  - target_id: "tech:saleor"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Medusa and Saleor are both open-source headless commerce platforms; Medusa is TypeScript-first while Saleor is Python/Django."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
security:
  execution_model: "network_service"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["network_listen", "database_access", "persistent_storage"]
  trust_notes: "Medusa Admin APIs and publishable keys control commerce data: scope API keys per surface, keep secrets server-side, and patch Node.js packages."
evidence:
  - {id: "ev-001", claim: "Medusa's open-source core is distributed under the MIT License in medusajs/medusa, with RBAC and SSO as Enterprise Edition features per official Medusa comparison material.", source_url: "https://medusajs.com/kb/migrations-and-platforms/open-source-ecommerce-platforms", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Medusa documentation describes a headless commerce platform with a TypeScript framework, modules and workflows, REST Store and Admin API routes, and PostgreSQL storage.", source_url: "https://docs.medusajs.com/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official medusajs/medusa release v2.24.0 confirms latest stable version 2.24.0 published 2026-12-14.", source_url: "https://github.com/medusajs/medusa/releases/tag/v2.24.0", source_tier: "tier1_official_primary", version_scope: "2.24.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official medusajs/medusa releases page publishes the 2.x release history used for tracked majors."
    source_url: "https://github.com/medusajs/medusa/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Saleor site presents Saleor as an open-source headless commerce platform."
    source_url: "https://saleor.io/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:medusa: pricing.tiers (source: https://medusajs.com/pricing).'
    source_url: https://medusajs.com/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable Medusa patch version was not verified in this revision; check official Medusa releases."
  - "Medusa Cloud plan pricing and Enterprise Edition feature boundaries were not verified in this revision."
spec:
  domain: "headless_ecommerce_platform"
  primary_languages: ["TypeScript", "JavaScript"]
  rendering_or_execution_model: "Node.js headless commerce server with modules and workflows exposing REST Store and Admin APIs over PostgreSQL"
  install_command: "npx create-medusa-app@latest my-medusa-store"
  routing_model: "rest_store_and_admin_apis"
  deployment_targets: ["linux", "macos", "windows", "cloud"]
  built_in_capabilities: ["catalog", "cart_and_checkout", "orders", "fulfilment", "modules_and_workflows", "storefront_apis"]
  starter_cli: "create-medusa-app"
---

# Medusa

## Overview
Medusa is a headless commerce platform built in TypeScript on Node.js.
It stores commerce data in PostgreSQL.
Storefronts consume REST Store APIs while staff use Admin APIs.
Developers customise behaviour with modules and workflows inside the app.
Custom features can be exposed as REST API routes for client applications.

## When to use
- TypeScript teams building custom headless commerce backends.
- Stores needing deep logic customisation beyond plugins and themes.
- Products pairing Medusa APIs with React, Next.js, or mobile storefronts.
- See the fit evidence IDs in the frontmatter for the documented basis.

## When to avoid
- Fully managed SaaS commerce with no hosting or upgrade duties.
- PHP WordPress or Python Django shops standardised on other stacks.
- Simple stores that only need a hosted themed shopfront.
- Teams unwilling to operate PostgreSQL and Node.js services.

## Installation and setup
Scaffold a Medusa application with the official creator:

```bash
npx create-medusa-app@latest my-medusa-store
cd my-medusa-store
# configure PostgreSQL, then start the dev server per official docs
npm run dev
```

## Configuration and usage
Expose a custom REST route backed by the query graph:

```ts
import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const query = req.scope.resolve("query");
  const { data } = await query.graph({
    entity: "company",
    fields: ["id", "name"],
    filters: { name: "ACME" },
  });
  res.json({ companies: data });
}
```

Place routes in your Medusa app; storefronts call them over HTTP.

## Limitations and trade-offs
- Self-hosting means running upgrades, backups, and PostgreSQL operations.
- Some features such as RBAC and SSO sit in Enterprise Edition.
- Headless architecture leaves storefront rendering to your own frontend.
- Custom modules and workflows are code your team must maintain.

## Security and trust
- Keep secret API keys server-side; publishable keys are not secrets.
- Scope Admin API access and protect webhook endpoints with verification.
- Patch Node.js dependencies and keep PostgreSQL credentials private.
- License claims are evidenced by ev-001; product claims by ev-002.

## Version notes
- Medusa v2 is the current framework line with modules and workflows.
- Pin Medusa packages and test migrations in staging before upgrading.
- Exact latest-stable versions are not pinned where unverified; see Unknowns.
- Check official migration guides before moving major versions.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Medusa core is MIT-licensed; RBAC/SSO are Enterprise Edition. | https://medusajs.com/kb/migrations-and-platforms/open-source-ecommerce-platforms | 2026-12-11 |
| `ev-002` | Official Medusa docs cover TypeScript framework, REST APIs, and PostgreSQL. | https://docs.medusajs.com/ | 2026-12-11 |

**Unknowns:** Exact latest stable Medusa patch version was not verified in this revision; check official Medusa releases. Medusa Cloud plan pricing and Enterprise Edition feature boundaries were not verified in this revision.
