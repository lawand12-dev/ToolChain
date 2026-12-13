---
schema_version: "2.0.0"
id: "tech:ngrx"
record_revision: 1
kind: "library"
name: "NgRx"
aliases: ["@ngrx/store", "NgRx Platform"]
summary: "NgRx is a reactive state-management library for Angular built on RxJS that provides stores, effects, reducers, selectors, and devtools for complex client state."
primary_category: "application-engineering"
subcategory: "state-data-fetching"
tags: ["open-source", "typescript", "javascript", "state-management", "frontend"]
maintainer: {name: "NgRx contributors", type: "community", url: "https://ngrx.io"}
external_ids: {context7_id: "/ngrx/platform", npm_package: "@ngrx/store", purl: "pkg:npm/%40ngrx/store", github_repo: "ngrx/platform"}
links: {official_site: "https://ngrx.io", documentation: "https://ngrx.io/guide/store", repository: "https://github.com/ngrx/platform", changelog: null, pricing: null, security_advisories: null}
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
languages: ["TypeScript", "JavaScript"]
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
  latest_stable: "22.0.1"
  tracked_majors: [{"major": "22", "status": "current", "released_at": "2026-08-24"}]
  lts: null
fit:
  use_when:
    - {statement: "You are building a complex Angular app and want RxJS-based stores, effects, and selectors with Redux-style predictability.", evidence_ids: ["ev-002"]}
    - {statement: "Your team needs NgRx devtools, entity state, or router-store integration for large client state.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your app is not Angular; NgRx is built for Angular/RxJS applications.", evidence_ids: ["ev-002"]}
    - {statement: "Your shared state is small and local; Angular signals/services or a lighter store would be far less machinery.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "NgRx gives Angular apps rigorous reactive state management, at the cost of actions/reducers/effects boilerplate and RxJS fluency.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:angular", relation: "works_with", status: "verified", conditions: "NgRx store/effects integrate with Angular applications and dependency injection.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:rxjs", relation: "requires", status: "verified", conditions: "NgRx is built on RxJS observables for actions, effects, and selectors.", evidence_ids: ["ev-002"]}
  - target_id: tech:tslib
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "NgRx actions/effects run in the browser; validate payloads from APIs/users before reducing them into state and never store secrets in the store."
evidence:
  - {id: "ev-001", claim: "NgRx is distributed under the MIT License in the ngrx/platform repository on GitHub.", source_url: "https://github.com/ngrx/platform/blob/main/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official NgRx store guide covers actions, reducers, selectors, effects, and wiring the store into Angular applications.", source_url: "https://ngrx.io/guide/store", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"npm registry confirms @ngrx/store latest stable version 22.0.1 (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/@ngrx%2fstore","source_tier":"tier2_registry_advisory","version_scope":"22.0.1","observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "Tracked majors (22) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://registry.npmjs.org/%40ngrx%2Fstore", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-005", "claim": "Tracked majors (22) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://registry.npmjs.org/%40ngrx%2Fstore", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:tslib for tech:ngrx: npm registry dependencies of @ngrx/store@22.0.1: ^2.0.0 (source: https://registry.npmjs.org/%40ngrx%2Fstore).'
    source_url: https://registry.npmjs.org/%40ngrx%2Fstore
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check official NgRx releases."
spec:
  package_ecosystem: "npm"
  package_name: "@ngrx/store"
  install_command: "npm install @ngrx/store @ngrx/effects"
  module_formats: ["esm"]
  runtime_requirements: "Angular application with RxJS"
  typescript_types: "bundled"
---

# NgRx

## Overview
NgRx is a reactive state-management library for Angular inspired by Redux and built on RxJS. Features are modelled as actions, reducers, and selectors in a store, effects handle side effects as observable streams, and the NgRx platform adds entity, router-store, and devtools packages.

## When to use
- You are building a complex Angular app and want RxJS-based stores, effects, and selectors with Redux-style predictability.
- Your team needs NgRx devtools, entity state, or router-store integration for large client state.
- See the fit evidence IDs in the frontmatter for the documented basis of these conditions.

## When to avoid
- Your app is not Angular; NgRx is built for Angular/RxJS applications.
- Your shared state is small and local; Angular signals/services or a lighter store would be far less machinery.

## Installation and setup
Install the core NgRx packages into an Angular project:

```bash
npm install @ngrx/store @ngrx/effects
```

## Configuration and usage
```typescript
import { createAction, createReducer, on } from '@ngrx/store';

export const increment = createAction('[Counter] Increment');

export const counterReducer = createReducer(
  0,
  on(increment, (state) => state + 1)
);
```

## Limitations and trade-offs
- NgRx gives Angular apps rigorous reactive state management, at the cost of actions/reducers/effects boilerplate and RxJS fluency.
- NgRx ceremony (actions, reducers, selectors, effects) pays off only for genuinely complex shared state.
- Keeping @ngrx/* packages aligned with the Angular major version is an ongoing upgrade task.

## Security and trust
- NgRx actions/effects run in the browser; validate payloads from APIs/users before reducing them into state and never store secrets in the store.
- Validate effect payloads and API responses before dispatch, keep secrets out of state/devtools, and patch @ngrx/* with Angular updates.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- NgRx follows semantic versioning aligned with Angular majors; check NgRx migration guides on upgrades.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | NgRx is distributed under the MIT License in the ngrx/platform repository on GitHub. | https://github.com/ngrx/platform/blob/main/LICENSE | 2026-12-11 |
| `ev-002` | Official NgRx store guide covers actions, reducers, selectors, effects, and wiring the store into Angular applications. | https://ngrx.io/guide/store | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check official NgRx releases.
