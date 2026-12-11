---
schema_version: "2.0.0"
id: "tech:vue"
record_revision: 1
kind: "framework"
name: "Vue.js"
aliases:
  - "Vue"
  - "Vue 3"
summary: "Progressive component-based JavaScript UI framework featuring fine-grained Proxy reactivity, Single-File Components, and the Composition API."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags:
  - "open-source"
  - "vue"
  - "typescript"
  - "javascript"
  - "vite"
  - "ssr"
maintainer:
  name: "Vue.js Core Team"
  type: "community"
  url: "https://vuejs.org"
external_ids:
  context7_id: "/vuejs/core"
  npm_package: "vue"
  purl: "pkg:npm/vue"
  github_repo: "vuejs/core"
  wikidata_qid: "Q24589705"
links:
  official_site: "https://vuejs.org"
  documentation: "https://vuejs.org/guide/introduction.html"
  repository: "https://github.com/vuejs/core"
  changelog: "https://github.com/vuejs/core/blob/main/CHANGELOG.md"
  security_advisories: "https://github.com/vuejs/core/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids:
    - "ev-001"
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source frontend framework."
  status: "verified"
  evidence_ids:
    - "ev-001"
platforms:
  - "browser"
  - "linux"
  - "macos"
  - "windows"
languages:
  - "TypeScript"
  - "JavaScript"
software_status:
  state: "active"
  replaced_by: null
  note: "Vue 3 (vuejs/core) is the active major line; Vue 2 (2.7.16) has reached End of Life."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "3.5.46"
  recommended_version: "3.5.x"
  minimum_supported: "3.4"
  lts: null
  tracked_majors:
    - major: "3"
      status: "current"
      released_at: "2020-09-18"
      eol_at: null
      docs_url: "https://vuejs.org/guide/introduction.html"
      snapshot_path: null
      migration_url: "https://v3-migration.vuejs.org/"
    - major: "2"
      status: "eol"
      released_at: "2016-09-30"
      eol_at: "2023-12-31"
      docs_url: "https://v2.vuejs.org/"
      snapshot_path: "knowledge/versions/tech-vue/2.md"
      migration_url: "https://v3-migration.vuejs.org/"
fit:
  use_when:
    - statement: "Your team prefers HTML-first Single-File Components (<script setup>, <template>, <style scoped>) with fine-grained reactivity and official first-party router/store packages."
      evidence_ids:
        - "ev-001"
        - "ev-002"
  avoid_when:
    - statement: "Your organization already invests heavily in a React component ecosystem or React Native mobile code sharing."
      evidence_ids:
        - "ev-002"
  tradeoffs:
    - statement: "Single-File Components provide strong ergonomics and scoped CSS but rely on Vue-specific compiler/LSP tooling (vue-tsc / Volar)."
      evidence_ids:
        - "ev-001"
relationships:
  - target_id: "tech:vite"
    relation: "works_with"
    source_version_range: ">=3.0"
    target_version_range: ">=5.0"
    conditions: "Vite is the official build toolchain for Vue 3 via @vitejs/plugin-vue."
    status: "verified"
    evidence_ids:
      - "ev-001"
  - target_id: "tech:react"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are mature component-based frontend UI frameworks."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Vue 3 single-file components and tooling are TypeScript-first."
    status: "verified"
    evidence_ids:
      - "ev-002"
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required:
    - "browser_dom"
  trust_notes: "Avoid binding unsanitized HTML with v-html; never use user-provided strings as Vue templates."
evidence:
  - id: "ev-001"
    claim: "vuejs/core package manifests verify MIT license and release v3.5.46 (2026-11-20)."
    source_url: "https://github.com/vuejs/core/blob/main/packages/runtime-dom/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "3.5.46"
    observed_at: "2026-12-01"
  - id: "ev-002"
    claim: "vuejs/vue repository confirms Vue 2 reached End of Life at v2.7.16 and recommends Vue 3 for new projects."
    source_url: "https://github.com/vuejs/vue"
    source_tier: "tier1_official_primary"
    version_scope: "2.x / 3.x"
    observed_at: "2026-12-01"
  - id: "ev-003"
    claim: "Official Vue quick-start guide documents creating a Vue application with create-vue and loading it in the browser."
    source_url: "https://vuejs.org/guide/quick-start.html"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official Vue introduction explains the progressive framework, reactivity system, and component model of Vue 3."
    source_url: "https://vuejs.org/guide/introduction.html"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-11"
unknowns:
  - "Vue 3.6 Vapor Mode stable release timeline was not verified in this revision."
spec:
  domain: "frontend_web"
  primary_languages:
    - "TypeScript"
    - "JavaScript"
  rendering_or_execution_model: "Reactive Virtual DOM + compiled templates + optional SSR"
  install_command: "npm create vue@latest"
  routing_model: "official_vue_router_package"
  deployment_targets:
    - "static_cdn"
    - "node_ssr"
    - "edge"
  built_in_capabilities:
    - "proxy_reactivity"
    - "single_file_components"
    - "scoped_css"
    - "composition_api"
---

# Vue.js

## Overview
Vue.js 3 is a progressive component framework centered on fine-grained Proxy-based reactivity, Single-File Components (`.vue`), and the TypeScript-friendly Composition API (`<script setup>`).

## When to use
- Web applications where teams prefer cohesive first-party tooling (`create-vue`, Vue Router, Pinia, Vite) and HTML-based templates with scoped CSS.
- Incremental modernization of server-rendered apps or full SPAs.

## When to avoid
- Organizations standardized on React libraries, React Server Components, or React Native.

## Installation and setup
```bash
npm create vue@latest
```

## Configuration and usage
```vue
<script setup lang="ts">
import { ref } from "vue";
const count = ref(0);
</script>

<template>
  <button type="button" @click="count++">Count: {{ count }}</button>
</template>
```

## Limitations and trade-offs
- **Smaller third-party library pool than React:** Niche UI or enterprise SDK bindings often ship React wrappers first.
- **SFC compiler dependency:** Requires `vue-tsc` for strict template type-checking in CI.

## Security and trust
- Never pass untrusted HTML into `v-html` or compile untrusted user strings as runtime templates.
- Vue 2 (`2.7.16`) is End of Life; migrate legacy Vue 2 apps to Vue 3.

## Version notes
- Latest verified stable release is `3.5.46` (released 2026-11-20).
- Vue 2 reached End of Life on 2023-12-31.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MIT license and v3.5.46 release | vuejs/core package.json | 2026-12-01 |
| `ev-002` | Vue 2 EOL (2.7.16) and Vue 3 recommendation | vuejs/vue repository | 2026-12-01 |
| `ev-003` | create-vue quick start | Vue quick start | 2026-12-11 |
| `ev-004` | Vue 3 introduction and reactivity | Vue introduction | 2026-12-11 |

**Unknowns:** Vue 3.6 Vapor Mode stable release timeline was not verified in this revision.
