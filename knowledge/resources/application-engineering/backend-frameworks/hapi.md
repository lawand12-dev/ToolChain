---
schema_version: "2.0.0"
id: "tech:hapi"
record_revision: 2
kind: "framework"
name: "Hapi (@hapi/hapi)"
aliases: ["Hapi", "@hapi/hapi"]
summary: "Rich Node.js web application framework providing routing, validation, authentication schemes, and plugin architecture for large APIs."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "nodejs", "javascript", "typescript", "http-framework", "api-first"]
maintainer: {name: "hapi contributors", type: "community", url: "https://hapi.dev"}
external_ids: {context7_id: "/hapijs/hapi", npm_package: "@hapi/hapi", purl: "pkg:npm/%40hapi/hapi", github_repo: "hapijs/hapi"}
links: {official_site: "https://hapi.dev", documentation: "https://hapi.dev/tutorials/gettingstarted.html", repository: "https://github.com/hapijs/hapi", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "BSD-3-Clause"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "BSD-3-Clause licensed open-source project."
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
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "21.4.14"
  lts: null
  tracked_majors: [{"major": "21", "status": "current", "released_at": "2022-11-07"}]
fit:
  use_when:
    - {statement: "You build large Node.js APIs needing built-in validation, auth schemes, caching, and a plugin system.", evidence_ids: ["ev-002"]}
    - {statement: "You want configuration-driven route options instead of middleware-composed behavior.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You prefer a minimal middleware framework and assemble everything yourself (Express-style).", evidence_ids: ["ev-002"]}
    - {statement: "You target edge isolates without Node.js APIs.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Hapi batteries-included config reduces boilerplate for big APIs but is more opinionated than Express.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:nodejs", relation: "requires", status: "verified", conditions: "@hapi/hapi is a Node.js web framework.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:express", relation: "alternative_to", status: "conditional", conditions: "Express composes behavior from middleware; Hapi configures routes/plugins with built-in validation and auth.", evidence_ids: ["ev-002"]}
  - target_id: "tech:npm"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "hapi is installed via npm (@hapi/hapi) with no external runtime dependencies per the hapi home page."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Use built-in validation on every route, scope auth schemes per route, and keep @hapi/* packages patched."
evidence:
  - {id: "ev-001", claim: "Hapi is distributed under the BSD-3-Clause License in the hapijs/hapi repository on GitHub.", source_url: "https://github.com/hapijs/hapi/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Hapi getting-started tutorial covers servers, routes, validation, and plugins.", source_url: "https://hapi.dev/tutorials/gettingstarted.html", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official hapijs/hapi release v21.4.14 publishes version 21.4.14.", source_url: "https://github.com/hapijs/hapi/releases/tag/v21.4.14", source_tier: "tier1_official_primary", version_scope: "21.4.14", observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official hapijs/hapi releases page publishes the 21.x release history used for tracked majors.", source_url: "https://github.com/hapijs/hapi/releases", source_tier: "tier1_official_primary", version_scope: "21.x", observed_at: "2026-12-15"}
  - {id: "ev-005", claim: "Official hapi home page states that users npm install @hapi/hapi and every installed line is verified.", source_url: "https://hapi.dev/", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official Hapi releases."
spec:
  domain: "http_api"
  primary_languages: ["JavaScript", "TypeScript"]
  rendering_or_execution_model: "Node.js HTTP server with configuration-driven routes and plugins"
  install_command: "npm install @hapi/hapi"
  routing_model: "route_table_with_options"
  deployment_targets: ["nodejs", "docker"]
  built_in_capabilities: ["validation", "auth_schemes", "caching", "plugins"]
  starter_cli: null
---

# Hapi (@hapi/hapi)

## Overview
Hapi (@hapi/hapi) is a Node.js web application framework focused on large, maintainable APIs. Routes carry configuration for validation, authentication, and caching, and a plugin system structures server features without manual middleware wiring.

## When to use
- Large Node.js APIs needing validation, auth schemes, and plugins.
- Teams that prefer declarative route configuration.

## When to avoid
- Minimal servers where Express-style middleware composition is enough.
- Edge runtimes without Node.js.

## Installation and setup
```bash
npm install @hapi/hapi
```

## Configuration and usage
A minimal Hapi server:

```javascript
import Hapi from "@hapi/hapi";

const server = Hapi.server({ port: 3000 });
server.route({
  method: "GET",
  path: "/",
  handler: () => "Hello from Hapi",
});
await server.start();
```

## Limitations and trade-offs
- Hapi batteries-included config reduces boilerplate for big APIs but is more opinionated than Express.
- Opinionated configuration model is a learning investment.
- Ecosystem middleware is smaller than Express because functionality is built in.

## Security and trust
- Use built-in validation on every route, scope auth schemes per route, and keep @hapi/* packages patched.
- Validate every payload with route rules and keep @hapi/hapi patched via npm audit.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Hapi versions semantically; @hapi/* companion packages version separately.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Hapi is distributed under the BSD-3-Clause License in the hapijs/hapi repository on GitHub. | https://github.com/hapijs/hapi/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Hapi getting-started tutorial covers servers, routes, validation, and plugins. | https://hapi.dev/tutorials/gettingstarted.html | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Hapi releases.
