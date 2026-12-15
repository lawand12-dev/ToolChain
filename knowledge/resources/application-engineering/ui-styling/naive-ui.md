---
schema_version: "2.0.0"
id: "tech:naive-ui"
record_revision: 2
kind: "library"
name: "Naive UI"
aliases: []
summary: "Vue 3 component library written in TypeScript with a broad component set, themeable design tokens, and rendering support for admin and web applications."
primary_category: "application-engineering"
subcategory: "ui-styling"
tags: ["open-source", "typescript", "javascript", "vue", "frontend", "components"]
maintainer: {name: "Naive UI contributors", type: "community", url: "https://www.naiveui.com"}
external_ids: {npm_package: "naive-ui", purl: "pkg:npm/naive-ui", github_repo: "TuSimple/naive-ui"}
links: {official_site: "https://www.naiveui.com", documentation: "https://github.com/TuSimple/naive-ui/blob/HEAD/README.md", repository: "https://github.com/TuSimple/naive-ui", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source Vue 3 component library."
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
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.45.3"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2020-02-25'
    - major: '2'
      status: current
      released_at: '2021-06-04'
fit:
  use_when:
    - {statement: "You are building a Vue 3 admin or web app and want a broad TypeScript component set with theme overrides.", evidence_ids: ["ev-002"]}
    - {statement: "Your team wants Vue components with configurable design tokens instead of subclassing Material components.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your app is React or Angular; Naive UI is a Vue 3 component library.", evidence_ids: ["ev-002"]}
    - {statement: "You need Material Design language specifically; Vuetify follows Material components for Vue.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Naive UI gives Vue apps broad themed components quickly, but its design language is its own rather than Material or Ant standards.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:vue", relation: "requires", status: "verified", conditions: "Naive UI components are Vue 3 components consumed in Vue applications.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:vuetify", relation: "alternative_to", status: "conditional", conditions: "Vuetify implements Material Design for Vue; Naive UI provides an independent design system with theme tokens.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:element-plus", relation: "alternative_to", conditions: "Both are Vue component libraries; Naive UI provides an independent design system with theme tokens while Element Plus follows the Element design system.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Naive UI components render Vue templates in the browser: sanitize user-supplied HTML, pin naive-ui in the lockfile, and patch it via npm audit."
evidence:
  - {id: "ev-001", claim: "The TuSimple/naive-ui repository distributes Naive UI under the MIT License.", source_url: "https://github.com/TuSimple/naive-ui", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official Naive UI site documents a Vue 3 TypeScript component library with theming and installation via the naive-ui npm package.", source_url: "https://www.naiveui.com", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official TuSimple/naive-ui release v2.45.3 confirms Naive UI version 2.45.3.", "source_url": "https://github.com/TuSimple/naive-ui/releases/tag/v2.45.3", "source_tier": "tier1_official_primary", "version_scope": "2.45.3", "observed_at": "2026-12-15"}
  - id: "ev-004"
    claim: "Official TuSimple/naive-ui releases page publishes the 2.x release history used for tracked majors."
    source_url: "https://github.com/TuSimple/naive-ui/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official TuSimple/naive-ui releases page lists versioned Naive UI releases."
    source_url: "https://github.com/TuSimple/naive-ui/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable naive-ui version was not verified in this revision; check official Naive UI releases."
  - "Exact SSR version caveats per Nuxt release were not pinned in this revision; check current Naive UI SSR guidance."
spec:
  package_ecosystem: "npm"
  package_name: "naive-ui"
  install_command: "npm install naive-ui"
  module_formats: ["esm"]
  runtime_requirements: "Vue 3 application"
  typescript_types: "bundled"
---

# Naive UI

## Overview
Naive UI is a Vue 3 component library written in TypeScript.
It provides buttons, inputs, tables, trees, menus, modals, and feedback components.
Themes are driven by configurable tokens instead of CSS variables alone.
Components are imported individually from the `naive-ui` package.
The library targets admin consoles and general web applications.
Its design language is independent of Material and Ant Design.

## When to use
- Vue 3 admin apps needing tables, forms, trees, and feedback components.
- Teams wanting TypeScript-first components with token-based theming.
- Products that need dark mode and theme variants from one library.
- Internal tools where a broad component set saves assembly time.
- See the fit evidence IDs in the frontmatter for the documented basis.

## When to avoid
- React or Angular applications; Naive UI components target Vue 3.
- Material Design requirements, where Vuetify is the closer Vue fit.
- Designs needing completely unstyled headless primitives.
- Tiny pages where individually importing a few controls suffices.

## Installation and setup
Add Naive UI to a Vue 3 project:

```bash
npm install naive-ui
```

Components can also be registered globally via a Vue plugin import.
Prefer per-component imports in Vite and Nuxt builds.

## Configuration and usage
Use a themed button and modal trigger in a Vue SFC:

```vue
<script setup lang="ts">
import { NButton, NCard } from "naive-ui";
</script>

<template>
  <n-card title="Project">
    <p>Project summary goes here.</p>
    <n-button type="primary">Open</n-button>
  </n-card>
</template>
```

## Limitations and trade-offs
- Naive UI carries its own design language and token conventions.
- Theme overrides require learning its token model, not just CSS classes.
- Full component imports add weight; import components individually.
- SSR setups need per-framework checks against current docs.

## Security and trust
- Naive UI components execute browser Vue code from the npm package.
- Sanitize user HTML rendered through modals, tables, and descriptions.
- Pin `naive-ui` in the lockfile and patch it through npm audit.
- License and pricing claims are evidenced by ev-001; product claims by ev-002.

## Version notes
- Naive UI follows semver with Vue 3 as the supported major line.
- Pin the library together with Nuxt or Vite versions in SSR apps.
- Exact latest-stable patch versions are not pinned where unverified; see Unknowns.
- Check changelogs for theme token and component prop changes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Naive UI is MIT-licensed in TuSimple/naive-ui. | https://github.com/TuSimple/naive-ui | 2026-12-11 |
| `ev-002` | Naive UI is a Vue 3 TypeScript component library with theming. | https://www.naiveui.com | 2026-12-11 |

**Unknowns:** Exact latest stable naive-ui version was not verified in this revision; check official Naive UI releases. Exact SSR version caveats per Nuxt release were not pinned in this revision; check current Naive UI SSR guidance.
