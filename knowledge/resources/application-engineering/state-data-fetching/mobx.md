---
schema_version: "2.0.0"
id: "tech:mobx"
record_revision: 2
kind: "library"
name: "MobX"
aliases: ["MobX State Management"]
summary: "Observable-based state management that transparently tracks data access and updates React components only when the state they use changes."
primary_category: "application-engineering"
subcategory: "state-data-fetching"
tags: ["open-source", "typescript", "javascript", "state-management", "react"]
maintainer:
  name: "MobX Team"
  type: "community"
  url: "https://mobx.js.org"
external_ids:
  npm_package: "mobx"
  purl: "pkg:npm/mobx"
  github_repo: "mobxjs/mobx"
links:
  official_site: "https://mobx.js.org"
  documentation: "https://mobx.js.org/getting-started.html"
  repository: "https://github.com/mobxjs/mobx"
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
platforms: ["browser"]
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
  latest_stable: "7.1.8"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2016-02-19'
    - major: '2'
      status: eol
      released_at: '2016-02-26'
      snapshot_path: "knowledge/versions/tech-mobx/2.md"
      migration_url: "https://registry.npmjs.org/mobx"
    - major: '3'
      status: eol
      released_at: '2017-01-09'
      snapshot_path: "knowledge/versions/tech-mobx/3.md"
      migration_url: "https://registry.npmjs.org/mobx"
    - major: '4'
      status: eol
      released_at: '2018-03-12'
      snapshot_path: "knowledge/versions/tech-mobx/4.md"
      migration_url: "https://registry.npmjs.org/mobx"
    - major: '5'
      status: eol
      released_at: '2018-06-07'
      snapshot_path: "knowledge/versions/tech-mobx/5.md"
      migration_url: "https://registry.npmjs.org/mobx"
    - major: '6'
      status: unknown
      released_at: '2020-09-30'
    - major: '7'
      status: current
      released_at: '2026-07-30'
fit:
  use_when:
    - {statement: "Your models are naturally object graphs that should react transparently when mutated through actions.", evidence_ids: ["ev-002"]}
    - {statement: "You want fine-grained reactivity without writing selectors or normalizing state into slices.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your team prefers explicit unidirectional data flow and immutable updates enforced by the library.", evidence_ids: ["ev-002"]}
    - {statement: "Server rendering shares observable instances across requests unless you scope stores per request.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Transparent reactivity minimizes boilerplate but can hide exactly which observables a component depends on.", evidence_ids: ["ev-002"]}
    - {statement: "Mutable observable models contrast with Redux-style immutability, changing debugging conventions.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:react", relation: "works_with", status: "verified", conditions: "MobX integrates with React via mobx-react-lite observer components.", evidence_ids: ["ev-002"]}
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Use TypeScript 5.0 or higher without experimentalDecorators enabled for MobX modern decorator support."
    status: "verified"
    evidence_ids: ["ev-006"]
  - target_id: "tech:vite"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Documented Vite setup uses the React plugin with proposal-decorators enabled for MobX decorator classes."
    status: "verified"
    evidence_ids: ["ev-007"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Observables holding session data must not leak across SSR requests; create stores per request."
evidence:
  - {id: "ev-001", claim: "MobX is distributed under the MIT License in the mobxjs/mobx repository on GitHub.", source_url: "https://github.com/mobxjs/mobx/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official documentation for MobX describes its purpose, installation, and core APIs at the official site.", source_url: "https://mobx.js.org/getting-started.html", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official mobxjs/mobx release mobx@7.1.8 confirms latest stable version 7.1.8.", source_url: "https://github.com/mobxjs/mobx/releases/tag/mobx%407.1.8", source_tier: "tier1_official_primary", version_scope: "7.1.8", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official mobxjs/mobx releases page publishes the versioned release history used for tracked majors."
    source_url: "https://github.com/mobxjs/mobx/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official mobxjs/mobx releases page lists versioned MobX releases used for tracked majors."
    source_url: "https://github.com/mobxjs/mobx/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official MobX decorator documentation states 2022.3 decorators are supported in TypeScript 5.0 and higher, with the experimentalDecorators flag NOT enabled."
    source_url: "https://raw.githubusercontent.com/mobxjs/mobx/main/docs/enabling-decorators.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official MobX decorator documentation gives a Vite configuration example enabling the Babel proposal-decorators plugin for MobX decorators."
    source_url: "https://mobx.js.org/enabling-decorators.html"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable exact patch version was not pinned in this record: Exact latest stable patch version at review time."
spec:
  package_ecosystem: "npm"
  package_name: "mobx"
  install_command: "npm install mobx"
  module_formats: ["esm", "cjs"]
  typescript_types: "bundled"
---

# MobX

## Overview
MobX uses observable objects, computed values, reactions, and actions. Derivations automatically track the observables they read and re-run when those values change, integrating with React through observer-wrapped components.

## When to use
- Your models are naturally object graphs that should react transparently when mutated through actions.
- You want fine-grained reactivity without writing selectors or normalizing state into slices.
- See the fit evidence IDs in the frontmatter for the documented basis of these conditions.

## When to avoid
- Your team prefers explicit unidirectional data flow and immutable updates enforced by the library.
- Server rendering shares observable instances across requests unless you scope stores per request.

## Installation and setup
```bash
npm install mobx
```

## Configuration and usage
```typescript
import { makeAutoObservable } from "mobx";

class Counter {
  count = 0;

  constructor() {
    makeAutoObservable(this);
  }

  increment() {
    this.count += 1;
  }
}

const counter = new Counter();
counter.increment();
```

## Limitations and trade-offs
- Transparent reactivity minimizes boilerplate but can hide exactly which observables a component depends on.
- Mutable observable models contrast with Redux-style immutability, changing debugging conventions.
- Implicit dependency tracking can make render debugging less obvious than explicit selectors.
- Mutable-by-default models need team rules for where mutations are allowed (actions).

## Security and trust
- Observables holding session data must not leak across SSR requests; create stores per request.
- Validate data entering observable models from APIs before rendering it in observer components.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Latest stable patch was not pinned in this record; MobX follows semantic versioning for the mobx package.
- Exact latest-stable patch versions are not pinned in this record where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | MIT license in official repository | mobxjs/mobx LICENSE | 2026-12-11 |
| `ev-002` | Official documentation and core API description | https://mobx.js.org/getting-started.html | 2026-12-11 |

**Unknowns:** Latest stable exact patch version was not pinned in this record: Exact latest stable patch version at review time.
