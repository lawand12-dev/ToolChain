---
schema_version: "2.0.0"
id: "tech:deno-deploy"
record_revision: 3
kind: "cloud_service"
name: "Deno Deploy"
aliases: ["Deno Deploy Classic"]
summary: "Edge and serverless hosting from Deno deploying TypeScript/JavaScript (and Wasm) workloads on Deno's global edge runtime, managed via CLI, Git integration, and dashboard."
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: ["managed-saas", "serverless", "edge-compatible", "javascript", "typescript", "cli-first"]
maintainer:
  name: "Deno"
  type: "company"
  url: "https://deno.com"
links:
  official_site: "https://deno.com/deploy"
  documentation: "https://docs.deno.com/deploy/"
  repository: null
  changelog: null
  pricing: "https://deno.com/deploy/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Freemium edge hosting with usage-based overages; Free/Pro/Builder/Enterprise monthly prices verified on the official pricing page."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002", "ev-003"]
  tiers:
    - name: "Free"
      price_usd_month: 0
      summary: "$0/month; 1M requests/month included."
    - name: "Pro"
      price_usd_month: 20
      summary: "$20/month; 5M requests/month included, then $2/M."
    - name: "Builder"
      price_usd_month: 200
      summary: "$200/month; 25M requests/month included, then $2/M."
    - name: "Enterprise"
      price_usd_month: null
      summary: "Custom pricing; contact us."
platforms: ["browser", "cloud", "edge"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted edge runtime rolls continuously; the Deno CLI is a separate open-source client, but the hosting service license is recorded as unknown. This entry covers Deno Deploy hosting, not the Deno runtime."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors:
    - major: "0"
      status: "current"
      released_at: null
fit:
  use_when:
    - statement: "You run TypeScript/JavaScript web apps, APIs, or serverless functions and want them deployed globally at the edge without operating servers."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need long-running background workers, arbitrary TCP listeners, large local disk state, or a general VM/container hosting platform."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Zero-server edge deployment with the integrated Deno runtime, traded against edge-runtime constraints (isolate execution, platform APIs, deployment model)."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:docker"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Edge functions/services replace container hosting for suitable JS/TS workloads; Docker remains the fit for arbitrary long-running processes."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:vercel"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Managed JS hosting alternative focused on the Deno runtime and its deploy CLI/Git workflow."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:deno"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Deno Deploy runs applications on the Deno runtime covered by the Deno documentation."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["api_token", "outbound_network"]
  trust_notes: "Deploy tokens can publish and modify hosted projects: scope tokens per project, prefer CI/Git-based deploys, and review environment variables and domains in the dashboard."
evidence:
  - id: "ev-001"
    claim: "Official Deno Deploy page describes edge/serverless hosting for JavaScript and TypeScript; specific current limits and prices are not pinned in this entry."
    source_url: "https://deno.com/deploy"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Deno documentation covers Deno Deploy projects, the deploy CLI, environments, domains, and runtime behaviour at the edge."
    source_url: "https://docs.deno.com/deploy/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official Deno Deploy pricing page lists Free, Pro, Builder and Enterprise plans with monthly prices and included requests (accessed 2026-12-12)."
    source_url: "https://deno.com/deploy/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-004"
    claim: "Official Deno Deploy pricing page lists Free, Pro, Builder and Enterprise plan prices for the hosted deployment platform."
    source_url: "https://deno.com/deploy/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact current tier limits, prices, regions (deploy architecture generations), and runtime constraints change; check official Deno Deploy docs before budgeting."
spec:
  service_model: "edge"
  self_hostable: false
  api_styles: ["CLI (deno deploy)", "Git integration", "dashboard"]
  auth_methods: ["api_token", "oauth2"]
  regions_summary: "Global edge network; exact current PoP/region behaviour belongs on official Deno Deploy docs"
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Application code is standard Deno/TypeScript and portable; Deploy-specific env vars, domains, cron/KV wiring need re-creation"
---

# Deno Deploy

## Overview
Deno Deploy is Deno's proprietary hosted platform for running JavaScript/TypeScript (and WebAssembly) workloads on its
global edge runtime: you deploy a project (via the Deno CLI, Git, or dashboard) and requests execute in Deno isolates
close to users, with no server to provision. It provides serverless functions/services, environment configuration,
custom domains, and integrations around the Deno runtime's standard APIs.

## When to use
- You run TypeScript/JavaScript web apps, APIs, or serverless functions and want them deployed globally at the edge without operating servers.

## When to avoid
- You need long-running background workers, arbitrary TCP listeners, large local disk state, or a general VM/container hosting platform.

## Installation and setup
Install the Deno CLI, authenticate, and deploy an entrypoint from the project directory:

```bash
deno deploy --help
deno deploy login
deno deploy --project my-app main.ts
```

## Configuration and usage
A standard Deno web server entrypoint runs unchanged; keep configuration in Deploy environment variables, never in
code:

```ts
Deno.serve((req) => new Response("Hello from Deno Deploy"));
```

## Limitations and trade-offs
- Edge isolate execution constrains long-running processes, native binaries, and arbitrary networking patterns that VMs/containers allow.
- Platform generations and features evolve (Deploy Classic vs newer Deploy); verify runtime, limits, and pricing on current official docs before committing.

## Security and trust
- Use scoped deploy tokens in CI and rotate them; anyone with a project token can deploy code that runs with project secrets.
- Review environment variables and custom domains before launch; leaked tokens or variables expose production configuration.

## Version notes
- The hosted platform is `unversioned` here and rolls continuously; the Deno CLI releases separately (semver) and is not pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Deno Deploy page describes edge/serverless hosting for JavaScript and TypeScript; specific current limits and prices are not pinned in this entry. | deno.com | 2026-12-11 |
| `ev-002` | Official Deno documentation covers Deno Deploy projects, the deploy CLI, environments, domains, and runtime behaviour at the edge. | docs.deno.com | 2026-12-11 |

**Unknowns:** Exact current tier limits, prices, regions (deploy architecture generations), and runtime constraints change; check official Deno Deploy docs before budgeting.
