---
schema_version: "2.0.0"
id: "tech:cloudflare-pages"
record_revision: 2
kind: "cloud_service"
name: "Cloudflare Pages"
aliases: ["Pages", "Cloudflare Pages"]
summary: "Hosted platform for deploying static sites and front-end applications from Git, with automatic preview deployments, custom domains and delivery on Cloudflare's network."
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: ["managed-saas", "free-tier", "static-site", "ci-cd", "frontend", "api-first"]
maintainer: {name: "Cloudflare, Inc.", type: "company", url: "https://pages.cloudflare.com/"}
external_ids: {}
links: {official_site: "https://pages.cloudflare.com/", documentation: "https://developers.cloudflare.com/pages/", repository: null, changelog: null, pricing: null, security_advisories: null}
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Hosted service with a free tier; exact current limits and paid-plan prices were not pinned in this record."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Free tier with basic Pages features and limited usage limits.
    - name: Pro
      price_usd_month: 25
      summary: Pro tier at $25 per month (billed monthly) offering enhanced Pages performance and higher limits.
    - name: Business
      price_usd_month: 250
      summary: Business tier at $250 per month (billed monthly) providing enterprise-grade Pages capabilities and priority support.
platforms: ["cloud", "browser"]
languages: ["JavaScript", "TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Rolling hosted platform; builds are configured per project in the dashboard or via the API/Wrangler."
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
    - {statement: "You deploy a static site or front-end app from a Git repository and want preview deployments per branch or pull request.", evidence_ids: ["ev-001"]}
    - {statement: "You want Pages Functions on the Workers runtime alongside static assets without running your own server.", evidence_ids: ["ev-001", "ev-002"]}
  avoid_when:
    - {statement: "You need a long-running server, containers or stateful backends instead of static assets plus edge functions.", evidence_ids: ["ev-001"]}
    - {statement: "You require a fully self-hosted deployment outside Cloudflare's hosted network.", evidence_ids: ["ev-001"]}
  tradeoffs:
    - {statement: "Zero-server Git deploys and global edge delivery traded against Cloudflare-specific build settings, bindings and Functions APIs.", evidence_ids: ["ev-001"]}
relationships:
  - {target_id: "tech:cloudflare-workers", relation: "works_with", status: "verified", conditions: "Pages Functions run on the Workers runtime, so bindings and Web Standards APIs follow Workers semantics.", evidence_ids: ["ev-001"]}
  - {target_id: "tech:vercel", relation: "alternative_to", status: "conditional", conditions: "Both host front-end deployments from Git; Pages pairs tightly with Cloudflare Workers, R2 and D1 bindings.", evidence_ids: ["ev-001"]}
  - {target_id: "tech:netlify", relation: "alternative_to", status: "conditional", conditions: "Cloudflare Pages and Netlify both host front-end deployments from Git repositories with preview deployments.", evidence_ids: ["ev-001"]}
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["cloudflare_api_token", "git_repository_access"]
  trust_notes: "Scope Cloudflare API tokens to the Pages project, keep build variables secret-free, and review Git-provider permissions."
evidence:
  - {id: "ev-001", claim: "Official Cloudflare Pages documentation covers deploying front-end applications from Git, preview deployments, custom domains and Pages Functions.", source_url: "https://developers.cloudflare.com/pages/", source_tier: "tier1_official_primary", version_scope: "rolling", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Pages site describes Pages as a platform for building and deploying front-end applications on the Cloudflare network.", source_url: "https://pages.cloudflare.com/", source_tier: "tier1_official_primary", version_scope: "rolling", observed_at: "2026-12-11"}
  - id: ev-003
    claim: 'Staging draft evidence: context draft applied to tech:cloudflare-pages: pricing.tiers (source: https://www.cloudflare.com/plans/).'
    source_url: https://www.cloudflare.com/plans/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: "ev-004"
    claim: "Official Cloudflare Pages page describes Cloudflare Pages as a platform for building and deploying front-end applications."
    source_url: "https://www.cloudflare.com/products/pages/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: versions.scheme set to unversioned; no product version numbering found (source: https://developers.cloudflare.com/pages/platform/changelog/). Pages changelog entries are dated features only: ''2025-04-18'', ''2024-10-24 Updating Bun versi…'
    source_url: https://developers.cloudflare.com/pages/platform/changelog/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Latest stable release is not pinned for this rolling hosted service (null); build images and limits change without a version number."
  - "Exact free-tier limits and paid-plan pricing were not pinned in this revision; confirm on the live pricing page before budgeting."
spec:
  service_model: "paas"
  self_hostable: false
  api_styles: ["REST API", "Git integration", "Wrangler CLI"]
  auth_methods: ["api_token", "oauth2"]
  regions_summary: "Global Cloudflare edge network"
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Static build output is portable; project build settings and Pages Functions bindings are Cloudflare-specific."
---

# Cloudflare Pages

## Overview
Cloudflare Pages is a hosted platform for deploying static sites and front-end applications directly from a Git repository. It builds the project, serves it from Cloudflare's global network, and creates preview deployments for branches and pull requests. Pages Functions add Workers-runtime endpoints alongside the static assets when a deployment needs a small amount of server logic.

## When to use
- You deploy a static site or front-end app from a Git repository and want preview deployments per branch or pull request.
- You want Pages Functions on the Workers runtime alongside static assets without running your own server.

## When to avoid
- You need a long-running server, containers or stateful backends instead of static assets plus edge functions.
- You require a fully self-hosted deployment outside Cloudflare's hosted network.

## Installation and setup
Pages is hosted, so there is nothing to self-install. Create a project by connecting a Git repository in the dashboard, or deploy a built folder with Wrangler:

```bash
npm install -D wrangler
npx wrangler login
npm run build
npx wrangler pages deploy ./dist --project-name my-site
```

Set the build command and output directory to match your framework in the project settings.

## Configuration and usage
A minimal Pages Function endpoint in the `functions/` directory:

```typescript
// functions/api/health.ts
export const onRequestGet = async () => {
  return Response.json({ ok: true });
};
```

Deploy with `npx wrangler pages deploy ./dist` and attach a custom domain in the project settings. Keep secrets in Pages environment variables, never in the repository.

## Limitations and trade-offs
- Zero-server Git deploys and global edge delivery traded against Cloudflare-specific build settings, bindings and Functions APIs.
- Build time, request and function limits on hosted plans constrain very heavy builds or APIs.
- Leaving Pages means re-creating preview plumbing, redirects and function bindings elsewhere.

## Security and trust
- Scope Cloudflare API tokens to the single Pages project and role the deployment workflow actually needs.
- Grant the Git provider connection only the repositories Pages must build.
- Keep secrets in Pages environment variables; never commit them to the repository or build logs.

## Version notes
- Pages is a rolling hosted service with no pinned latest_stable in this record (null per policy); pin framework and Wrangler versions in your repository for reproducible builds.
- Re-check free-tier limits and pricing on the live Cloudflare pages before budgeting.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Pages docs: Git deploys, previews, Functions | developers.cloudflare.com/pages | 2026-12-11 |
| `ev-002` | Official Pages product site | pages.cloudflare.com | 2026-12-11 |

**Unknowns:** Latest stable release is not pinned for this rolling hosted service (null); build images and limits change without a version number. Exact free-tier limits and paid-plan pricing were not pinned in this revision; confirm on the live pricing page before budgeting.
