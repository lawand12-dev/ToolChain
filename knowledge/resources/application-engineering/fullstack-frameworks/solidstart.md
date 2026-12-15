---
schema_version: "2.0.0"
id: "tech:solidstart"
record_revision: 2
kind: "framework"
name: "SolidStart"
aliases: ["SolidStart v2"]
summary: "Full-stack SolidJS framework providing file-system routing, server functions, SSR/SSG, and deployment adapters through Vite plugins."
primary_category: "application-engineering"
subcategory: "fullstack-frameworks"
tags: ["open-source", "typescript", "javascript", "ssr", "fullstack", "routing"]
maintainer: {name: "SolidJS Contributors", type: "community", url: "https://start.solidjs.com"}
external_ids: {github_repo: "solidjs/solid-start"}
links:
  official_site: "https://start.solidjs.com"
  documentation: "https://v1.solidjs.com/solid-start/v2/getting-started"
  repository: "https://github.com/solidjs/solid-start"
  security_advisories: "https://github.com/solidjs/solid-start/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source SolidJS full-stack framework."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud", "browser", "edge"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "experimental"
  note: "SolidStart v2 docs are the current getting-started path and state Node.js 24+; verify template choice during the v1-to-v2 transition."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.2.5"
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2023-08-08"
    - major: '1'
      status: current
      released_at: "2024-05-21"
fit:
  use_when:
    - {statement: "You are building a SolidJS application that needs file-system routing, server functions/actions, SSR or prerendering, and a deploy target.", evidence_ids: ["ev-002"]}
    - {statement: "You want fine-grained Solid reactivity extended to server data loading without adopting a React framework.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your UI stack is React and you need React Server Components or the React ecosystem rather than Solid primitives.", evidence_ids: ["ev-002"]}
    - {statement: "You need the most conservative mature framework line and cannot track a v1-to-v2 transition.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "SolidStart v2 leverages Vite/Nitro-style deployment flexibility, but the v1-to-v2 transition means scaffold and API details must be checked against current docs.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:typescript", relation: "works_with", conditions: "SolidStart v2 configuration and routes are written in TypeScript inside vite.config.ts and route files.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:nodejs", relation: "works_with", conditions: "SolidStart v2 getting-started docs state Node.js 24 or newer is required.", status: "conditional", evidence_ids: ["ev-002"]}
  - target_id: "tech:vite"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "SolidStart v2 app configuration is defined in vite.config.ts with the solidStart() Vite plugin."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Treat server functions as public RPC endpoints: authenticate and validate inputs server-side, and review the official SolidStart security guide."
evidence:
  - id: "ev-001"
    claim: "SolidStart is distributed under the MIT License in the solidjs/solid-start repository."
    source_url: "https://github.com/solidjs/solid-start"
    source_tier: "tier1_official_primary"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "SolidStart v2 getting-started docs describe create-solid scaffolding, Node 24+ requirement, Vite solidStart() config, and file-system routes."
    source_url: "https://v1.solidjs.com/solid-start/v2/getting-started"
    source_tier: "tier1_official_primary"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official solidjs/solid-start release @solidjs/start@2.2.5 corresponds to recorded latest stable version 2.2.5 for @solidjs/start."
    source_url: "https://github.com/solidjs/solid-start/releases/tag/@solidjs%2Fstart%402.2.5"
    source_tier: "tier1_official_primary"
    version_scope: "2.2.5"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official solidjs/solid-start releases page publishes the versioned release history used for tracked majors."
    source_url: "https://github.com/solidjs/solid-start/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official SolidStart v2 getting-started documentation states configuration lives in vite.config.ts starting with the solidStart() plugin and shows import defineConfig from vite with the solidStart plugin."
    source_url: "https://v1.solidjs.com/solid-start/v2/getting-started"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
unknowns: []
spec:
  domain: "fullstack_web"
  primary_languages: ["TypeScript", "JavaScript"]
  rendering_or_execution_model: "SolidJS SSR/SSG with file-system routing and server functions via Vite/Nitro deployment plugins"
  install_command: "npm init solid"
  routing_model: "filesystem_routes_directory"
  deployment_targets: ["node_server", "cloudflare", "netlify", "vercel", "bun", "deno"]
  built_in_capabilities: ["filesystem_routing", "server_functions", "data_loading", "prerendering", "middleware_sessions"]
  starter_cli: "npm init solid"
---

# SolidStart

## Overview
SolidStart is the full-stack framework for SolidJS. The v2 documentation describes scaffolding with `create-solid`, configuring the `solidStart()` Vite plugin, file-system routing under a routes directory, server functions, data loading, and deployment plugins for multiple runtimes.

## When to use
- SolidJS apps needing SSR/SSG, API routes, server functions, and middleware in one framework.
- Teams already invested in Solid fine-grained reactivity rather than React.

## When to avoid
- React applications that need the React/Next.js ecosystem.
- Teams that cannot track the documented v1-to-v2 migration path when adopting SolidStart.

## Installation and setup
Scaffold with the official Solid tool and choose the SolidStart template (v2 requires Node.js 24+):

```bash
npm init solid
# choose the SolidStart template in the prompts
npm install
npm run dev
```

## Configuration and usage
Configure the Vite plugin in `vite.config.ts`:

```typescript
import { defineConfig } from "vite";
import { solidStart } from "@solidjs/start/config";

export default defineConfig({
  plugins: [solidStart()],
});
// src/routes/index.tsx becomes `/`; src/routes/api/ping.ts can expose /api/ping
```

## Limitations and trade-offs
- SolidStart v2 is a moving target relative to v1; pin versions and follow the official migrating-from-v1 guide.
- Smaller ecosystem than React frameworks means fewer production examples for edge cases.

## Security and trust
- Server functions run with server privileges: authenticate callers and validate every argument.
- Review the official SolidStart security guide for session, middleware, and serialization guidance.

## Version notes
- Official v2 getting-started docs (observed 2026-12-11) require Node.js 24+ and use `npm init solid`.
- SolidStart v1 apps should follow the official migrating-from-v1 guide rather than changing scaffolds blindly.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MIT license | https://github.com/solidjs/solid-start | 2026-12-11 |
| `ev-002` | Official SolidStart v2 getting-started | https://v1.solidjs.com/solid-start/v2/getting-started | 2026-12-11 |

**Unknowns:** Exact latest SolidStart v2 stable version was not verified in this revision; the v1-to-v2 transition should be checked in official docs.
