---
schema_version: "2.0.0"
id: "tech:fastify"
record_revision: 2
kind: "framework"
name: "Fastify"
aliases:
  - "fastify"
summary: "High-throughput Node.js HTTP framework with schema-driven validation/serialization, plugin encapsulation, and hooks; v5 current."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags:
  - "open-source"
  - "nodejs"
  - "typescript"
  - "javascript"
  - "http-framework"
  - "api-first"
maintainer:
  name: "Fastify Team (OpenJS Foundation ecosystem)"
  type: "community"
  url: "https://fastify.dev"
external_ids:
  github_repo: "fastify/fastify"
  npm_package: "fastify"
  purl: "pkg:npm/fastify"
  context7_id: "/fastify/fastify"
links:
  official_site: "https://fastify.dev"
  documentation: "https://fastify.dev/docs/latest/"
  repository: "https://github.com/fastify/fastify"
  changelog: "https://github.com/fastify/fastify/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids:
    - "ev-001"
pricing:
  model: "open_source_free"
  summary: "MIT-licensed npm framework; free for commercial use."
  status: "verified"
  evidence_ids:
    - "ev-001"
platforms:
  - "linux"
  - "macos"
  - "windows"
  - "cloud"
languages:
  - "JavaScript"
  - "TypeScript"
software_status:
  state: "active"
  replaced_by: null
  note: "5.12.x is the current stable line; v6 had reached alpha tags by Dec 2026, so pin 5.x for production."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "5.12.8"
  lts: null
  tracked_majors:
    - major: "5"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: "https://github.com/fastify/fastify/releases"
fit:
  use_when:
    - statement: "You need a fast Node.js API with JSON Schema validation and serialization from route definitions."
      evidence_ids:
        - "ev-002"
    - statement: "You want encapsulated plugins and lifecycle hooks over raw Express-style middleware."
      evidence_ids:
        - "ev-002"
  avoid_when:
    - statement: "You target edge/isolate runtimes without Node internals (use Hono) or want opinionated DI (use NestJS)."
      evidence_ids:
        - "ev-002"
    - statement: "You need a batteries-included full-stack framework with SSR/routing (use Next.js or NestJS)."
      evidence_ids:
        - "ev-002"
  tradeoffs:
    - statement: "Schema-first speed comes from generating serializers; dynamic schemas per request erase the gain."
      evidence_ids:
        - "ev-002"
relationships:
  - target_id: "tech:nodejs"
    relation: "requires"
    source_version_range: ">=20"
    target_version_range: null
    conditions: "Fastify runs on Node.js LTS runtimes as an npm library."
    status: "verified"
    evidence_ids:
      - "ev-003"
  - target_id: "tech:hono"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Hono targets multi-runtime/edge; Fastify targets Node servers with schema throughput."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: ">=5.0"
    target_version_range: ">=5.0"
    conditions: "Generic route schemas pipe into typed handlers and client types."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: tech:pino
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:rfdc
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:semver
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: 8.4
  permissions_required:
    - "outbound_network"
    - "listening_sockets"
  trust_notes: "Set body limits, validate with schemas on every route, and keep plugins pinned; errors must not leak stack internals."
