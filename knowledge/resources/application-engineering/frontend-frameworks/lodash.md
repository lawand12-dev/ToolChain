---
schema_version: "2.0.0"
id: "tech:lodash"
record_revision: 2
kind: "library"
name: "Lodash"
aliases: []
summary: "Modern JavaScript utility library providing modular helpers for arrays, objects, strings, functions, and chaining without extending native prototypes."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source", "javascript", "typescript", "frontend", "performance"]
maintainer: {name: "Lodash contributors", type: "community", url: "https://github.com/lodash/lodash"}
external_ids: {context7_id: "/lodash/lodash", npm_package: "lodash", purl: "pkg:npm/lodash", github_repo: "lodash/lodash"}
links: {official_site: "https://lodash.com", documentation: "https://lodash.com/docs/4.17.15", repository: "https://github.com/lodash/lodash", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["browser", "linux", "macos", "windows"]
languages: ["JavaScript"]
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
  latest_stable: "4.18.1"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2012-04-23'
    - major: '1'
      status: unknown
      released_at: '2013-08-31'
    - major: '2'
      status: unknown
      released_at: '2013-09-14'
    - major: '3'
      status: unknown
      released_at: '2015-01-26'
    - major: '4'
      status: current
      released_at: '2016-01-12'
fit:
  use_when:
    - {statement: "You need reliable, well-tested helpers for deep cloning, grouping, debouncing, merging, or collection transforms that native APIs lack.", evidence_ids: ["ev-002"]}
    - {statement: "You maintain legacy code already built around Lodash methods and want consistent semantics across browsers and Node.js.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Native Array/Object methods and structuredClone already cover your transforms, and adding Lodash only grows the bundle.", evidence_ids: ["ev-002"]}
    - {statement: "You need an ESM-native, tree-shakeable-first API and can import lodash-es or per-method modules instead.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Lodash is broad and predictable, but importing the whole library into a browser bundle can cost bytes that per-method imports avoid.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:typescript", relation: "works_with", status: "conditional", conditions: "TypeScript projects consume Lodash types via the DefinitelyTyped lodash type definitions.", evidence_ids: ["ev-002"]}
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Lodash loads in Node.js via require('lodash') per the official README installation section."
    status: "verified"
    evidence_ids: ["ev-006"]
  - target_id: "tech:npm"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Lodash is installed into JavaScript projects with npm per the official README."
    status: "verified"
    evidence_ids: ["ev-007"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Lodash runs in-process; avoid _.template with untrusted input and validate data before merging it into trusted objects."
evidence:
  - {id: "ev-001", claim: "Lodash is distributed under the MIT License in the lodash/lodash repository on GitHub.", source_url: "https://github.com/lodash/lodash/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Lodash documentation describes utility methods for arrays, collections, functions, objects, strings, and chaining.", source_url: "https://lodash.com/docs/4.17.15", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official lodash/lodash release 4.18.1 confirms latest stable version 4.18.1.", source_url: "https://github.com/lodash/lodash/releases/tag/4.18.1", source_tier: "tier1_official_primary", version_scope: "4.18.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official lodash/lodash releases page publishes the 4.x release history used for tracked majors."
    source_url: "https://github.com/lodash/lodash/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official lodash/lodash releases page lists 4.x releases with publication dates used for tracked majors."
    source_url: "https://github.com/lodash/lodash/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Lodash README shows loading Lodash in Node.js with require('lodash')."
    source_url: "https://raw.githubusercontent.com/lodash/lodash/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Lodash README installation section installs Lodash with npm i --save lodash."
    source_url: "https://raw.githubusercontent.com/lodash/lodash/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official Lodash releases."
  - "The lodash-es ESM variant follows separate versioning and was not pinned in this revision."
spec:
  package_ecosystem: "npm"
  package_name: "lodash"
  install_command: "npm install lodash"
  module_formats: ["cjs"]
  typescript_types: "definitely_typed"
---

# Lodash

## Overview
Lodash is a modern JavaScript utility library delivering modularity, performance, and extras beyond native JavaScript. It provides hundreds of helpers for arrays, objects, strings, functions, and collections, plus chainable lazy evaluation, without modifying native prototypes.

## When to use
- Deep clone, merge, groupBy, debounce, throttle, and other transforms missing from native APIs.
- Legacy or cross-environment code that already depends on Lodash semantics.

## When to avoid
- Greenfield code where native methods (`Array.prototype.at`, `structuredClone`, `Object.hasOwn`) suffice.
- Bundles where importing all of Lodash would ship unused helpers.

## Installation and setup
```bash
npm install lodash
```

## Configuration and usage
```typescript
import _ from "lodash";

const users = [
  { name: "Ada", role: "admin" },
  { name: "Ben", role: "member" },
  { name: "Cid", role: "admin" },
];

const byRole = _.groupBy(users, "role");
const names = _.uniqBy(users, "role").map((u) => u.name);
```

Import per-method (`lodash/groupBy`) or use `lodash-es` when tree-shaking matters to your bundler.

## Limitations and trade-offs
- Lodash is broad and predictable, but the full import can bloat browser bundles; prefer named or per-method imports.
- Its CJS-first package shape needs ESM-aware bundling or the separate `lodash-es` package for best tree-shaking.
- Many helpers now overlap with modern native APIs, so new code should check the platform first.

## Security and trust
- Lodash runs in-process; avoid `_.template` with untrusted input and validate data before merging it into trusted objects.
- Guard against prototype pollution when merging untrusted objects (for example with `_.merge`) by allowlisting keys.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Lodash 4.x is the long-lived current line; check the changelog for security fixes before upgrading legacy pins.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Lodash is distributed under the MIT License in the lodash/lodash repository on GitHub. | https://github.com/lodash/lodash/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Lodash documentation describes utility methods for arrays, collections, functions, objects, strings, and chaining. | https://lodash.com/docs/4.17.15 | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Lodash releases. The lodash-es ESM variant follows separate versioning and was not pinned in this revision.
