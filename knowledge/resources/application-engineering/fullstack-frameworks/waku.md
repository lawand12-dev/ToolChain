---
schema_version: "2.0.0"
id: "tech:waku"
record_revision: 1
kind: "framework"
name: "Waku"
aliases: ["Waku.js"]
summary: "Minimal React framework built around React Server Components and server functions for fast, lightweight full-stack web applications."
primary_category: "application-engineering"
subcategory: "fullstack-frameworks"
tags: ["open-source", "typescript", "javascript", "react", "rsc", "ssr", "frontend", "static-site"]
maintainer: {name: "Waku contributors", type: "community", url: "https://waku.rs"}
external_ids: {npm_package: "waku", purl: "pkg:npm/waku", github_repo: "wakujs/waku"}
links: {official_site: "https://waku.rs", documentation: "https://waku.rs/docs/getting-started", repository: "https://github.com/wakujs/waku", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["browser", "linux", "macos", "windows", "cloud"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Pre-1.0/1.0-release-candidate era framework: APIs are still moving quickly; pin exact versions."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.0.0-rc.6"
  lts: null
  tracked_majors: []
fit:
  use_when:
    - {statement: "You want a minimal React Server Components framework without a large meta-framework surface.", evidence_ids: ["ev-002"]}
    - {statement: "You build marketing/content sites or apps that benefit from server components and server functions.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a batteries-included framework with mature routing/data/auth conventions and long stability guarantees.", evidence_ids: ["ev-002"]}
    - {statement: "Your team cannot tolerate pre-1.0 API churn in a production stack.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Waku minimalism keeps bundles and concepts small, at the cost of assembling more yourself and accepting API movement.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:nextjs", relation: "alternative_to", status: "conditional", conditions: "Next.js is the mature batteries-included RSC framework; Waku is a minimal RSC-focused alternative.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:react", relation: "requires", status: "verified", conditions: "Waku applications are React applications using Server Components.", evidence_ids: ["ev-002"]}
  - target_id: tech:hono-node-server
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:vitejs-plugin-react
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:dotenv
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:hono
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:magic-string
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:picocolors
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:vite
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Server functions are remote endpoints: validate/authorize every argument server-side and keep waku/React patched."
evidence:
  - {id: "ev-001", claim: "Waku is distributed under the MIT License in the wakujs/waku repository on GitHub.", source_url: "https://github.com/wakujs/waku/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Waku documentation covers getting started with React Server Components and minimal app structure.", source_url: "https://waku.rs/docs/getting-started", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"npm registry confirms waku latest stable version 1.0.0-rc.6 (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/waku","source_tier":"tier2_registry_advisory","version_scope":"1.0.0-rc.6","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:hono-node-server for tech:waku: npm registry dependencies of waku@0.27.5: @hono/node-server ^1.19.0 (source: https://registry.npmjs.org/waku).'
    source_url: https://registry.npmjs.org/waku
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:vitejs-plugin-react for tech:waku: npm registry dependencies of waku@0.27.5: @vitejs/plugin-react ^5.1.0 (source: https://registry.npmjs.org/waku).'
    source_url: https://registry.npmjs.org/waku
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:dotenv for tech:waku: npm registry dependencies of waku@0.27.5: dotenv ^17.2.3 (source: https://registry.npmjs.org/waku).'
    source_url: https://registry.npmjs.org/waku
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:hono for tech:waku: npm registry dependencies of waku@0.27.5: hono ^4.10.0 (source: https://registry.npmjs.org/waku).'
    source_url: https://registry.npmjs.org/waku
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:magic-string for tech:waku: npm registry dependencies of waku@0.27.5: magic-string ^0.30.21 (source: https://registry.npmjs.org/waku).'
    source_url: https://registry.npmjs.org/waku
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:picocolors for tech:waku: npm registry dependencies of waku@0.27.5: picocolors ^1.1.1 (source: https://registry.npmjs.org/waku).'
    source_url: https://registry.npmjs.org/waku
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:vite for tech:waku: npm registry dependencies of waku@0.27.5: vite ^7.2.0 (source: https://registry.npmjs.org/waku).'
    source_url: https://registry.npmjs.org/waku
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official Waku releases (repo wakujs/waku)."
  - "Exact 1.0 release status at adoption time was not pinned in this revision."
spec:
  domain: "fullstack_web"
  primary_languages: ["TypeScript", "JavaScript"]
  rendering_or_execution_model: "React Server Components with server functions; static or Node/Bun server execution"
  install_command: "npm create waku@latest my-app"
  routing_model: "file_system_pages"
  deployment_targets: ["static", "nodejs", "bun", "cloud"]
  built_in_capabilities: ["server_components", "server_functions", "file_routing"]
  starter_cli: "npm create waku@latest"
---

# Waku

## Overview
Waku is a minimal React framework built around React Server Components and server functions. It aims for a small conceptual surface — routing, rendering, and data on the server — without the large convention stack of bigger meta-frameworks.

## When to use
- RSC-based sites/apps that want a minimal framework.
- Content/marketing sites benefiting from server components.

## When to avoid
- Products needing batteries-included routing/data/auth conventions.
- Teams unable to absorb pre-1.0 API churn.

## Installation and setup
Scaffold a Waku app:

```bash
npm create waku@latest my-app
cd my-app
npm run dev
```

## Configuration and usage
A server component page:

```tsx
const HomePage = async () => {
  return (
    <main>
      <h1>Hello from Waku</h1>
    </main>
  );
};

export default HomePage;
```

## Limitations and trade-offs
- Waku minimalism keeps bundles and concepts small, at the cost of assembling more yourself and accepting API movement.
- Pre-1.0-era API churn requires pinning and upgrade testing.
- You assemble data/auth/tooling conventions yourself.

## Security and trust
- Server functions are remote endpoints: validate/authorize every argument server-side and keep waku/React patched.
- Treat server functions as public endpoints: validate and authorize inputs server-side.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Waku is still moving toward/through its 1.0 line; pin exact versions and follow release notes.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Waku is distributed under the MIT License in the wakujs/waku repository on GitHub. | https://github.com/wakujs/waku/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Waku documentation covers getting started with React Server Components and minimal app structure. | https://waku.rs/docs/getting-started | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Waku releases (repo wakujs/waku). Exact 1.0 release status at adoption time was not pinned in this revision.