evidence:
  - id: "ev-001"
    claim: "npm registry lists fastify latest 5.12.8 under the MIT license."
    source_url: "https://www.npmjs.com/package/fastify"
    source_tier: "tier1_official_primary"
    version_scope: "5.12.8"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Fastify docs cover routing, JSON Schema validation/serialization, plugins, and hooks."
    source_url: "https://fastify.dev/docs/latest/"
    source_tier: "tier1_official_primary"
    version_scope: "5.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "GitHub repository fastify/fastify is the official framework source and release train."
    source_url: "https://github.com/fastify/fastify"
    source_tier: "tier1_official_primary"
    version_scope: "5.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Fastify.dev is the official project site linking documentation, ecosystem, and releases."
    source_url: "https://fastify.dev"
    source_tier: "tier1_official_primary"
    version_scope: "5.x"
    observed_at: "2026-12-11"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:pino for tech:fastify: npm registry dependencies of fastify@5.12.9: pino ^9.14.0 || ^10.1.0 (source: https://registry.npmjs.org/fastify).'
    source_url: https://registry.npmjs.org/fastify
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:rfdc for tech:fastify: npm registry dependencies of fastify@5.12.9: rfdc ^1.3.1 (source: https://registry.npmjs.org/fastify).'
    source_url: https://registry.npmjs.org/fastify
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:semver for tech:fastify: npm registry dependencies of fastify@5.12.9: semver ^7.6.0 (source: https://registry.npmjs.org/fastify).'
    source_url: https://registry.npmjs.org/fastify
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "v6 alpha tags exist (Dec 2026); do not adopt v6 until it leaves alpha and publishes migration notes."
spec:
  domain: "http_api_framework"
  primary_languages:
    - "JavaScript"
    - "TypeScript"
  rendering_or_execution_model: "Plugin-encapsulated HTTP server on Node http with find-my-way routing and generated JSON-schema serializers"
  install_command: "npm install fastify@5.12.8"
  routing_model: "find-my-way radix-tree router with parametric and wildcard routes"
  deployment_targets:
    - "node_processes"
    - "containers"
    - "serverless_adapters"
  built_in_capabilities:
    - "json_schema_validation"
    - "fast_serialization"
    - "plugin_encapsulation"
    - "lifecycle_hooks"
    - "websocket_support"
  starter_cli: null
---

# Fastify

## Overview
Fastify is a high-throughput Node.js HTTP framework built around JSON Schema: route schemas drive both validation and fast serialization, plugins are encapsulated with their own scopes, and lifecycle hooks run at defined request stages. It is the Node-native alternative to Hono (edge/multi-runtime) and NestJS (opinionated DI), currently on the 5.12.x stable line with v6 in alpha.

## When to use
- Node.js APIs where throughput and schema-driven contracts matter.
- Teams wanting plugin encapsulation and predictable hook ordering without Express middleware ambiguity.

## When to avoid
- Edge isolates or non-Node runtimes (use Hono) and full-stack SSR frameworks.
- Production adoption of v6 while it is still alpha.

## Installation and setup
```bash
npm install fastify@5.12.8
```

## Configuration and usage
```javascript
import Fastify from "fastify";

const app = Fastify({ logger: true });

app.get("/health", async () => ({ ok: true }));

app.post(
  "/items",
  {
    schema: {
      body: {
        type: "object",
        required: ["name"],
        properties: { name: { type: "string", minLength: 1 } },
      },
    },
  },
  async (request) => ({ created: request.body.name }),
);

await app.listen({ port: 3000, host: "0.0.0.0" });
```

Routes without schemas still work, but schema-once-at-startup is where Fastify earns its speed.

## Limitations and trade-offs
- Schema generation assumes stable shapes; per-request dynamic schemas lose the serialization win.
- Plugin encapsulation surprises come from Fastify's scope inheritance rules; learn `fastify-plugin` for shared decorations.
- v6 is alpha: pin 5.12.8 and watch migration notes.

## Security and trust
- Set `bodyLimit`, validate every route with schemas, and register helmet/rate-limit plugins deliberately.
- Run behind a reverse proxy with TLS termination in production and keep error handlers generic.

## Version notes
- `5.12.8` is the latest verified stable release (verified 2026-12-11 via npm registry); v6.0.0 alphas exist.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm 5.12.8, MIT | npm registry | 2026-12-11 |
| `ev-002` | Routing, schemas, plugins, hooks | Fastify docs | 2026-12-11 |
| `ev-003` | Official source repository | GitHub fastify/fastify | 2026-12-11 |
| `ev-004` | Official project site | fastify.dev | 2026-12-11 |

**Unknowns:** v6 alpha tags exist (Dec 2026); do not adopt v6 until it leaves alpha and publishes migration notes.
