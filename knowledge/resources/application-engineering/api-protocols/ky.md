---
schema_version: "2.0.0"
id: "tech:ky"
record_revision: 2
kind: "library"
name: "Ky"
aliases: ["ky"]
summary: "Tiny, elegant fetch wrapper for browsers and Node.js providing defaults, retries, timeouts, hooks, and JSON helpers over the Fetch API."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source", "javascript", "typescript", "api-client", "frontend"]
maintainer: {name: "Sindre Sorhus", type: "individual", url: "https://github.com/sindresorhus/ky"}
external_ids: {npm_package: "ky", purl: "pkg:npm/ky", github_repo: "sindresorhus/ky"}
links: {official_site: null, documentation: "https://github.com/sindresorhus/ky/blob/HEAD/readme.md", repository: "https://github.com/sindresorhus/ky", changelog: null, pricing: null, security_advisories: null}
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
  latest_stable: "2.3.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2016-04-15'
    - major: '1'
      status: unknown
      released_at: '2023-09-01'
    - major: '2'
      status: current
      released_at: '2026-04-06'
fit:
  use_when:
    - {statement: "You want a small, standards-based fetch wrapper with defaults, JSON helpers, timeouts, and retry support for browsers or Node.js.", evidence_ids: ["ev-002"]}
    - {statement: "You need hooks for auth or error handling without adopting Axios's adapter and transform layer.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your toolchain still requires CommonJS; Ky is pure ESM and dropped CJS builds.", evidence_ids: ["ev-002"]}
    - {statement: "You need Axios's built-in request/response transforms, progress events, or legacy XHR behaviours.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Ky stays tiny by building directly on Fetch, at the cost of ESM-only packaging and fewer built-in transforms than Axios.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:typescript", relation: "works_with", status: "verified", conditions: "Ky ships with TypeScript types and generics for typed fetch responses.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:nodejs", relation: "works_with", status: "conditional", conditions: "Ky runs in Node.js 18+ on the native fetch implementation available in modern Node.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:axios", relation: "alternative_to", status: "conditional", conditions: "Both are HTTP clients for JavaScript; Ky wraps native fetch with defaults and retries while Axios provides its own request pipeline.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["outbound_network"]
  trust_notes: "Ky performs outbound fetch requests; validate responses, set timeouts, and keep credentials out of logged hooks."
evidence:
  - {id: "ev-001", claim: "Ky is distributed under the MIT License in the sindresorhus/ky repository on GitHub.", source_url: "https://github.com/sindresorhus/ky/blob/HEAD/license", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official sindresorhus/ky README documents a tiny, elegant fetch wrapper with defaults, hooks, retries, and JSON helpers.", source_url: "https://github.com/sindresorhus/ky#readme", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"Official sindresorhus/ky release v2.3.0 confirms latest stable version 2.3.0.","source_url":"https://github.com/sindresorhus/ky/releases/tag/v2.3.0","source_tier":"tier1_official_primary","version_scope":"2.3.0","observed_at":"2026-12-15"}
  - id: ev-004
    claim: 'Official sindresorhus/ky releases page publishes the 2.x release history used for tracked majors.'
    source_url: https://github.com/sindresorhus/ky/releases
    source_tier: tier1_official_primary
    version_scope: 2.x
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Official sindresorhus/ky license file at HEAD states the MIT License terms for Ky.'
    source_url: https://github.com/sindresorhus/ky/blob/HEAD/license
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-15'
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official Ky releases."
  - "Minimum Node.js and browser fetch requirements per Ky major were not pinned in this revision."
spec:
  package_ecosystem: "npm"
  package_name: "ky"
  install_command: "npm install ky"
  module_formats: ["esm"]
  typescript_types: "bundled"
---

# Ky

## Overview
Ky is a tiny and elegant fetch wrapper for the browser and Node.js. It builds directly on the Fetch API, adding defaults, JSON helpers, timeouts, retries, and before/after hooks while staying much smaller than Axios.

## When to use
- Browser or Node.js HTTP calls where native fetch plus small defaults and hooks suffice.
- TypeScript code wanting typed responses without a heavy client dependency.

## When to avoid
- CommonJS-only toolchains, since Ky ships pure ESM.
- Workflows needing Axios transforms, XHR progress events, or legacy browser adapters.

## Installation and setup
```bash
npm install ky
```

## Configuration and usage
```typescript
import ky from "ky";

const api = ky.create({
  prefixUrl: "https://api.example.com",
  timeout: 10_000,
  hooks: {
    beforeRequest: [(request) => request.headers.set("accept", "application/json")],
  },
});

const users = await api.get("users", { searchParams: { page: 2 } }).json();
```

## Limitations and trade-offs
- Ky stays tiny by building directly on Fetch, at the cost of ESM-only packaging and fewer built-in transforms than Axios.
- Retry and timeout policy must be chosen deliberately for idempotent requests.
- No built-in request/response transformation pipeline comparable to Axios interceptors.

## Security and trust
- Ky performs outbound fetch requests; validate responses, set timeouts, and keep credentials out of logged hooks.
- Treat hooks as a trust boundary: never log Authorization headers or tokens.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Ky follows semantic versioning and is ESM-only; check release notes for Node/fetch minimums before upgrading.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Ky is distributed under the MIT License in the sindresorhus/ky repository on GitHub. | https://github.com/sindresorhus/ky/blob/HEAD/license | 2026-12-11 |
| `ev-002` | Official sindresorhus/ky README documents a tiny, elegant fetch wrapper with defaults, hooks, retries, and JSON helpers. | https://github.com/sindresorhus/ky#readme | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Ky releases. Minimum Node.js and browser fetch requirements per Ky major were not pinned in this revision.
