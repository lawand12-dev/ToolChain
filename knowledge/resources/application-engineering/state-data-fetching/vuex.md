---
schema_version: "2.0.0"
id: "tech:vuex"
record_revision: 2
kind: "library"
name: "Vuex"
aliases: ["Vuex 4"]
summary: "Centralized state-management library for Vue applications using a single store tree with mutations, actions, modules, and getters."
primary_category: "application-engineering"
subcategory: "state-data-fetching"
tags: ["open-source", "javascript", "typescript", "vue", "state-management", "frontend"]
maintainer: {name: "Vue core team", type: "community", url: "https://vuex.vuejs.org"}
external_ids: {npm_package: "vuex", purl: "pkg:npm/vuex", github_repo: "vuejs/vuex"}
links: {official_site: "https://vuex.vuejs.org", documentation: "https://vuex.vuejs.org/guide", repository: "https://github.com/vuejs/vuex", changelog: null, pricing: null, security_advisories: null}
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
  state: "maintenance"
  replaced_by: null
  note: "Vuex is in maintenance mode: Vuex 3 and 4 will still be maintained but new functionality is unlikely; Pinia is recommended for new apps."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "4.1.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2015-12-06'
    - major: '1'
      status: eol
      released_at: '2016-09-30'
      snapshot_path: "knowledge/versions/tech-vuex/1.md"
      migration_url: "https://registry.npmjs.org/vuex"
    - major: '2'
      status: eol
      released_at: '2016-09-30'
      snapshot_path: "knowledge/versions/tech-vuex/2.md"
      migration_url: "https://registry.npmjs.org/vuex"
    - major: '3'
      status: unknown
      released_at: '2017-10-11'
    - major: '4'
      status: current
      released_at: '2021-02-02'
fit:
  use_when:
    - {statement: "You maintain an existing Vue 2 or Vue 3 application whose store uses Vuex modules, mutations, and actions.", evidence_ids: ["ev-002"]}
    - {statement: "You need Vuex's strict mutation-based state changes and DevTools time-travel for a legacy codebase.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You are starting a new Vue application; official Vue guidance recommends Pinia instead of Vuex.", evidence_ids: ["ev-002"]}
    - {statement: "You expect new Vuex features or a Vuex 5 release; the official docs say new functionality is unlikely.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Vuex remains maintained for existing apps but is in maintenance mode with Pinia as the new default.", evidence_ids: ["ev-002"]}
    - {statement: "Mutation/action/module boilerplate is heavier than Pinia stores for most new Vue code.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:vue", relation: "requires", status: "verified", conditions: "Vuex stores are Vue application state consumed by Vue components.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:pinia", relation: "alternative_to", status: "conditional", conditions: "Pinia is the Vue core team's current default state library; Vuex is in maintenance mode for existing apps.", evidence_ids: ["ev-002"]}
  - target_id: "tech:redux"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both manage predictable application state; Vuex is Vue-specific while Redux is UI-layer agnostic."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Vuex mutations receive payloads from app code; validate untrusted payloads before committing them to the store."
evidence:
  - {id: "ev-001", claim: "Vuex is distributed under the MIT License in the vuejs/vuex repository on GitHub.", source_url: "https://github.com/vuejs/vuex/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Vuex documentation states Pinia is now the default and Vuex 3 and 4 will still be maintained without likely new functionality.", source_url: "https://vuex.vuejs.org/guide", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official vuejs/vuex release v4.1.0 confirms latest stable version 4.1.0.", source_url: "https://github.com/vuejs/vuex/releases/tag/v4.1.0", source_tier: "tier1_official_primary", version_scope: "4.1.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official vuejs/vuex releases page publishes the 4.x release history used for tracked majors."
    source_url: "https://github.com/vuejs/vuex/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official vuejs/vuex releases page lists versioned releases."
    source_url: "https://github.com/vuejs/vuex/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Redux site describes Redux as a JS library for predictable and maintainable global state management that works with any UI layer."
    source_url: "https://redux.js.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official Vuex releases."
  - "The end-of-support horizon for Vuex 3 and 4 maintenance was not pinned in this revision."
spec:
  package_ecosystem: "npm"
  package_name: "vuex"
  install_command: "npm install vuex"
  module_formats: ["esm", "cjs"]
  typescript_types: "bundled"
---

# Vuex

## Overview
Vuex is the previous official state-management library for Vue. It centralises application state in a single store tree updated through mutations, with actions for async work, getters for derived state, and namespaced modules for larger applications.

## When to use
- Existing Vue 2 or Vue 3 applications already built on Vuex modules, mutations, and actions.
- Legacy codebases that rely on Vuex strict mode, plugins, or DevTools integration.

## When to avoid
- New Vue applications: official Vue guidance recommends Pinia, and Vuex is in maintenance mode.
- Projects expecting new Vuex features; Vuex 3 and 4 will be maintained but new functionality is unlikely.

## Installation and setup
```bash
npm install vuex
```

## Configuration and usage
Create a store with state, mutations, and actions:

```javascript
import { createStore } from "vuex";

const store = createStore({
  state: { count: 0 },
  mutations: {
    increment(state) { state.count += 1; },
  },
  actions: {
    incrementAsync({ commit }) {
      setTimeout(() => commit("increment"), 100);
    },
  },
});
```

## Limitations and trade-offs
- Maintenance-mode status: correct for legacy apps, but new Vue work should start on Pinia.
- Mutations, modules, and namespace wiring add boilerplate compared with Pinia stores.
- TypeScript support requires more manual typing than Pinia's inferred stores.

## Security and trust
- Validate payloads from user input before committing mutations; the store does not sanitise them.
- Keep vuex patched for existing apps, and plan Pinia migration rather than expanding Vuex surface.
- License claims are evidenced by ev-001 and product claims by ev-002.

## Version notes
- Vuex 4 targets Vue 3 and Vuex 3 targets Vue 2; match the store major to your Vue major.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Vuex is distributed under the MIT License in the vuejs/vuex repository on GitHub. | https://github.com/vuejs/vuex/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Vuex documentation states Pinia is now the default and Vuex 3 and 4 will still be maintained without likely new functionality. | https://vuex.vuejs.org/guide | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Vuex releases. The end-of-support horizon for Vuex 3 and 4 maintenance was not pinned in this revision.
