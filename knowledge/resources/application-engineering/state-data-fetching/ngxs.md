---
schema_version: "2.0.0"
id: "tech:ngxs"
record_revision: 1
kind: "library"
name: "NGXS"
aliases: []
summary: "State management library for Angular built on RxJS and TypeScript, providing actions, state slices, selectors, and plugin middleware inspired by Redux patterns."
primary_category: "application-engineering"
subcategory: "state-data-fetching"
tags: ["open-source", "typescript", "javascript", "state-management", "frontend"]
maintainer: {name: "NGXS contributors", type: "community", url: "https://www.ngxs.io"}
external_ids: {npm_package: "@ngxs/store", purl: "pkg:npm/%40ngxs/store", github_repo: "ngxs/store"}
links: {official_site: "https://www.ngxs.io", documentation: "https://www.ngxs.io/concepts", repository: "https://github.com/ngxs/store", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source Angular state library."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["browser"]
languages: ["TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "NGXS publishes Angular-versioned packages; pin @ngxs/store to your Angular major."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "22.0.0"
  lts: null
  tracked_majors:
    - major: '2'
      status: eol
      released_at: '2018-03-27'
    - major: '3'
      status: unknown
      released_at: '2018-05-04'
    - major: '18'
      status: unknown
      released_at: '2024-06-10'
    - major: '19'
      status: unknown
      released_at: '2024-12-03'
    - major: '20'
      status: unknown
      released_at: '2025-06-16'
    - major: '21'
      status: unknown
      released_at: '2025-12-17'
    - major: '22'
      status: current
      released_at: '2026-07-01'
fit:
  use_when:
    - {statement: "Your Angular app wants actions, state slices, and selectors with RxJS streams.", evidence_ids: ["ev-002"]}
    - {statement: "Your team prefers NGXS classes and decorators over NgRx boilerplate for state.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You are not building an Angular application; NGXS targets Angular.", evidence_ids: ["ev-002"]}
    - {statement: "Your state is mostly server-state caching, which data-fetching libraries handle.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "NGXS keeps Angular state concise with streams, traded against decorator conventions and Angular-major version pinning.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:angular", relation: "works_with", status: "verified", conditions: "NGXS is an Angular state library integrated with Angular DI and RxJS.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:ngrx", relation: "alternative_to", status: "conditional", conditions: "NgRx provides Redux-style actions and effects with more boilerplate; NGXS uses state classes and streams.", evidence_ids: ["ev-002"]}
  - target_id: tech:tslib
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["browser_dom_access"]
  trust_notes: "NGXS runs in the browser in-process: never store secrets in state slices that persist, and pin @ngxs/store to your Angular version."
evidence:
  - {id: "ev-001", claim: "The ngxs/store repository distributes NGXS under the MIT License.", source_url: "https://github.com/ngxs/store", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official NGXS site describes actions, state, selectors, and plugins for Angular state management.", source_url: "https://www.ngxs.io", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"npm registry confirms @ngxs/store latest stable version 22.0.0 (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/@ngxs%2fstore","source_tier":"tier2_registry_advisory","version_scope":"22.0.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:ngxs: versions.tracked_majors (source: https://registry.npmjs.org/%40ngxs%2Fstore).'
    source_url: https://registry.npmjs.org/%40ngxs%2Fstore
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:tslib for tech:ngxs: npm registry dependencies of @ngxs/store@22.0.0: ^2.3.0 (source: https://registry.npmjs.org/%40ngxs%2Fstore).'
    source_url: https://registry.npmjs.org/%40ngxs%2Fstore
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/%40ngxs%2Fstore). npm time: major 2 last published 2018-04-05; major 18 first published 2024-06-10; zero publishes since'
    source_url: https://registry.npmjs.org/%40ngxs%2Fstore
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable NGXS version was not verified in this revision; check official NGXS releases."
  - "Exact @ngxs/store version per Angular major was not pinned in this revision; check the installed Angular major."
spec:
  package_ecosystem: "npm"
  package_name: "@ngxs/store"
  install_command: "npm install @ngxs/store"
  module_formats: ["esm"]
  runtime_requirements: "Angular application with RxJS; version must match the Angular major"
  typescript_types: "bundled"
  zero_dependencies: false
---
# NGXS
## Overview
NGXS is a state management library for Angular.
State lives in decorated classes with action handlers.
Selectors expose RxJS streams of state slices.
Plugins add logging, persistence, or devtools hooks.
It follows Redux-like unidirectional data flow.
## When to use
- Your Angular app wants actions, state slices, and selectors with RxJS streams.
- Your team prefers NGXS classes and decorators over NgRx boilerplate for state.
- See the fit evidence IDs in the frontmatter for the documented basis.
## When to avoid
- You are not building an Angular application; NGXS targets Angular.
- Your state is mostly server-state caching, which data-fetching libraries handle.
## Installation and setup
Install NGXS for your Angular version:
```bash
npm install @ngxs/store
```
## Configuration and usage
Define a small state class with an action handler:
```typescript
import {Action, Selector, State, StateContext} from '@ngxs/store';
@State<string>({name: 'greeting', defaults: 'hello'})
export class GreetingState {
  @Selector() static greeting(state: string) { return state; }
  @Action(String)
  set(ctx: StateContext<string>) { ctx.setState('hi'); }
}
```
Dispatch actions through the injected `Store` service.
## Limitations and trade-offs
- Decorators and classes are Angular-specific conventions.
- Packages are versioned per Angular major and must be pinned.
- Server-state caching is out of scope and needs a fetching layer.
- Persistence plugins must exclude secrets from stored slices.
## Security and trust
- NGXS runs in the browser in-process: never store secrets in state slices that persist, and pin @ngxs/store to your Angular version.
- License and pricing claims are evidenced by ev-001; product claims by ev-002.
## Version notes
- Pin @ngxs/store to the same major train as Angular.
- Upgrade Angular and NGXS together in staging.
- Exact latest-stable versions are not pinned where unverified; see Unknowns.
## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | The ngxs/store repository distributes NGXS under the MIT License. | https://github.com/ngxs/store | 2026-12-11 |
| `ev-002` | The official NGXS site describes actions, state, selectors, and plugins for Angular state management. | https://www.ngxs.io | 2026-12-11 |
**Unknowns:** Exact latest stable NGXS version was not verified in this revision; check official NGXS releases. Exact @ngxs/store version per Angular major was not pinned in this revision; check the installed Angular major.
