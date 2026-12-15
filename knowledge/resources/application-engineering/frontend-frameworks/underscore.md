---
schema_version: "2.0.0"
id: "tech:underscore"
record_revision: 2
kind: "library"
name: "Underscore.js"
aliases: ["Underscore", "underscore"]
summary: "JavaScript utility library providing functional helpers for collections, objects, functions, and chaining, based on a small Underscore wrapper API."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source", "javascript", "frontend"]
maintainer: {name: "Jeremy Ashkenas and Underscore contributors", type: "community", url: "https://underscorejs.org"}
external_ids: {npm_package: "underscore", purl: "pkg:npm/underscore", github_repo: "jashkenas/underscore"}
links: {official_site: "https://underscorejs.org", documentation: "https://underscorejs.org/docs/modules/underscore.html", repository: "https://github.com/jashkenas/underscore", changelog: null, pricing: null, security_advisories: null}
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
  latest_stable: "1.13.8"
  lts: null
  tracked_majors:
    - major: '1'
      status: current
      released_at: "2011-11-14"
fit:
  use_when:
    - {statement: "You maintain code built on Backbone-era Underscore helpers such as _.each, _.map, _.where, and _.memoize.", evidence_ids: ["ev-002"]}
    - {statement: "You want a small, dependency-free helper set for collections and objects in browsers or Node.js.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need Lodash's larger method set, lazy chaining performance work, or modern native-equivalent utilities.", evidence_ids: ["ev-002"]}
    - {statement: "Your framework already supplies collection helpers, making a separate utility import redundant.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Underscore is small and stable, but its API surface is narrower than Lodash and overlaps heavily with modern native methods.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:backbone", relation: "works_with", status: "conditional", conditions: "Backbone.js historically delegates collection and object utilities to Underscore.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:typescript", relation: "works_with", status: "conditional", conditions: "TypeScript projects consume Underscore types via the DefinitelyTyped underscore type definitions.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:lodash", relation: "alternative_to", status: "conditional", conditions: "Both are JavaScript utility libraries for collections and objects; Lodash offers a larger API while Underscore is a smaller dependency-free set.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Underscore runs in-process; avoid _.template with untrusted input and validate data before merging it into trusted objects."
evidence:
  - {id: "ev-001", claim: "Underscore.js is distributed under the MIT License in the jashkenas/underscore repository on GitHub.", source_url: "https://github.com/jashkenas/underscore/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Underscore.js site documents collection, array, function, object, utility, and chaining helpers.", source_url: "https://underscorejs.org/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"Official jashkenas/underscore release 1.13.8 confirms latest stable version 1.13.8.","source_url":"https://github.com/jashkenas/underscore/releases/tag/1.13.8","source_tier":"tier1_official_primary","version_scope":"1.13.8","observed_at":"2026-12-15"}
  - id: ev-004
    claim: 'Official jashkenas/underscore releases page publishes the 1.x release history used for tracked majors.'
    source_url: https://github.com/jashkenas/underscore/releases
    source_tier: tier1_official_primary
    version_scope: 1.x
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official Underscore.js releases."
  - "Backbone-relative version compatibility for each Underscore release was not pinned in this revision."
spec:
  package_ecosystem: "npm"
  package_name: "underscore"
  install_command: "npm install underscore"
  module_formats: ["esm", "cjs"]
  typescript_types: "definitely_typed"
---

# Underscore.js

## Overview
Underscore is a JavaScript library providing a whole mess of useful functional programming helpers for collections, objects, and functions, without extending built-in prototypes. It pairs historically with Backbone.js models and views, where Backbone delegates collection utilities to Underscore.

## When to use
- Existing Backbone-era or jQuery-era code using `_.each`, `_.map`, `_.filter`, `_.where`, or `_.extend`.
- Small scripts needing a dependency-free helper set in browser or Node.js.

## When to avoid
- New code needing Lodash's broader utilities, performance tuning, or ES-module-first ergonomics.
- Tasks native Array/Object methods already cover cleanly.

## Installation and setup
```bash
npm install underscore
```

## Configuration and usage
```typescript
import _ from "underscore";

const admins = _.where(users, { role: "admin" });
const names = _.pluck(admins, "name");
const memo = _.memoize((n: number) => n * 2);
```

## Limitations and trade-offs
- Underscore is small and stable, but its API surface is narrower than Lodash and overlaps heavily with modern native methods.
- No first-party modern chaining or lazy-evaluation performance layer comparable to Lodash.
- New projects typically choose Lodash, Ramda, or native APIs instead.

## Security and trust
- Underscore runs in-process; avoid `_.template` with untrusted input and validate data before merging it into trusted objects.
- Guard `_.extend` and similar merges against prototype pollution from untrusted payloads.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Underscore 1.x is the current long-lived line; pin a version and check release notes before upgrading Backbone stacks.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Underscore.js is distributed under the MIT License in the jashkenas/underscore repository on GitHub. | https://github.com/jashkenas/underscore/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Underscore.js site documents collection, array, function, object, utility, and chaining helpers. | https://underscorejs.org/ | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Underscore.js releases. Backbone-relative version compatibility for each Underscore release was not pinned in this revision.
