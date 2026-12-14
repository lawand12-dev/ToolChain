---
schema_version: "2.0.0"
id: "tech:convex"
record_revision: 1
kind: "framework"
name: "Convex"
aliases: []
summary: "Hosted reactive backend platform combining a typed document database, server functions, scheduled jobs, auth, and file storage with realtime subscriptions."
primary_category: "application-engineering"
subcategory: "fullstack-frameworks"
tags: ["managed-saas", "baas", "fullstack", "serverless", "typescript", "react", "api-first"]
maintainer: {name: "Convex", type: "company", url: "https://www.convex.dev"}
links: {official_site: "https://www.convex.dev", documentation: "https://docs.convex.dev", repository: null, changelog: null, pricing: "https://www.convex.dev/pricing", security_advisories: null}
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Hosted Convex pricing is usage based; current plan limits, rates, and entitlements were not verified in this record."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Free & Starter
      price_usd_month: 0
      summary: '$0/month base (1-6 developers): Free hard-capped tier or Starter pay-as-you-go; incl. 1M function calls, 0.5 GB DB + 1 GB file storage, 20 GB-hours action compute, text/vector search, auth'
    - name: Professional
      price_usd_month: 25
      summary: '$25/developer/month (1-20 developers): all Free & Starter plus log streaming, exception reporting, daily backups, custom domains, email support; 25M function calls + larger included resources'
    - name: Business & Enterprise
      price_usd_month: 2500
      summary: '$2,500/month monthly minimum (50+ developers): all Professional plus SAML/SSO, service SLAs, dedicated deployments, custom MSA, volume pricing, Slack Connect + enterprise support'
platforms: ["cloud", "browser"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Convex is a continuously updated hosted platform; APIs, limits, and plans change by product surface."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: 1.51.2
  lts: null
  tracked_majors: []
fit:
  use_when:
    - {statement: "Building realtime full-stack apps that need reactive queries, mutations, auth, file storage, and scheduled jobs without operating a database or API server.", evidence_ids: ["ev-002"]}
    - {statement: "TypeScript products where live-updating client data and server functions should be defined in one typed codebase.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Applications that require self-hosted or air-gapped database operation under your own infrastructure.", evidence_ids: ["ev-002"]}
    - {statement: "Products whose portability requirements forbid a proprietary hosted data/service platform.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Convex removes backend operations and adds realtime sync, traded against proprietary hosted lock-in and usage-based pricing.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:supabase", relation: "alternative_to", status: "conditional", conditions: "Supabase provides PostgreSQL, auth, storage, and realtime on open Postgres; Convex provides a proprietary reactive document database with TypeScript server functions.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:firebase", relation: "alternative_to", status: "conditional", conditions: "Firebase provides hosted auth, Firestore, and cloud functions; Convex provides a reactive document database with typed server functions and subscriptions.", evidence_ids: ["ev-002"]}
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access_to_convex", "convex_deploy_key"]
  trust_notes: "Keep Convex deploy keys server-side, validate all function arguments, enforce auth checks inside queries/mutations, and never expose admin deploy credentials to browser code."
evidence:
  - {id: "ev-001", claim: "Convex presents Convex at convex.dev as its hosted reactive backend platform; the hosted service is proprietary, so no SPDX identifier is claimed in this record.", source_url: "https://www.convex.dev", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Convex documentation covers the database, schema and indexes, queries/mutations/actions, scheduling, auth, file storage, and deployment workflow.", source_url: "https://docs.convex.dev", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:convex: pricing.tiers (source: https://www.convex.dev/pricing).'
    source_url: https://www.convex.dev/pricing
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:convex: versions.latest_stable (source: https://registry.npmjs.org/convex).'
    source_url: https://registry.npmjs.org/convex
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact client/library latest patch version was not verified in this revision; check official Convex releases."
  - "Convex pricing per plan, usage limits, regions, and compliance certifications were not verified here."
spec:
  domain: "fullstack"
  primary_languages: ["TypeScript"]
  rendering_or_execution_model: "Hosted reactive database with TypeScript server functions and realtime subscriptions"
  install_command: "npm install convex"
  routing_model: null
  deployment_targets: ["cloud"]
  built_in_capabilities: ["reactive_database", "server_functions", "realtime_subscriptions", "authentication", "file_storage", "scheduled_jobs"]
  starter_cli: "npx convex dev"
---

# Convex

## Overview
Convex is a hosted backend platform for full-stack TypeScript applications. Developers define a document schema, queries, mutations, and actions that run on Convex; clients subscribe to reactive queries, and Convex handles storage, sync, auth integration, file storage, and scheduled jobs in its cloud.

## When to use
- Realtime collaborative or live-data apps in TypeScript.
- Teams wanting a hosted backend instead of operating database plus API tiers.

## When to avoid
- Self-hosted/air-gapped data-plane requirements.
- Portable SQL-first architectures that must keep data in PostgreSQL.

## Installation and setup
Install the Convex client/CLI package and connect a project with the Convex CLI:
```bash
npm install convex
npx convex dev
```

## Configuration and usage
Define a reactive query in TypeScript:

```typescript
import { query } from "./_generated/server";

export const listTasks = query({
  handler: async (ctx) => {
    return await ctx.db.query("tasks").collect();
  },
});
```

## Limitations and trade-offs
- Proprietary hosted data model creates migration cost versus Postgres-backed backends.
- Usage-based pricing and platform limits must be modeled for production traffic.
- Server functions and subscriptions need careful auth checks on every query.

## Security and trust
- Validate arguments in every public query/mutation and check identity in ctx.auth.
- Keep deploy keys in server/CI secret stores; browser code gets only public client config.
- License status is unknown in SPDX terms (see ev-001); product claims are evidenced by ev-002.

## Version notes
- Convex is continuously updated SaaS with versioned client libraries; pin the convex npm package and follow deployment/API changelogs.
- Exact library majors are not pinned where unverified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Convex presents Convex at convex.dev as its hosted reactive backend platform; the hosted service is proprietary, so no SPDX identifier is claimed in this record. | https://www.convex.dev | 2026-12-11 |
| `ev-002` | Official Convex documentation covers the database, schema and indexes, queries/mutations/actions, scheduling, auth, file storage, and deployment workflow. | https://docs.convex.dev | 2026-12-11 |

**Unknowns:** Exact client/library latest patch version was not verified in this revision; check official Convex releases. Convex pricing per plan, usage limits, regions, and compliance certifications were not verified here.
