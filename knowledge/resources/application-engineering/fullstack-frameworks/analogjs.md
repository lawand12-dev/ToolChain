---
schema_version: "2.0.0"
id: "tech:analogjs"
record_revision: 1
kind: "framework"
name: "AnalogJS"
aliases: ["Analog"]
summary: "Meta-framework built on Angular and Vite that adds file-based routing, server-side rendering, API routes, and static generation to Angular applications."
primary_category: "application-engineering"
subcategory: "fullstack-frameworks"
tags: ["open-source", "typescript", "javascript", "frontend", "fullstack", "ssr", "routing"]
maintainer: {name: "Analog contributors", type: "community", url: "https://analogjs.org"}
external_ids: {npm_package: "@analogjs/platform", purl: "pkg:npm/%40analogjs/platform", github_repo: "analogjs/analog"}
links: {official_site: "https://analogjs.org", documentation: "https://analogjs.org/docs", repository: "https://github.com/analogjs/analog", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "browser"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.1.0"
  lts: null
  tracked_majors: [{"major": "3", "status": "current", "released_at": "2026-11-24"}]
fit:
  use_when:
    - {statement: "Your team is committed to Angular and wants file-based routing, SSR, and API routes through Vite.", evidence_ids: ["ev-002"]}
    - {statement: "You need Angular applications deployed as SSR, static, or serverless output with a meta-framework layer.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your stack is React or Vue based; AnalogJS is built specifically on Angular.", evidence_ids: ["ev-002"]}
    - {statement: "You want a framework-agnostic meta-framework rather than Angular conventions.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "AnalogJS brings meta-framework ergonomics to Angular, traded against staying on Angular's release and rendering model.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:angular", relation: "requires", status: "verified", conditions: "AnalogJS applications are Angular applications using Angular components and dependency injection.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:vite", relation: "works_with", status: "conditional", conditions: "AnalogJS builds and develops applications through Vite and its plugin platform.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:nextjs", relation: "alternative_to", status: "conditional", conditions: "Next.js is the React meta-framework; AnalogJS provides the equivalent file-routing and SSR layer for Angular.", evidence_ids: ["ev-002"]}
  - target_id: tech:magic-string
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:ofetch
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:srvx
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "AnalogJS runs Angular code on server and client: validate API routes, escape server-rendered data, and keep Angular, Vite, and Analog packages patched together."
evidence:
  - {id: "ev-001", claim: "AnalogJS is distributed under the MIT License in the analogjs/analog repository on GitHub.", source_url: "https://github.com/analogjs/analog/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official AnalogJS documentation covers creating an app, file-based routing, data loading, API routes, SSR/SSG, and deployment targets.", source_url: "https://analogjs.org/docs", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"npm registry confirms @analogjs/platform latest stable version 3.1.0 (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/@analogjs%2fplatform","source_tier":"tier2_registry_advisory","version_scope":"3.1.0","observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "Tracked majors (3) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://registry.npmjs.org/%40analogjs%2Fplatform", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:magic-string for tech:analogjs: npm registry dependencies of @analogjs/platform@3.1.0: magic-string ^0.30.21 (source: https://registry.npmjs.org/%40analogjs%2Fplatform).'
    source_url: https://registry.npmjs.org/%40analogjs%2Fplatform
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:ofetch for tech:analogjs: npm registry dependencies of @analogjs/platform@3.1.0: ofetch ^1.5.1 (source: https://registry.npmjs.org/%40analogjs%2Fplatform).'
    source_url: https://registry.npmjs.org/%40analogjs%2Fplatform
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:srvx for tech:analogjs: npm registry dependencies of @analogjs/platform@3.1.0: srvx ^1.0.8 (source: https://registry.npmjs.org/%40analogjs%2Fplatform).'
    source_url: https://registry.npmjs.org/%40analogjs%2Fplatform
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check official AnalogJS releases."
  - "Supported Angular major alignment per Analog release was not pinned here."
spec:
  domain: "fullstack"
  primary_languages: ["TypeScript"]
  rendering_or_execution_model: "Angular SSR/SSG with Vite build, file routing, and API routes"
  install_command: "npm create analog@latest my-app"
  routing_model: "file_based_routing"
  deployment_targets: ["node", "static", "cloudflare", "vercel"]
  built_in_capabilities: ["file_routing", "ssr", "api_routes", "static_generation"]
  starter_cli: "npm create analog@latest my-app"
---

# AnalogJS

## Overview
AnalogJS is a meta-framework for Angular applications, powered by Vite. It adds file-based routing, data loading, API routes, server-side rendering, static generation, and deployment presets on top of Angular components and dependency injection.

Existing Angular teams use it to get modern meta-framework ergonomics without leaving the Angular ecosystem.

## When to use
- Angular teams wanting file-based routes and SSR without a rewrite.
- Angular apps targeting Node, static hosting, or edge deployments from one codebase.

## When to avoid
- React or Vue stacks, where Next.js, Nuxt, or SvelteKit fit their ecosystems.
- Simple Angular SPAs that do not need SSR, API routes, or file routing.

## Installation and setup
```bash
npm create analog@latest my-app
cd my-app
npm install
npm run dev
```

## Configuration and usage
Define a home page as a routed Angular component:

```typescript
import { Component } from "@angular/core";

@Component({
  selector: "app-home",
  template: `<h1>Home</h1>`,
})
export default class HomePage {}
```

## Limitations and trade-offs
- You remain on Angular majors, zones/signals choices, and release cadence.
- Analog, Angular, and Vite versions must be upgraded in tested alignment.
- SSR data loading and API routes add server-operation duties versus a pure SPA.

## Security and trust
- Validate Analog API routes like any server endpoint and authenticate before data access.
- Escape server-rendered content and keep Angular, Vite, and Analog patched.
- License claims are evidenced by ev-001 and product claims are evidenced by ev-002.

## Version notes
- AnalogJS tracks Angular and Vite majors; pin compatible majors and test SSR and routing upgrades.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | AnalogJS is distributed under the MIT License in the analogjs/analog repository on GitHub. | https://github.com/analogjs/analog/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official AnalogJS documentation covers creating an app, file-based routing, data loading, API routes, SSR/SSG, and deployment targets. | https://analogjs.org/docs | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check official AnalogJS releases. Supported Angular major alignment per Analog release was not pinned here.
