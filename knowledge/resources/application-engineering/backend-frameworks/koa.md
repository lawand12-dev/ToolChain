---
schema_version: "2.0.0"
id: "tech:koa"
record_revision: 1
kind: "framework"
name: "Koa"
aliases: ["Koa.js"]
summary: "Express-team-authored Node.js web framework providing a small async/await middleware onion built on a compact core with no bundled middleware."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "nodejs", "javascript", "typescript", "http-framework", "api-first"]
maintainer:
  name: "Koa Team"
  type: "community"
  url: "https://koajs.com"
external_ids:
  context7_id: "/koajs/koa"
  npm_package: "koa"
  purl: "pkg:npm/koa"
  github_repo: "koajs/koa"
links:
  official_site: "https://koajs.com"
  documentation: null
  repository: "https://github.com/koajs/koa"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["JavaScript", "TypeScript"]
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
  latest_stable: "3.3.0"
  lts: null
  tracked_majors:
    - major: '2'
      status: unknown
      released_at: "2025-02-12"
    - major: '3'
      status: current
      released_at: "2025-04-28"
fit:
  use_when:
    - {statement: "You want a tiny Node.js HTTP core and prefer composing your own modern async middleware.", evidence_ids: ["ev-002"]}
    - {statement: "Your team values the middleware-onion model and passing a single context object through the stack.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need bundled routing or middleware batteries and would rather adopt Express with its larger ecosystem.", evidence_ids: ["ev-002"]}
    - {statement: "Your hosting target is an edge isolate without Node.js request/response augmentation.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Koa removes Express bulk but also removes conveniences you must re-add via separate middleware packages.", evidence_ids: ["ev-002"]}
    - {statement: "The smaller ecosystem means more third-party middleware quality variance to evaluate per package.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:nodejs", relation: "requires", status: "verified", conditions: "Koa runs on Node.js and builds on its http server primitives.", evidence_ids: ["ev-002"]}
  - target_id: tech:escape-html
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Choose and patch body-parsing, CORS, and session middleware deliberately; Koa ships none by default."
evidence:
  - {id: "ev-001", claim: "Koa is distributed under the MIT License in the koajs/koa repository on GitHub.", source_url: "https://github.com/koajs/koa/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official documentation for Koa describes its purpose, installation, and core APIs at the official site.", source_url: "https://koajs.com/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"npm registry confirms koa latest stable version 3.3.0 (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/koa","source_tier":"tier2_registry_advisory","version_scope":"3.3.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:escape-html for tech:koa: npm registry dependencies of koa@3.3.0: escape-html ^1.0.3 (source: https://registry.npmjs.org/koa).'
    source_url: https://registry.npmjs.org/koa
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:koa: versions.tracked_majors (source: https://github.com/koajs/koa/releases).'
    source_url: https://github.com/koajs/koa/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Latest stable exact patch version was not pinned in this record: Exact latest stable patch version at review time."
spec:
  domain: "http_api_and_middleware"
  primary_languages: ["JavaScript", "TypeScript"]
  rendering_or_execution_model: "Node.js HTTP server with async middleware onion (compose)"
  install_command: "npm install koa"
  routing_model: "middleware_onion"
---

# Koa

## Overview
Koa is a small Node.js web framework that exposes a context object and composes async middleware in an onion model using await next(). There is no bundled router or middleware; packages such as @koa/router plug in separately.

## When to use
- You want a tiny Node.js HTTP core and prefer composing your own modern async middleware.
- Your team values the middleware-onion model and passing a single context object through the stack.
- See the fit evidence IDs in the frontmatter for the documented basis of these conditions.

## When to avoid
- You need bundled routing or middleware batteries and would rather adopt Express with its larger ecosystem.
- Your hosting target is an edge isolate without Node.js request/response augmentation.

## Installation and setup
```bash
npm install koa
```

## Configuration and usage
```typescript
import Koa from "koa";

const app = new Koa();

app.use((ctx) => {
  ctx.body = "Hello from Koa";
});

app.listen(3000);
```

## Limitations and trade-offs
- Koa removes Express bulk but also removes conveniences you must re-add via separate middleware packages.
- The smaller ecosystem means more third-party middleware quality variance to evaluate per package.
- Routing, body parsing, static files, and error handling all require separate middleware selections.
- Ecosystem middleware maintenance varies by package and must be audited individually.

## Security and trust
- Choose and patch body-parsing, CORS, and session middleware deliberately; Koa ships none by default.
- Set app.proxy correctly behind proxies and validate ctx inputs before using them in queries.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Latest stable patch was not pinned in this record; Koa versions its npm package semantically.
- Exact latest-stable patch versions are not pinned in this record where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | MIT license in official repository | koajs/koa LICENSE | 2026-12-11 |
| `ev-002` | Official documentation and core API description | https://koajs.com/ | 2026-12-11 |

**Unknowns:** Latest stable exact patch version was not pinned in this record: Exact latest stable patch version at review time.
