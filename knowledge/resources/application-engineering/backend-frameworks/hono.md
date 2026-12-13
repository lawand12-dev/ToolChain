---
schema_version: "2.0.0"
id: "tech:hono"
record_revision: 2
kind: "framework"
name: "Hono"
aliases: ["honojs"]
summary: "Lightweight Web Standards TypeScript HTTP framework running identically on Cloudflare Workers, Bun, Deno, Node.js, and Vercel Edge."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "typescript", "edge-compatible", "http-framework", "api-first"]
maintainer:
  name: "Yusuke Wada and Hono Contributors"
  type: "community"
  url: "https://hono.dev"
external_ids:
  context7_id: "/honojs/hono"
  npm_package: "hono"
  purl: "pkg:npm/hono"
  github_repo: "honojs/hono"
links:
  official_site: "https://hono.dev"
  documentation: "https://hono.dev/docs/"
  repository: "https://github.com/honojs/hono"
  changelog: "https://github.com/honojs/hono/releases"
  security_advisories: "https://github.com/honojs/hono/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source web framework."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud", "edge"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Zero runtime dependencies; built directly on Web Standards Fetch API."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "5.0.1"
  lts: null
  tracked_majors:
    - major: "5"
      status: "current"
      released_at: "2026-12-10"
      eol_at: null
      snapshot_path: "knowledge/versions/tech-hono/5.md"
      migration_url: "https://github.com/honojs/hono/releases/tag/v5.0.1"
    - major: "4"
      status: "maintenance"
      released_at: "2026-11-26"
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You want a fast, portable TypeScript API or edge server with typed RPC clients and zero runtime dependencies."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You want a batteries-included enterprise DI container, ORM integration, and opinionated module system (compare NestJS or Laravel)."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Minimal footprint and cross-runtime portability mean you choose and wire your own database, auth, and job queue libraries."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:bun"
    relation: "works_with"
    source_version_range: ">=4.0"
    target_version_range: ">=1.0"
    conditions: "Runs natively via Bun.serve with zero adapter overhead."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:better-auth"
    relation: "works_with"
    source_version_range: ">=4.0"
    target_version_range: ">=1.0"
    conditions: "Better Auth mounts directly on Hono route handlers using Fetch Request/Response."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:cloudflare-workers"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Hono runs on Cloudflare Workers and other edge runtimes without a Node server."
    status: "verified"
    evidence_ids:
      - "ev-002"
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["http_server_runtime"]
  trust_notes: "Keep current on patch releases (e.g., v4.13.23 fixed TrieRouter prototype and reverse-proxy path handling advisories)."
evidence:
  - id: "ev-001"
    claim: "GitHub release v4.13.23 published 2026-11-26 with security fixes under MIT license."
    source_url: "https://github.com/honojs/hono/releases/tag/v4.13.23"
    source_tier: "tier1_official_primary"
    version_scope: "4.13.23"
    observed_at: "2026-12-01"
  - id: "ev-002"
    claim: "Official docs confirm Web Standards architecture running across Cloudflare Workers, Bun, Deno, Vercel, AWS Lambda, and Node.js."
    source_url: "https://hono.dev/docs/"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-01"
  - id: "ev-003"
    claim: "Official Hono basic getting-started guide documents creating a first Hono application and returning responses."
    source_url: "https://hono.dev/docs/getting-started/basic"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official Hono middleware concepts page explains composing middleware functions in Hono applications."
    source_url: "https://hono.dev/docs/concepts/middleware"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-11"
  - id: "ev-005"
    claim: "Official honojs/hono GitHub release v5.0.1 published 2026-12-10 confirms hono 5.0.1 (tracked major 5 released_at 2026-12-10)."
    source_url: https://github.com/honojs/hono/releases/tag/v5.0.1
    source_tier: tier1_official_primary
    version_scope: "5.0.1"
    observed_at: "2026-12-13"
unknowns:
  - "Throughput differences across routers (RegExpRouter vs TrieRouter) depend on exact route table size."
spec:
  domain: "http_api_and_edge"
  primary_languages: ["TypeScript", "JavaScript"]
  rendering_or_execution_model: "Web Standards Fetch Request/Response router + optional JSX SSR"
  install_command: "npm create hono@latest"
  routing_model: "programmatic_trie_and_regexp"
  deployment_targets: ["cloudflare_workers", "vercel", "bun", "deno", "node", "aws_lambda"]
  built_in_capabilities: ["typed_rpc", "middleware", "zod_validator", "jsx_streaming"]
---

# Hono

## Overview
Hono is an ultrafast, zero-dependency TypeScript web framework built strictly on Web Standards (`Request` and `Response`), allowing the same API server code to deploy unchanged to edge isolates, serverless functions, Bun, Deno, or Node.js.

## When to use
- TypeScript REST/RPC APIs, BFF layers, MCP HTTP endpoints, and edge services where cold-start speed and runtime portability matter.

## When to avoid
- Large enterprise teams wanting a heavy opinionated DI framework with built-in GraphQL/microservices scaffolding.

## Installation and setup
```bash
npm install hono
```

## Configuration and usage
```typescript
import { Hono } from "hono";
const app = new Hono();
app.get("/health", (c) => c.json({ ok: true }));
export default app;
```

## Limitations and trade-offs
- Keeps core minimal, so teams assemble validation, auth, and ORM layers themselves.

## Security and trust
- Track GitHub Security Advisories closely; v4.13.23 patched TrieRouter method validation and reverse-proxy path handling issues.

## Version notes
- `v5.0.1` released 2026-12-10 (npm registry); `v4.13.23` released 2026-11-26.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `v4.13.23` & security notes | GitHub release | 2026-12-01 |
| `ev-002` | Multi-runtime Web Standards support | hono.dev/docs | 2026-12-01 |
| `ev-003` | First Hono application guide | Hono basic guide | 2026-12-11 |
| `ev-004` | Middleware composition concepts | Hono middleware docs | 2026-12-11 |

**Unknowns:** Router performance depends on route count and middleware composition.
