---
schema_version: "2.0.0"
id: "tech:akita"
record_revision: 2
kind: "library"
name: "Akita"
aliases: []
summary: "Reactive state management library for Angular and TypeScript, built on RxJS with entity stores, immutable updates, and query helpers for normalized collections."
primary_category: "application-engineering"
subcategory: "state-data-fetching"
tags: ["open-source", "typescript", "javascript", "state-management", "frontend"]
maintainer: {name: "Akita contributors", type: "community", url: "https://datorama.github.io/akita/"}
external_ids: {npm_package: "@datorama/akita", purl: "pkg:npm/%40datorama/akita", github_repo: "datorama/akita"}
links: {official_site: "https://datorama.github.io/akita/", documentation: "https://salesforce.github.io/akita/", repository: "https://github.com/datorama/akita", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source state library."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["browser"]
languages: ["TypeScript"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "Akita is in maintenance with slow upstream activity; Angular teams should weigh newer state options for greenfield work."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "8.0.1"
  lts: null
  tracked_majors: [{"major": "8", "status": "current", "released_at": "2023-01-09"}]
fit:
  use_when:
    - {statement: "Your Angular app uses RxJS entity stores with Akita queries and immutable updates.", evidence_ids: ["ev-002"]}
    - {statement: "You maintain an existing Akita codebase and need its store/query patterns.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You are starting greenfield Angular state work; maintained alternatives move faster.", evidence_ids: ["ev-002"]}
    - {statement: "Your app is not TypeScript/Angular; Akita targets that ecosystem.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Akita gives productive RxJS entity stores, traded against maintenance-mode upstream and Angular-version pinning.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:rxjs", relation: "works_with", status: "verified", conditions: "Akita is built on RxJS observable stores and query streams.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:ngrx", relation: "alternative_to", status: "conditional", conditions: "NgRx is the actively developed Angular Redux-style option; Akita offers RxJS entity stores in maintenance.", evidence_ids: ["ev-002"]}
  - target_id: "tech:angular"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Akita README explicitly lists Angular among supported application frameworks."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["browser_dom_access"]
  trust_notes: "Akita runs in-process in the browser: keep secrets out of persisted stores, validate external data before adding entities, and pin @datorama/akita versions."
evidence:
  - {id: "ev-001", claim: "The datorama/akita repository distributes Akita under the MIT License.", source_url: "https://github.com/datorama/akita", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Akita documentation describes RxJS stores, entity management, and query helpers for Angular and TypeScript.", source_url: "https://datorama.github.io/akita/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official datorama/akita releases page publishes versioned Akita releases.", source_url: "https://github.com/datorama/akita/releases", source_tier: "tier1_official_primary", version_scope: "8.x", observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official datorama/akita releases page publishes the 8.x release history used for tracked majors.", source_url: "https://github.com/datorama/akita/releases", source_tier: "tier1_official_primary", version_scope: "8.x", observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official datorama/akita repository publishes Akita, a state management pattern built on RxJS for Angular, React, Vue, and vanilla JS applications."
    source_url: "https://github.com/datorama/akita"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Akita README states whether it is Angular, React, Vue, Web Components or plain vanilla JS, Akita can do the heavy lifting."
    source_url: "https://raw.githubusercontent.com/datorama/akita/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable Akita version was not verified in this revision; check official Akita releases."
  - "Exact latest stable @datorama/akita version was not verified in this revision; check npm and the Akita releases."
spec:
  package_ecosystem: "npm"
  package_name: "@datorama/akita"
  install_command: "npm install @datorama/akita"
  module_formats: ["esm"]
  runtime_requirements: "TypeScript app with RxJS; commonly paired with Angular"
  typescript_types: "bundled"
  zero_dependencies: false
---
# Akita
## Overview
Akita is a reactive state library built on RxJS.
Stores hold immutable state and emit updates as observables.
Entity stores manage normalized collections with queries.
It is commonly used with Angular services and components.
Upstream development is in maintenance mode.
## When to use
- Your Angular app uses RxJS entity stores with Akita queries and immutable updates.
- You maintain an existing Akita codebase and need its store/query patterns.
- See the fit evidence IDs in the frontmatter for the documented basis.
## When to avoid
- You are starting greenfield Angular state work; maintained alternatives move faster.
- Your app is not TypeScript/Angular; Akita targets that ecosystem.
## Installation and setup
Install Akita from npm:
```bash
npm install @datorama/akita
```
## Configuration and usage
Create a store and query its state as a stream:
```typescript
import {createStore, select, withHooks} from '@datorama/akita';
const store = createStore({count: 0});
store.select(select((s) => s.count)).subscribe((n) => console.log(n));
store.update({count: 1});
```
Use entity stores from `@datorama/akita` for normalized collections.
## Limitations and trade-offs
- Maintenance-mode upstream; new Angular majors may lag.
- RxJS experience is required to use queries idiomatically.
- Persisted Akita state must exclude secrets and stale schemas.
- Check compatibility before upgrading Angular majors.
## Security and trust
- Akita runs in-process in the browser: keep secrets out of persisted stores, validate external data before adding entities, and pin @datorama/akita versions.
- License and pricing claims are evidenced by ev-001; product claims by ev-002.
## Version notes
- Akita is in maintenance; pin @datorama/akita with RxJS and Angular.
- Test upgrades in staging before moving majors.
- Exact latest-stable versions are not pinned where unverified; see Unknowns.
## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | The datorama/akita repository distributes Akita under the MIT License. | https://github.com/datorama/akita | 2026-12-11 |
| `ev-002` | Official Akita documentation describes RxJS stores, entity management, and query helpers for Angular and TypeScript. | https://datorama.github.io/akita/ | 2026-12-11 |
**Unknowns:** Exact latest stable Akita version was not verified in this revision; check official Akita releases. Exact latest stable @datorama/akita version was not verified in this revision; check npm and the Akita releases.
