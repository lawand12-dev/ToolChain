---
schema_version: "2.0.0"
id: "tech:undici"
record_revision: 2
kind: "library"
name: "Undici"
aliases: ["undici"]
summary: "HTTP/1.1 client written from scratch for Node.js, providing fetch, request APIs, and connection pooling behind Node's built-in fetch."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source", "javascript", "typescript", "nodejs", "api-client", "performance"]
maintainer: {name: "Undici contributors", type: "community", url: "https://undici.nodejs.org"}
external_ids: {npm_package: "undici", purl: "pkg:npm/undici", github_repo: "nodejs/undici"}
links: {official_site: "https://undici.nodejs.org", documentation: "https://github.com/nodejs/undici/blob/HEAD/README.md", repository: "https://github.com/nodejs/undici", changelog: null, pricing: null, security_advisories: null}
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
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "8.14.1"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2018-07-26'
    - major: '1'
      status: eol
      released_at: '2020-06-04'
      snapshot_path: "knowledge/versions/tech-undici/1.md"
      migration_url: "https://registry.npmjs.org/undici"
    - major: '2'
      status: eol
      released_at: '2020-09-05'
      snapshot_path: "knowledge/versions/tech-undici/2.md"
      migration_url: "https://registry.npmjs.org/undici"
    - major: '3'
      status: eol
      released_at: '2020-12-17'
      snapshot_path: "knowledge/versions/tech-undici/3.md"
      migration_url: "https://registry.npmjs.org/undici"
    - major: '4'
      status: eol
      released_at: '2021-06-16'
      snapshot_path: "knowledge/versions/tech-undici/4.md"
      migration_url: "https://registry.npmjs.org/undici"
    - major: '5'
      status: unknown
      released_at: '2022-03-29'
    - major: '6'
      status: unknown
      released_at: '2023-12-05'
    - major: '7'
      status: unknown
      released_at: '2024-11-27'
    - major: '8'
      status: current
      released_at: '2026-04-02'
fit:
  use_when:
    - {statement: "You build Node.js HTTP clients and need standards-based fetch plus direct request APIs with connection pooling and HTTP/2 support.", evidence_ids: ["ev-002"]}
    - {statement: "You need proxy agents, custom dispatchers, or pipelining control beyond Node's built-in fetch defaults.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your code runs in browsers, where undici's Node.js client does not apply (use native fetch or Ky).", evidence_ids: ["ev-002"]}
    - {statement: "You want Axios-style interceptors and transforms built in rather than composing them yourself.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Undici is a fast, standards-aligned Node.js HTTP engine, leaving higher-level client conveniences to your code or wrappers.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:nodejs", relation: "works_with", status: "verified", conditions: "Undici is written for Node.js and its implementation powers Node's built-in fetch.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:axios", relation: "alternative_to", conditions: "Both are HTTP clients for Node.js; Undici also powers Node's built-in fetch while Axios provides a promise-based client API.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:node-fetch", relation: "alternative_to", conditions: "Both provide a fetch implementation for Node.js; Undici is built into Node's core fetch while node-fetch is a separate package.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["outbound_network"]
  trust_notes: "Undici performs outbound requests; configure agents, proxies, and TLS deliberately and validate responses before trusting them."
evidence:
  - {id: "ev-001", claim: "Undici is distributed under the MIT License in the nodejs/undici repository on GitHub.", source_url: "https://github.com/nodejs/undici/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Undici site documents an HTTP/1.1 client written from scratch for Node.js with fetch and request APIs.", source_url: "https://undici.nodejs.org/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official nodejs/undici release v8.14.1 confirms Undici version 8.14.1.", "source_url": "https://github.com/nodejs/undici/releases/tag/v8.14.1", "source_tier": "tier1_official_primary", "version_scope": "8.14.1", "observed_at": "2026-12-15"}
  - id: "ev-004"
    claim: "Official nodejs/undici releases page publishes the 8.x release history used for tracked majors."
    source_url: "https://github.com/nodejs/undici/releases"
    source_tier: "tier1_official_primary"
    version_scope: "8.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official nodejs/undici releases page lists versioned Undici releases."
    source_url: "https://github.com/nodejs/undici/releases"
    source_tier: "tier1_official_primary"
    version_scope: "8.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official Undici releases."
  - "The Undici version bundled with a given Node.js release (process.versions.undici) was not pinned in this revision."
spec:
  package_ecosystem: "npm"
  package_name: "undici"
  install_command: "npm install undici"
  module_formats: ["esm", "cjs"]
  typescript_types: "bundled"
---

# Undici

## Overview
Undici is an HTTP/1.1 client written from scratch for Node.js. It provides the WHATWG-standard fetch API, a direct `request` API, connection pooling, HTTP/2 and WebSocket support, and is the implementation behind Node.js's built-in fetch.

## When to use
- Node.js services needing fast, pooled HTTP requests with fetch-compatible semantics.
- Cases needing custom dispatchers, proxy agents, or pipelining beyond built-in fetch defaults.

## When to avoid
- Browser code, where native fetch applies instead of this Node.js client.
- Teams wanting Axios interceptors and transforms included rather than composed.

## Installation and setup
```bash
npm install undici
```

## Configuration and usage
```typescript
import { fetch, Agent, setGlobalDispatcher } from "undici";

setGlobalDispatcher(new Agent({ connectTimeout: 10_000 }));

const response = await fetch("https://api.example.com/users?page=2", {
  headers: { accept: "application/json" },
});
const users = await response.json();
```

Use `request()` or `stream()` when you need parsed headers and bodies or streaming control.

## Limitations and trade-offs
- Undici is a fast, standards-aligned Node.js HTTP engine, leaving higher-level client conveniences to your code or wrappers.
- Pooling and dispatcher tuning require measuring your actual concurrency and origins.
- Bundled-in-Node and standalone npm versions can differ; pin the one you depend on.

## Security and trust
- Undici performs outbound requests; configure agents, proxies, and TLS deliberately and validate responses before trusting them.
- Do not disable TLS verification, and scope proxy configuration to trusted environments.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Undici follows semantic versioning in lockstep with Node.js fetch evolution; check Node compatibility before upgrading.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Undici is distributed under the MIT License in the nodejs/undici repository on GitHub. | https://github.com/nodejs/undici/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Undici site documents an HTTP/1.1 client written from scratch for Node.js with fetch and request APIs. | https://undici.nodejs.org/ | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Undici releases. The Undici version bundled with a given Node.js release (process.versions.undici) was not pinned in this revision.
