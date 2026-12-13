---
schema_version: "2.0.0"
id: "tech:cloudflare-workers"
record_revision: 3
kind: "cloud_service"
name: "Cloudflare Workers"
aliases: ["workers", "cf-workers", "workerd", "wrangler"]
summary: "Globally distributed V8 isolate serverless compute platform running TypeScript, JavaScript, Python, and WebAssembly across Cloudflare's edge network."
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: ["edge-compatible", "serverless", "managed-saas", "free-tier", "typescript", "javascript", "webassembly", "api-first"]
maintainer:
  name: "Cloudflare, Inc."
  type: "company"
  url: "https://workers.cloudflare.com"
external_ids:
  context7_id: "/cloudflare/workers-sdk"
  npm_package: "wrangler"
  purl: "pkg:npm/wrangler"
  github_repo: "cloudflare/workers-sdk"
links:
  official_site: "https://workers.cloudflare.com"
  documentation: "https://developers.cloudflare.com/workers/"
  repository: "https://github.com/cloudflare/workers-sdk"
  changelog: "https://developers.cloudflare.com/workers/platform/changelog/"
  pricing: "https://developers.cloudflare.com/workers/platform/pricing/"
  security_advisories: "https://github.com/cloudflare/workers-sdk/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Workers Free includes 100,000 requests/day; Workers Paid starts at a flat monthly base plus usage-based request and CPU millisecond billing."
  status: "verified"
  evidence_ids: ["ev-002", "ev-005"]
  tiers:
    - name: "Free"
      price_usd_month: 0
      summary: "Workers Free includes 100,000 requests per day."
    - name: "Paid"
      price_usd_month: 5
      summary: "Workers Paid plan minimum $5 per month including 10M requests and 30M CPU milliseconds monthly."
platforms: ["cloud", "edge", "wasm", "linux", "macos", "windows"]
languages: ["TypeScript", "JavaScript", "Rust", "Python", "WebAssembly"]
software_status:
  state: "active"
  replaced_by: null
  note: "Rolling edge platform backed by open-source workerd runtime and Wrangler CLI; compatibility dates pin runtime behavior."
verification:
  status: "verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 90
versions:
  scheme: "rolling"
  latest_stable: "rolling"
  tracked_majors: [{"major": "4", "status": "current", "released_at": "2025-03-13"}]
  lts: null
fit:
  use_when:
    - statement: "You need sub-10ms cold starts and global low-latency HTTP APIs, webhooks, edge middleware, or WebAssembly workloads without managing containers."
      evidence_ids: ["ev-002"]
    - statement: "Your application benefits from tightly bound serverless primitives such as KV, R2 object storage, D1 SQLite, Queues, and Durable Objects."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your workload relies on heavy native C/C++ Node.js addons, long-running multi-core background daemons, or arbitrary raw OS processes."
      evidence_ids: ["ev-002"]
    - statement: "Strict single-region data residency or full portability away from proprietary binding APIs (Durable Objects, KV, Queues) is mandatory."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "V8 isolates eliminate container cold starts and scale automatically, but impose memory caps and require Web Standards or nodejs_compat APIs."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:hono"
    relation: "works_with"
    source_version_range: null
    target_version_range: ">=4.0"
    conditions: "Hono runs natively on Workers Fetch handlers with typed bindings and minimal bundle overhead."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:drizzle-orm"
    relation: "works_with"
    source_version_range: null
    target_version_range: ">=0.30"
    conditions: "Drizzle connects to Cloudflare D1 or external PostgreSQL via Hyperdrive with zero native binary overhead."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:supabase"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Workers plus D1/R2/Queues provides an edge-native serverless backend alternative to Postgres-centered BaaS hosting."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: tech:cloudflare-workers-types
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:devtools-protocol
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:esbuild
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:path-to-regexp
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:undici
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:unenv
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
security:
  execution_model: "mixed"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["cloudflare_api_token", "account_bindings"]
  trust_notes: "Store credentials with wrangler secret put rather than wrangler.jsonc vars; scope CI deploy tokens to specific accounts and Worker scripts."
  advisories:
  - id: GHSA-8c93-4hch-xgxp
    severity: medium
    cvss_vector: "CVSS:3.1/AV:A/AC:L/PR:N/UI:R/S:U/C:H/I:N/A:N"
    cvss_score: 5.7
    fixed_in: null
    url: https://osv.dev/vulnerability/GHSA-8c93-4hch-xgxp
  advisories_checked_at: "2026-12-11"
