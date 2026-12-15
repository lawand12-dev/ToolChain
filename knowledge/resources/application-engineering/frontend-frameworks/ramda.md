---
schema_version: "2.0.0"
id: "tech:ramda"
record_revision: 2
kind: "library"
name: "Ramda"
aliases: ["ramda"]
summary: "Practical functional JavaScript library emphasising immutable, composable, auto-curried functions for data transformation pipelines."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source", "javascript", "typescript", "frontend"]
maintainer: {name: "Ramda contributors", type: "community", url: "https://ramdajs.com"}
external_ids: {npm_package: "ramda", purl: "pkg:npm/ramda", github_repo: "ramda/ramda"}
links: {official_site: "https://ramdajs.com", documentation: "https://ramdajs.com/docs/", repository: "https://github.com/ramda/ramda", changelog: null, pricing: null, security_advisories: null}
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
  latest_stable: "0.32.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2014-05-16"
fit:
  use_when:
    - {statement: "You build data pipelines from small, composable, auto-curried pure functions with placeholder arguments.", evidence_ids: ["ev-002"]}
    - {statement: "You prefer immutable lenses, path helpers, and transducer-style transforms over mutating collection methods.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your team is unfamiliar with point-free/curried style and would find Ramda pipelines hard to debug.", evidence_ids: ["ev-002"]}
    - {statement: "You need Lodash-style imperative convenience helpers rather than a functional-first API.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Ramda's composable purity aids reasoning about transforms, at the cost of a learning curve and stack traces through composed functions.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:typescript", relation: "works_with", status: "conditional", conditions: "TypeScript projects consume Ramda types via the DefinitelyTyped ramda type definitions.", evidence_ids: ["ev-002"]}
  - target_id: "tech:lodash"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Ramda and Lodash both provide JavaScript utility functions; Ramda emphasizes immutable auto-curried functional composition while Lodash emphasizes general-purpose helpers."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-005"]
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Ramda npm packages run in Node.js applications as well as browsers."
    status: "conditional"
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Ramda runs in-process; curried helpers do not sanitise input, so validate external data before piping it through transforms."
evidence:
  - {id: "ev-001", claim: "Ramda is distributed under the MIT License in the ramda/ramda repository on GitHub.", source_url: "https://github.com/ramda/ramda/blob/HEAD/LICENSE.txt", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Ramda documentation describes a practical functional library emphasising immutability, composability, and auto-curried functions.", source_url: "https://ramdajs.com/docs/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official ramda/ramda release v0.32.0 confirms version 0.32.0 in this record.", source_url: "https://github.com/ramda/ramda/releases/tag/v0.32.0", source_tier: "tier1_official_primary", version_scope: "0.32.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official ramda/ramda releases page publishes the Ramda release history used for tracked majors."
    source_url: "https://github.com/ramda/ramda/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Lodash site presents Lodash as a JavaScript utility library."
    source_url: "https://lodash.com/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Node.js site describes Node.js as a JavaScript runtime built on the V8 JavaScript engine."
    source_url: "https://nodejs.org/en"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official Ramda releases."
  - "The alternate fp-curried Ramda build and its version alignment were not pinned in this revision."
spec:
  package_ecosystem: "npm"
  package_name: "ramda"
  install_command: "npm install ramda"
  module_formats: ["esm", "cjs"]
  typescript_types: "definitely_typed"
---

# Ramda

## Overview
Ramda is a practical functional library for JavaScript programmers. Unlike Lodash or Underscore, it emphasises a functional style: immutable data transformations, composable auto-curried functions, and placeholder arguments for building readable pipelines.

## When to use
- Data transformation pipelines built from small, pure, composable functions.
- Immutable updates with `lens`, `prop`, `assoc`, and `pipe` helpers.

## When to avoid
- Teams new to functional style who would struggle with point-free pipelines and partial application.
- Simple imperative tasks where native methods or Lodash helpers read more clearly.

## Installation and setup
```bash
npm install ramda
```

## Configuration and usage
```typescript
import * as R from "ramda";

const activeNames = R.pipe(
  R.filter((u: { active: boolean }) => u.active),
  R.map(R.prop("name")),
  R.sortBy(R.identity),
);

const result = activeNames(users);
```

## Limitations and trade-offs
- Ramda's composable purity aids reasoning about transforms, at the cost of a learning curve and stack traces through composed functions.
- Auto-currying and placeholders can confuse newcomers and some tooling.
- Deeply nested point-free code trades local readability for pipeline elegance.

## Security and trust
- Ramda runs in-process; curried helpers do not sanitise input, so validate external data before piping it through transforms.
- Avoid building objects from untrusted keys with generic helpers such as `assoc` without validation.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Ramda follows semantic versioning on the 0.x line; pin a version and check release notes for helper deprecations.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Ramda is distributed under the MIT License in the ramda/ramda repository on GitHub. | https://github.com/ramda/ramda/blob/HEAD/LICENSE.txt | 2026-12-11 |
| `ev-002` | Official Ramda documentation describes a practical functional library emphasising immutability, composability, and auto-curried functions. | https://ramdajs.com/docs/ | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Ramda releases. The alternate fp-curried Ramda build and its version alignment were not pinned in this revision.
