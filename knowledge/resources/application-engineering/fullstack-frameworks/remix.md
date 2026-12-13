---
schema_version: "2.0.0"
id: "tech:remix"
record_revision: 1
kind: "framework"
name: "Remix"
aliases: ["Remix v2"]
summary: "React full-stack framework using nested routes, loaders, actions, and progressive enhancement; current development continues as React Router framework mode."
primary_category: "application-engineering"
subcategory: "fullstack-frameworks"
tags: ["open-source", "typescript", "javascript", "react", "ssr", "fullstack", "routing"]
maintainer: {name: "Shopify", type: "company", url: "https://remix.run"}
external_ids: {context7_id: "/remix-run/remix", npm_package: "@remix-run/react", purl: "pkg:npm/%40remix-run/react", github_repo: "remix-run/remix"}
links:
  official_site: "https://remix.run"
  documentation: "https://remix.run/docs/start/quickstart"
  repository: "https://github.com/remix-run/remix"
  changelog: "https://remix.run/docs/start/changelog"
  security_advisories: "https://github.com/remix-run/remix/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source framework; Remix v2 docs remain published while React Router v7 is the successor line."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud", "browser", "edge"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "maintenance"
  note: "Official Remix quickstart states the latest Remix is now React Router v7; Remix v2 remains documented for existing apps."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.17.5"
  tracked_majors: [{"major": "2", "status": "current", "released_at": "2023-09-15"}]
fit:
  use_when:
    - {statement: "You are maintaining or building a Remix v2 React application using nested routes, loaders, actions, and form revalidation.", evidence_ids: ["ev-002"]}
    - {statement: "You want server loaders/actions colocated with routes and progressive enhancement without a separate API layer.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You are starting a greenfield React framework app and can adopt React Router framework mode as the successor instead of new Remix v2 APIs.", evidence_ids: ["ev-002"]}
    - {statement: "Your frontend is not React or you need a non-JavaScript backend framework.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Remix v2's loader/action model is productive for existing apps, but the successor React Router v7 framework mode changes package and API names.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:react", relation: "requires", conditions: "Remix applications render React components through nested route modules.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:nodejs", relation: "works_with", conditions: "Remix v2 commonly runs on Node.js via remix-serve or a custom server adapter.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:typescript", relation: "works_with", conditions: "Remix routes and loaders are commonly typed with TypeScript.", status: "conditional", evidence_ids: ["ev-002"]}
  - target_id: tech:react-router
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Treat actions as public endpoints: authenticate, authorize per resource, and validate form/API input on the server."
evidence:
  - id: "ev-001"
    claim: "Remix is distributed under the MIT License in the remix-run/remix repository."
    source_url: "https://github.com/remix-run/remix"
    source_tier: "tier1_official_primary"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Remix quickstart documents create-remix, Vite setup, route modules, loaders, and running the dev server."
    source_url: "https://remix.run/docs/start/quickstart"
    source_tier: "tier1_official_primary"
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "npm registry confirms @remix-run/react latest stable version 2.17.5 (accessed 2026-12-12)."
    source_url: https://registry.npmjs.org/@remix-run%2freact
    source_tier: tier2_registry_advisory
    version_scope: "2.17.5"
    observed_at: '2026-12-12'
  - id: ev-004
    claim: "Tracked majors (2) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://registry.npmjs.org/%40remix-run%2Freact
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:react-router for tech:remix: npm registry dependencies of @remix-run/react@2.17.5: react-router 6.30.4 (source: https://registry.npmjs.org/%40remix-run%2Freact).'
    source_url: https://registry.npmjs.org/%40remix-run%2Freact
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns: ["Exact latest Remix v2 patch was not verified in this revision; official docs direct new users to React Router v7."]
spec:
  domain: "fullstack_web"
  primary_languages: ["TypeScript", "JavaScript"]
  rendering_or_execution_model: "SSR React with route loaders/actions and nested routing"
  install_command: "npx create-remix@latest"
  routing_model: "nested_file_routes"
  deployment_targets: ["node_server", "cloudflare_workers", "vercel", "aws_lambda", "deno"]
  built_in_capabilities: ["loaders_and_actions", "nested_routing", "form_revalidation", "streaming_ssr", "adapters"]
  starter_cli: "npx create-remix@latest"
---

# Remix

## Overview
Remix is a React full-stack framework built around nested routes. Each route module can export a loader for server data and actions for mutations, render React UI, and progressively enhance forms without requiring client JavaScript. The official quickstart now notes that the latest Remix continues as React Router v7 framework mode.

## When to use
- Existing Remix v2 apps and teams standardizing on React route loaders/actions.
- Web apps that want SSR, nested layouts, and mutation revalidation in one framework.

## When to avoid
- Greenfield projects that should evaluate React Router framework mode as Remix's successor instead of starting on older Remix v2 APIs.
- Non-React frontends or backends that do not benefit from route loaders.

## Installation and setup
Scaffold a Remix app (v2 line) with the official CLI:

```bash
npx create-remix@latest
cd my-remix-app
npm run dev
```

## Configuration and usage
Export a loader and a default component from a route module:

```tsx
import { json } from "@remix-run/node";

export async function loader() {
  return json({ ok: true });
}

export default function Health() {
  return <main>OK</main>;
}
```

## Limitations and trade-offs
- Package and API names differ between Remix v2 and React Router v7; plan migrations carefully.
- Loader/action data flows require care around caching, auth, and error boundaries.

## Security and trust
- Validate and authorize inside every loader and action; loaders run on the server with privileged access.
- Follow Remix security guidance for forms, cookies, and environment secrets in server code only.

## Version notes
- Remix v2 uses `@remix-run/*` packages; React Router v7 framework mode is the documented successor line.
- Check the official quickstart migration note before starting a new project on Remix v2 APIs.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MIT license | https://github.com/remix-run/remix | 2026-12-11 |
| `ev-002` | Official Remix quickstart (notes React Router v7 successor) | https://remix.run/docs/start/quickstart | 2026-12-11 |

**Unknowns:** Exact latest Remix v2 patch was not verified in this revision; official docs direct new users to React Router v7.