evidence:
  - id: "ev-001"
    claim: "Cloudflare workers-sdk (Wrangler and local dev tooling) is maintained on GitHub under Apache-2.0."
    source_url: "https://github.com/cloudflare/workers-sdk"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-01"
  - id: "ev-002"
    claim: "Official Workers documentation details V8 isolate execution, compatibility_date pinning, bindings, and free/paid tiers."
    source_url: "https://developers.cloudflare.com/workers/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-01"
  - id: "ev-003"
    claim: "Official changelog or releases page for Cloudflare Workers lists versioned releases and changes."
    source_url: "https://developers.cloudflare.com/workers/platform/changelog/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official site for Cloudflare Workers describes the product, its features, and intended use."
    source_url: "https://workers.cloudflare.com"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-005"
    claim: "Official Cloudflare Workers pricing page lists Workers Free and the Paid plan minimum $5 USD per month with included requests and CPU time."
    source_url: "https://developers.cloudflare.com/workers/platform/pricing/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: ev-006
    claim: "Tracked majors (4) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://registry.npmjs.org/wrangler
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-007
    claim: "Tracked majors (4) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://registry.npmjs.org/wrangler
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:cloudflare-workers-types for tech:cloudflare-workers: npm registry dependencies of wrangler@4.173.1: @cloudflare/workers-types 5.20261208.1 (source: https://registry.npmjs.org/wrangler).'
    source_url: https://registry.npmjs.org/wrangler
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:devtools-protocol for tech:cloudflare-workers: npm registry dependencies of wrangler@4.173.1: devtools-protocol 0.0.1182435 (source: https://registry.npmjs.org/wrangler).'
    source_url: https://registry.npmjs.org/wrangler
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:esbuild for tech:cloudflare-workers: npm registry dependencies of wrangler@4.173.1: esbuild 0.28.2 (source: https://registry.npmjs.org/wrangler).'
    source_url: https://registry.npmjs.org/wrangler
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:path-to-regexp for tech:cloudflare-workers: npm registry dependencies of wrangler@4.173.1: path-to-regexp 6.3.0 (source: https://registry.npmjs.org/wrangler).'
    source_url: https://registry.npmjs.org/wrangler
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:undici for tech:cloudflare-workers: npm registry dependencies of wrangler@4.173.1: undici 8.13.1 (source: https://registry.npmjs.org/wrangler).'
    source_url: https://registry.npmjs.org/wrangler
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:unenv for tech:cloudflare-workers: npm registry dependencies of wrangler@4.173.1: unenv 2.0.0-rc.24 (source: https://registry.npmjs.org/wrangler).'
    source_url: https://registry.npmjs.org/wrangler
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact per-million request and CPU-ms overage prices or Enterprise SLA terms should be re-checked on the live pricing page before budgeting."
spec:
  service_model: "edge"
  self_hostable: true
  api_styles: ["http_fetch", "rpc_service_bindings", "websocket", "cron_triggers"]
  auth_methods: ["api_token", "oauth2", "cloudflare_access"]
  regions_summary: "Global Cloudflare Anycast edge network with optional Smart Placement near origin databases"
  compliance_certifications: ["SOC2", "ISO27001", "PCI-DSS"]
  sla_uptime: "99.99% (Enterprise)"
  free_tier_limits: "100,000 requests/day and 10ms CPU time per invocation on Workers Free"
  data_portability: "High for standard Fetch/Web API application code; moderate when relying on Durable Objects, KV, or Queues bindings."
---

# Cloudflare Workers

## Overview
Cloudflare Workers is a serverless edge compute platform that executes user code inside lightweight V8 isolates across Cloudflare's global Anycast network. Because isolates start in milliseconds without booting a container or full OS kernel, Workers is well suited for low-latency APIs, authentication gateways, webhook receivers, SSR frontends, and WebAssembly workloads. The underlying runtime (`workerd`) and SDK (`workers-sdk`) are open source under Apache-2.0, enabling faithful local development and self-hosting where needed.

## When to use
- Low-latency HTTP APIs, BFF services, edge redirects, and request authentication running close to end users.
- Event-driven backends pairing stateless Workers with Cloudflare D1 (SQLite), R2 (S3-compatible object storage), KV, Queues, Hyperdrive (Postgres pooling), or stateful Durable Objects.
- Full-stack TypeScript apps built with Hono, Astro, or Vite running on Web Standards APIs.

## When to avoid
- Workloads depending on native OS binaries, local GPU acceleration, arbitrary TCP server sockets, or native Node-API C++ modules.
- Long-running batch compute exceeding Workers CPU-time limits or per-isolate memory budgets (128 MB default).
- Teams that require strict multi-cloud portability without abstracting proprietary storage and actor bindings.

## Installation and setup
Scaffold a new TypeScript Worker project or install Wrangler directly in an existing workspace:

```bash
npm create cloudflare@latest my-worker
cd my-worker
npm run dev
```

Or add Wrangler to an existing repository:

```bash
npm install -D wrangler @cloudflare/workers-types
npx wrangler login
```

## Configuration and usage
Define runtime compatibility and resource bindings in `wrangler.jsonc`:

```jsonc
{
  "$schema": "node_modules/wrangler/config-schema.json",
  "name": "api-edge",
  "main": "src/index.ts",
  "compatibility_date": "2026-12-01",
  "compatibility_flags": ["nodejs_compat"],
  "observability": { "enabled": true }
}
```

Implement a Web Standards Fetch handler in `src/index.ts`:

```typescript
export interface Env {
  API_SECRET: string;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === "/health") {
      return Response.json({ ok: true, hasSecret: Boolean(env.API_SECRET) });
    }
    return new Response("Not Found", { status: 404 });
  },
} satisfies ExportedHandler<Env>;
```

Deploy with `npx wrangler deploy` and upload production secrets via `npx wrangler secret put API_SECRET`.

## Limitations and trade-offs
- Isolate memory is bounded (128 MB per isolate), and CPU time is metered separately from wall-clock I/O wait time.
- Node.js standard library coverage via `nodejs_compat` is extensive but not identical to a full Linux Node.js process; verify third-party SDKs locally with `wrangler dev`.
- Calling a centralized single-region database from every edge PoP can add network round-trips unless paired with Smart Placement, Hyperdrive, or regional read replicas.

## Security and trust
- Isolates provide strong sandboxing between tenants, while application security still depends on validating inputs, origin headers, and JWT/HMAC signatures.
- Never commit secrets to `wrangler.jsonc` `vars`; manage secrets via `wrangler secret put` or Cloudflare Secrets Store.
- Issue least-privilege CI/CD API tokens scoped only to `Workers Scripts: Edit` for the target account.

## Version notes
- Cloudflare Workers uses a rolling runtime release model controlled by each script's `compatibility_date` (for example `"2026-12-01"`), preventing breaking runtime changes from affecting deployed scripts without an explicit opt-in bump.
- Keep `wrangler` updated locally and in CI to match current binding schemas and local `workerd` behavior.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | `workers-sdk` repository and Apache-2.0 license | GitHub repository | 2026-12-01 |
| `ev-002` | V8 isolate runtime, `compatibility_date`, pricing tiers | Cloudflare Workers docs | 2026-12-01 |
| `ev-003` | Releases and changelog | Official changelog | 2026-12-11 |
| `ev-004` | Official site | Official site | 2026-12-11 |

**Unknowns:** Live regional pricing overages and Enterprise SLA custom terms should be confirmed directly on Cloudflare's pricing documentation before budgeting.
