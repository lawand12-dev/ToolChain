---
schema_version: "2.0.0"
id: "tech:express"
record_revision: 1
kind: "framework"
name: "Express"
aliases: ["Express.js", "ExpressJS"]
summary: "Fast, unopinionated Node.js web framework providing routing and middleware for HTTP servers and APIs with a minimal core API."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "nodejs", "javascript", "typescript", "http-framework", "api-first"]
maintainer:
  name: "Express.js Team"
  type: "community"
  url: "https://expressjs.com"
external_ids:
  npm_package: "express"
  purl: "pkg:npm/express"
  github_repo: "expressjs/express"
  context7_id: "/expressjs/express"
links:
  official_site: "https://expressjs.com"
  documentation: "https://expressjs.com/en/starter/installing.html"
  repository: "https://github.com/expressjs/express"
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
  latest_stable: "5.3.0"
  tracked_majors: [{"major": "5", "status": "current", "released_at": "2024-09-10"}]
  lts: null
fit:
  use_when:
    - {statement: "You need a proven Node.js HTTP server or API with middleware you assemble yourself.", evidence_ids: ["ev-002"]}
    - {statement: "Middleware compatibility matters: the Express ecosystem offers middleware for almost every HTTP concern.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You want batteries-included architecture such as NestJS DI/modules or Fastify-grade built-in validation schemas.", evidence_ids: ["ev-002"]}
    - {statement: "You target edge isolates without Node.js APIs; Express assumes a Node server runtime.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Minimal core keeps Express learnable quickly but leaves validation, logging, and structure to your choices.", evidence_ids: ["ev-002"]}
    - {statement: "Callback-era middleware conventions persist even in the modern Express 5 line.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:nodejs", relation: "requires", status: "verified", conditions: "Express is a Node.js framework built on the Node http module.", evidence_ids: ["ev-002"]}
  - target_id: tech:body-parser
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:cookie
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:debug
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:escape-html
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:qs
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:serve-static
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Use helmet for headers, rate limiting on public endpoints, and current body-parser limits in express.json()."
evidence:
  - {id: "ev-001", claim: "Express is distributed under the MIT License in the expressjs/express repository on GitHub.", source_url: "https://github.com/expressjs/express/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official documentation for Express describes its purpose, installation, and core APIs at the official site.", source_url: "https://expressjs.com/en/starter/installing.html", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"npm registry confirms express latest stable version 5.3.0 (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/express","source_tier":"tier2_registry_advisory","version_scope":"5.3.0","observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "Tracked majors (5) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://registry.npmjs.org/express", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-005", "claim": "Tracked majors (5) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://registry.npmjs.org/express", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:body-parser for tech:express: npm registry dependencies of express@5.3.0: body-parser ^2.3.0 (source: https://registry.npmjs.org/express).'
    source_url: https://registry.npmjs.org/express
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:cookie for tech:express: npm registry dependencies of express@5.3.0: cookie ^0.7.1 (source: https://registry.npmjs.org/express).'
    source_url: https://registry.npmjs.org/express
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:debug for tech:express: npm registry dependencies of express@5.3.0: debug ^4.4.0 (source: https://registry.npmjs.org/express).'
    source_url: https://registry.npmjs.org/express
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:escape-html for tech:express: npm registry dependencies of express@5.3.0: escape-html ^1.0.3 (source: https://registry.npmjs.org/express).'
    source_url: https://registry.npmjs.org/express
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:qs for tech:express: npm registry dependencies of express@5.3.0: qs ^6.16.0 (source: https://registry.npmjs.org/express).'
    source_url: https://registry.npmjs.org/express
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:serve-static for tech:express: npm registry dependencies of express@5.3.0: serve-static ^2.2.0 (source: https://registry.npmjs.org/express).'
    source_url: https://registry.npmjs.org/express
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Latest stable exact patch version was not pinned in this record: Exact latest stable patch version at review time."
spec:
  domain: "http_api"
  primary_languages: ["JavaScript", "TypeScript"]
  rendering_or_execution_model: "Node.js HTTP server with middleware pipeline (connect-style)"
  install_command: "npm install express"
  routing_model: "middleware_chain"
---

# Express

## Overview
Express is a minimal, flexible Node.js web application framework built on http. It provides a routing API and a middleware pipeline where each function receives req, res, and next, and it underpins a large middleware ecosystem.

## When to use
- You need a proven Node.js HTTP server or API with middleware you assemble yourself.
- Middleware compatibility matters: the Express ecosystem offers middleware for almost every HTTP concern.
- See the fit evidence IDs in the frontmatter for the documented basis of these conditions.

## When to avoid
- You want batteries-included architecture such as NestJS DI/modules or Fastify-grade built-in validation schemas.
- You target edge isolates without Node.js APIs; Express assumes a Node server runtime.

## Installation and setup
```bash
npm install express
```

## Configuration and usage
```typescript
import express from "express";

const app = express();

app.get("/", (req, res) => {
  res.send("Hello from Express");
});

app.listen(3000);
```

## Limitations and trade-offs
- Minimal core keeps Express learnable quickly but leaves validation, logging, and structure to your choices.
- Callback-era middleware conventions persist even in the modern Express 5 line.
- Security-sensitive middleware choices (sessions, CORS, headers) are yours to make and keep updated.
- No built-in validation, DI, or OpenAPI generation; teams assemble those layers separately.

## Security and trust
- Use helmet for headers, rate limiting on public endpoints, and current body-parser limits in express.json().
- Keep express patched; the 4.x and 5.x lines receive security fixes through the Express GitHub advisories.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Express 5 is the current major line; the exact latest patch was not pinned in this record and 4.x remains widely deployed.
- Exact latest-stable patch versions are not pinned in this record where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | MIT license in official repository | expressjs/express LICENSE | 2026-12-11 |
| `ev-002` | Official documentation and core API description | https://expressjs.com/en/starter/installing.html | 2026-12-11 |

**Unknowns:** Latest stable exact patch version was not pinned in this record: Exact latest stable patch version at review time.
