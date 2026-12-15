---
schema_version: "2.0.0"
id: "tech:netlify"
record_revision: 3
kind: "cloud_service"
name: "Netlify"
aliases: []
summary: "Managed hosting platform for static sites, Jamstack backends, edge and serverless functions, and Git-connected preview deployments with a CLI."
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: ["managed-saas", "free-tier", "edge-compatible", "serverless", "ci-cd", "static-site"]
maintainer:
  name: "Netlify"
  type: "company"
  url: "https://www.netlify.com"
external_ids:
  github_repo: "netlify/cli"
links:
  official_site: "https://www.netlify.com"
  documentation: "https://docs.netlify.com"
  repository: "https://github.com/netlify/cli"
  changelog: null
  pricing: "https://www.netlify.com/pricing"
  security_advisories: null
license:
  spdx: "MIT"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Credit-based plans with free and metered usage; Free/Personal/Pro/Enterprise plan prices verified on the official pricing page."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002", "ev-004"]
  tiers:
    - name: "Free"
      price_usd_month: 0
      summary: "$0 forever; 300-credit limit."
    - name: "Personal"
      price_usd_month: 9
      summary: "$9/month; 1,000 credits."
    - name: "Pro"
      price_usd_month: 20
      summary: "$20/month with unlimited members; 3,000 credits."
    - name: "Enterprise"
      price_usd_month: null
      summary: "Custom pricing; contact sales."
platforms: ["linux", "macos", "windows", "browser", "cloud", "edge"]
languages: ["JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted platform continuously updated; the Netlify CLI client is open source but the hosting service is proprietary."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: 27.29.0
  lts: null
  tracked_majors:
  - major: "27"
    status: "current"
    released_at: null
fit:
  use_when:
    - statement: "You deploy a static site, SPA, or Jamstack app and want Git-connected production and preview deployments plus edge/serverless functions."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your workload is a long-running stateful backend or custom-daemon service that does not fit Netlify's build and function model."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Zero-ops Git deployments and a global CDN, traded against platform-specific build/function limits and hosted-service coupling."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:vercel"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are Git-connected web hosting platforms; Netlify centres on static/Jamstack sites and functions, Vercel on framework deployments."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:cloudflare-pages"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are Git-connected static hosting platforms with functions; Netlify centers on Jamstack builds while Cloudflare Pages deploys to the Cloudflare edge network."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:github-actions"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Netlify deployments are triggered by Git repository changes and can be integrated into GitHub-based delivery workflows."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["api_token", "git_repository_access", "outbound_network"]
  trust_notes: "Netlify auth tokens can deploy and change site settings: scope them per site/team, keep them in CI secrets, and review redirects and function code that may expose internal paths."
evidence:
  - id: "ev-001"
    claim: "Official Netlify site describes its web hosting platform; specific current plan pricing is not pinned in this entry."
    source_url: "https://www.netlify.com"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Netlify documentation covers Git deployments, build configuration, functions, edge functions, and the CLI."
    source_url: "https://docs.netlify.com"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official netlify/cli LICENSE file states the MIT license terms."
    source_url: "https://raw.githubusercontent.com/netlify/cli/HEAD/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official Netlify pricing page lists Free, Personal, Pro and Enterprise plans with monthly prices and usage credits (accessed 2026-12-12)."
    source_url: "https://www.netlify.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-005"
    claim: "Official netlify/cli release v27.29.0 confirms Netlify CLI version 27.29.0."
    source_url: "https://github.com/netlify/cli/releases/tag/v27.29.0"
    source_tier: "tier1_official_primary"
    version_scope: "27.29.0"
    observed_at: "2026-12-15"
unknowns:
  - "Exact current pricing, build-minute allowances, and function limits change by plan; check official Netlify pricing docs before budgeting."
spec:
  service_model: "paas"
  self_hostable: false
  api_styles: ["REST", "CLI", "Git deployments"]
  auth_methods: ["api_token", "oauth2", "sso"]
  regions_summary: "Global CDN and edge network operated by Netlify"
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Static output and Git source are portable; Netlify-specific functions, redirects, and form handling need migration work"
---

# Netlify

## Overview
Netlify is a proprietary managed hosting platform built around Git-connected builds: every push produces a production or preview deployment served from a global CDN, with serverless and edge functions attached to the same project. `netlify.toml` declares build commands, publishing, redirects, and headers, and the open-source Netlify CLI mirrors dashboard workflows locally and in CI.

## When to use
- You deploy a static site, SPA, or Jamstack app and want Git-connected production and preview deployments plus edge/serverless functions.

## When to avoid
- Your workload is a long-running stateful backend or custom-daemon service that does not fit Netlify's build and function model.

## Installation and setup
Link the repository once with `netlify init`; subsequent Git pushes deploy automatically. Use `netlify deploy --preview` for a shareable non-production URL.

```bash
npm install -g netlify-cli
netlify login
netlify init
netlify deploy --prod
```

## Configuration and usage
Build settings, redirects, and headers live in `netlify.toml`; keep secrets in Netlify environment variables, never in committed config:

```bash
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/api/*"
  to = "https://example.com/:splat"
  status = 200
```

## Limitations and trade-offs
- Function duration, payload, and build limits shape backend design; long-running jobs need a separate worker service.
- Preview and production pipelines depend on Netlify build infrastructure and Git integrations, not offline/air-gapped builds.

## Security and trust
- Scope access tokens to the owning site/team and store them only in CI secret stores.
- Review `[[redirects]]` and headers in pull requests; careless rules can leak internal paths or weaken security headers.

## Version notes
- Hosted platform rolls continuously and is `unversioned` here; CLI releases are not pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Netlify site describes its web hosting platform; specific current plan pricing is not pinned in this entry. | www.netlify.com | 2026-12-11 |
| `ev-002` | Official Netlify documentation covers Git deployments, build configuration, functions, edge functions, and the CLI. | docs.netlify.com | 2026-12-11 |

**Unknowns:** Exact current pricing, build-minute allowances, and function limits change by plan; check official Netlify pricing docs before budgeting.
