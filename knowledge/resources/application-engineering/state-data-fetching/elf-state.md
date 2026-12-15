---
schema_version: "2.0.0"
id: "tech:elf-state"
record_revision: 2
kind: "library"
name: "Elf"
aliases: []
summary: "Reactive state management library from NGNEAT built on RxJS, providing stores, entities, and plugins for predictable client-state management in TypeScript applications."
primary_category: "application-engineering"
subcategory: "state-data-fetching"
tags: ["open-source", "typescript", "javascript", "state-management", "frontend"]
maintainer: {name: "NGNEAT contributors", type: "community", url: "https://github.com/ngneat/elf"}
external_ids: {npm_package: "@ngneat/elf", purl: "pkg:npm/%40ngneat/elf", github_repo: "ngneat/elf"}
links: {official_site: null, documentation: null, repository: "https://github.com/ngneat/elf", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source state library published as @ngneat/elf."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["browser"]
languages: ["TypeScript"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "Elf is in maintenance; NGNEAT publishes it more slowly than its Angular utilities, so check release cadence before adopting."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.5.1"
  lts: null
  tracked_majors:
    - major: '1'
      status: unknown
      released_at: "2021-11-27"
    - major: '2'
      status: current
      released_at: "2022-05-12"
fit:
  use_when:
    - {statement: "Your TypeScript or Angular app wants RxJS stores, entities, and plugins without Redux boilerplate.", evidence_ids: ["ev-002"]}
    - {statement: "You are part of the NGNEAT ecosystem and want Elf's store and entity APIs.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a fast-moving state ecosystem with many plugins; Elf releases are slower.", evidence_ids: ["ev-002"]}
    - {statement: "Your state is server fetching and caching, which a data library handles directly.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Elf offers clean RxJS stores and entities, traded against a maintenance cadence and a smaller plugin ecosystem.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:angular", relation: "works_with", status: "conditional", conditions: "Elf is commonly used in Angular applications alongside NGNEAT utilities.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:ngrx", relation: "alternative_to", status: "conditional", conditions: "NgRx is the larger Angular Redux-style ecosystem; Elf provides RxJS stores and entities with less boilerplate.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:rxjs", relation: "works_with", status: "conditional", conditions: "Elf stores are built on RxJS observables, so Elf integrates with RxJS streams in Angular applications.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["browser_dom_access"]
  trust_notes: "Elf runs in-process in the browser: never persist secrets into stores synced to storage, and pin @ngneat/elf with RxJS."
evidence:
  - {id: "ev-001", claim: "The ngneat/elf repository distributes Elf under the MIT License.", source_url: "https://github.com/ngneat/elf", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The ngneat/elf repository describes Elf as a reactive state management library built on RxJS with stores and entities.", source_url: "https://github.com/ngneat/elf", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"npm registry confirms @ngneat/elf latest stable version 2.5.1 (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/@ngneat%2felf","source_tier":"tier2_registry_advisory","version_scope":"2.5.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:elf-state: versions.tracked_majors (source: https://registry.npmjs.org/%40ngneat%2Felf).'
    source_url: https://registry.npmjs.org/%40ngneat%2Felf
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable Elf version was not verified in this revision; check official Elf releases."
  - "Exact latest stable @ngneat/elf version was not verified in this revision; check npm and the ngneat/elf releases."
spec:
  package_ecosystem: "npm"
  package_name: "@ngneat/elf"
  install_command: "npm install @ngneat/elf"
  module_formats: ["esm"]
  runtime_requirements: "TypeScript application with RxJS"
  typescript_types: "bundled"
  zero_dependencies: false
---
# Elf
## Overview
Elf is NGNEAT's reactive state management library.
State is created with `createState` and built into stores.
Stores expose observable slices and entity collections.
Plugins add persistence, devtools, and request-state helpers.
Releases are on a maintenance cadence.
## When to use
- Your TypeScript or Angular app wants RxJS stores, entities, and plugins without Redux boilerplate.
- You are part of the NGNEAT ecosystem and want Elf's store and entity APIs.
- See the fit evidence IDs in the frontmatter for the documented basis.
## When to avoid
- You need a fast-moving state ecosystem with many plugins; Elf releases are slower.
- Your state is server fetching and caching, which a data library handles directly.
## Installation and setup
Install Elf from npm:
```bash
npm install @ngneat/elf
```
## Configuration and usage
Create a store and select a slice as a stream:
```typescript
import {createState, select} from '@ngneat/elf';
const state = createState({count: 0});
const store = state.build();
store.pipe(select((s) => s.count)).subscribe((n) => console.log(n));
store.update((s) => ({count: s.count + 1}));
```
Use `@ngneat/elf-entities` for normalized entity collections.
## Limitations and trade-offs
- Maintenance cadence; check releases before depending on new features.
- RxJS knowledge is required for idiomatic use.
- Optional entity and plugin packages must be pinned separately.
- Persisted state must exclude secrets and handle schema versions.
## Security and trust
- Elf runs in-process in the browser: never persist secrets into stores synced to storage, and pin @ngneat/elf with RxJS.
- License and pricing claims are evidenced by ev-001; product claims by ev-002.
## Version notes
- Elf is in maintenance; pin @ngneat/elf with your RxJS version.
- Pin optional entity/plugin packages to compatible versions.
- Exact latest-stable versions are not pinned where unverified; see Unknowns.
## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | The ngneat/elf repository distributes Elf under the MIT License. | https://github.com/ngneat/elf | 2026-12-11 |
| `ev-002` | The ngneat/elf repository describes Elf as a reactive state management library built on RxJS with stores and entities. | https://github.com/ngneat/elf | 2026-12-11 |
**Unknowns:** Exact latest stable Elf version was not verified in this revision; check official Elf releases. Exact latest stable @ngneat/elf version was not verified in this revision; check npm and the ngneat/elf releases.
