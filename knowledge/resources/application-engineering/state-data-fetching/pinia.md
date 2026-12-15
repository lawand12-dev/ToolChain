---
schema_version: "2.0.0"
id: "tech:pinia"
record_revision: 2
kind: "library"
name: "Pinia"
aliases: ["Pinia State for Vue"]
summary: "Official Vue state management library with typed stores, DevTools support, and a simple API built on Vue's reactivity system."
primary_category: "application-engineering"
subcategory: "state-data-fetching"
tags: ["open-source", "vue", "typescript", "javascript", "state-management"]
maintainer:
  name: "Vue.js Team"
  type: "community"
  url: "https://pinia.vuejs.org"
external_ids:
  context7_id: "/vuejs/pinia"
  npm_package: "pinia"
  purl: "pkg:npm/pinia"
  github_repo: "vuejs/pinia"
links:
  official_site: "https://pinia.vuejs.org"
  documentation: "https://pinia.vuejs.org/introduction.html"
  repository: "https://github.com/vuejs/pinia"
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
  latest_stable: "4.1.0"
  lts: null
  tracked_majors: [{"major": "4", "status": "current", "released_at": "2026-07-14"}]
fit:
  use_when:
    - {statement: "You are building a Vue 3 application needing shared state with first-class TypeScript and DevTools integration.", evidence_ids: ["ev-002"]}
    - {statement: "Your team wants the official Vuex successor's simpler store API without Vuex's module boilerplate.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your state is only server cache, where a query library modelling fetching states fits better.", evidence_ids: ["ev-002"]}
    - {statement: "You are not using Vue; Pinia's stores are built directly on Vue reactivity.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Pinia's Vue-native reactivity keeps stores ergonomic but ties state code to the Vue ecosystem.", evidence_ids: ["ev-002"]}
    - {statement: "Composition-style stores are flexible, so teams still need conventions for cross-store of ownership.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:vue", relation: "requires", status: "verified", conditions: "Pinia stores are built on Vue 3 reactivity and installed as a Vue plugin.", evidence_ids: ["ev-002"]}
  - target_id: "tech:nuxt"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Pinia supports Nuxt 3 and 4 through the @pinia/nuxt module."
    status: "verified"
    evidence_ids: ["ev-005"]
  - target_id: "tech:vuex"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Pinia is the Vue state library that supersedes Vuex, with an official migration guide from Vuex 4."
    status: "conditional"
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Create a fresh Pinia instance per SSR request; never share stores holding per-user data on the server."
evidence:
  - {id: "ev-001", claim: "Pinia is distributed under the MIT License in the vuejs/pinia repository on GitHub.", source_url: "https://github.com/vuejs/pinia/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official documentation for Pinia describes its purpose, installation, and core APIs at the official site.", source_url: "https://pinia.vuejs.org/introduction.html", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official vuejs/pinia release v4.1.0 confirms latest stable version 4.1.0.", source_url: "https://github.com/vuejs/pinia/releases/tag/v4.1.0", source_tier: "tier1_official_primary", version_scope: "4.1.0", observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official vuejs/pinia releases page publishes the Pinia release history used for tracked majors.", source_url: "https://github.com/vuejs/pinia/releases", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-005", claim: "Official Pinia documentation describes using Pinia in Nuxt apps, including installing the @pinia/nuxt module.", source_url: "https://pinia.vuejs.org/ssr/nuxt.html", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-006", claim: "Official Pinia documentation covers migrating from Vuex to Pinia.", source_url: "https://pinia.vuejs.org/cookbook/migration-vuex.html", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
unknowns:
  - "Latest stable exact patch version was not pinned in this record: Exact latest stable patch version at review time."
spec:
  package_ecosystem: "npm"
  package_name: "pinia"
  install_command: "npm install pinia"
  module_formats: ["esm", "cjs"]
  typescript_types: "bundled"
---

# Pinia

## Overview
Pinia is the official state management library for Vue, providing stores that feel like local reactive state with getters and actions. It integrates with Vue DevTools and supports SSR through per-request store instantiation patterns.

## When to use
- You are building a Vue 3 application needing shared state with first-class TypeScript and DevTools integration.
- Your team wants the official Vuex successor's simpler store API without Vuex's module boilerplate.
- See the fit evidence IDs in the frontmatter for the documented basis of these conditions.

## When to avoid
- Your state is only server cache, where a query library modelling fetching states fits better.
- You are not using Vue; Pinia's stores are built directly on Vue reactivity.

## Installation and setup
```bash
npm install pinia
```

## Configuration and usage
```typescript
import { defineStore } from "pinia";

export const useCounterStore = defineStore("counter", {
  state: () => ({ count: 0 }),
  actions: {
    increment() {
      this.count += 1;
    },
  },
});
```

## Limitations and trade-offs
- Pinia's Vue-native reactivity keeps stores ergonomic but ties state code to the Vue ecosystem.
- Composition-style stores are flexible, so teams still need conventions for cross-store of ownership.
- Use outside Vue is not a goal; the library is intentionally Vue-specific.
- Server-state caching concerns remain separate from Pinia's client-state focus.

## Security and trust
- Create a fresh Pinia instance per SSR request; never share stores holding per-user data on the server.
- Avoid persisting tokens in Pinia plugins backed by localStorage without a security review.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Latest stable patch was not pinned in this record; Pinia follows semantic versioning for the pinia package.
- Exact latest-stable patch versions are not pinned in this record where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | MIT license in official repository | vuejs/pinia LICENSE | 2026-12-11 |
| `ev-002` | Official documentation and core API description | https://pinia.vuejs.org/introduction.html | 2026-12-11 |

**Unknowns:** Latest stable exact patch version was not pinned in this record: Exact latest stable patch version at review time.
