---
schema_version: "2.0.0"
id: "tech:vuetify"
record_revision: 2
kind: "library"
name: "Vuetify"
aliases: []
summary: "Vue 3 component framework providing Material Design UI components, theming, and composables for building responsive web applications."
primary_category: "application-engineering"
subcategory: "ui-styling"
tags: ["open-source", "vue", "frontend", "components", "css", "accessibility"]
maintainer: {name: "Vuetify Team", type: "community", url: "https://vuetifyjs.com"}
external_ids: {context7_id: "/vuetifyjs/vuetify", github_repo: "vuetifyjs/vuetify", npm_package: "vuetify"}
links: {official_site: "https://vuetifyjs.com", documentation: "https://vuetifyjs.com/en/getting-started/installation/", repository: "https://github.com/vuetifyjs/vuetify", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source library."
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
  latest_stable: "4.4.0"
  tracked_majors: [{"major": "4", "status": "current", "released_at": "2026-02-23"}]
  lts: null
fit:
  use_when:
    - {statement: "Your Vue 3 app wants a broad Material Design component set with theming, layouts, and form controls out of the box.", evidence_ids: ["ev-002"]}
    - {statement: "You prefer a batteries-included Vue UI framework over assembling primitives and styles component by component.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your design system must not look like Material Design, or you need full custom visual control with headless primitives.", evidence_ids: ["ev-002"]}
    - {statement: "Your frontend is React, Angular, or framework-free and Vue-specific components do not fit.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Vuetify accelerates Vue UIs with many components, but its Material styling and bundle surface become part of your design system.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:vue", relation: "requires", status: "verified", conditions: "Vuetify 3 components and plugins run inside a Vue 3 application.", evidence_ids: ["ev-002"]}
  - target_id: "tech:quasar"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are Vue UI frameworks; Vuetify implements Material Design components for Vue 3 while Quasar is a cross-platform Vue framework also targeting SSR, mobile and Electron apps."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
  - target_id: "tech:bootstrap"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both provide ready-made UI components and theming; Vuetify is Vue 3 and Material-specific while Bootstrap is framework-agnostic."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-007"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["browser_dom_access"]
  trust_notes: "Vuetify renders Vue templates in the browser: never render unsanitized user HTML, keep the npm package patched, and audit custom directives."
evidence:
  - {id: "ev-001", claim: "Vuetify is distributed under the MIT License in the vuetifyjs/vuetify repository on GitHub.", source_url: "https://github.com/vuetifyjs/vuetify", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Vuetify documentation covers installation, the createVuetify plugin, components, theming, and Vue 3 integration.", source_url: "https://vuetifyjs.com/en/getting-started/installation/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official vuetifyjs/vuetify release v4.4.0 confirms latest stable version 4.4.0.", source_url: "https://github.com/vuetifyjs/vuetify/releases/tag/v4.4.0", source_tier: "tier1_official_primary", version_scope: "4.4.0", observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official vuetifyjs/vuetify releases page publishes the 4.x release history used for tracked majors.", source_url: "https://github.com/vuetifyjs/vuetify/releases", source_tier: "tier1_official_primary", version_scope: "4.x", observed_at: "2026-12-15"}
  - {id: "ev-005", claim: "Official vuetifyjs/vuetify releases page lists versioned releases.", source_url: "https://github.com/vuetifyjs/vuetify/releases", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-006", claim: "Official Quasar Framework repository describes Quasar as a cross-platform Vue.js framework for building high-performance Vue user interfaces.", source_url: "https://github.com/quasarframework/quasar", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-007", claim: "Official Bootstrap site describes Bootstrap as a framework-agnostic design toolkit with updated components and CSS-first theming.", source_url: "https://getbootstrap.com/", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
unknowns:
  - "Exact latest stable Vuetify major and patch were not verified in this revision; check the official Vuetify releases."
  - "SSR and Nuxt integration specifics per release were not pinned in this revision."
spec:
  package_ecosystem: "npm"
  package_name: "vuetify"
  install_command: "npm install vuetify"
  module_formats: ["esm"]
  runtime_requirements: "Vue 3"
  typescript_types: "bundled"
---

# Vuetify

## Overview
Vuetify is a Vue 3 UI component framework implementing Material Design. It provides a large catalogue of components such as buttons, data tables, forms, navigation drawers, and dialogs, plus theming, layout, and composable utilities for responsive applications.

## When to use
- Vue 3 applications wanting many production-ready Material components quickly.
- Admin panels and dashboards where Vuetify's component breadth is an accelerator.
- See the fit evidence IDs in the frontmatter for the documented basis of these conditions.

## When to avoid
- Designs that must avoid a Material Design look or need bespoke headless primitives.
- Non-Vue frontends.

## Installation and setup
Install Vuetify from npm into a Vue 3 project:

```bash
npm install vuetify
```

## Configuration and usage
Register the Vuetify plugin in the Vue entry point, importing styles as your build requires:

```typescript
import { createApp } from "vue";
import { createVuetify } from "vuetify";
import * as components from "vuetify/components";
import * as directives from "vuetify/directives";
import App from "./App.vue";

const vuetify = createVuetify({ components, directives });
createApp(App).use(vuetify).mount("#app");
```

## Limitations and trade-offs
- Material Design language shapes visuals unless heavily themed.
- Importing all components/directives increases bundle size versus tree-shaken subsets.
- Major upgrades can require component API migrations across many screens.

## Security and trust
- Vuetify renders Vue templates in the browser: never render unsanitized user HTML, keep the npm package patched, and audit custom directives.
- Validate form input client-side for UX but always re-validate on the server.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Vuetify 3 targets Vue 3; pin Vuetify and Vue versions together and follow Vuetify upgrade guides between majors.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Vuetify is distributed under the MIT License in the vuetifyjs/vuetify repository on GitHub. | https://github.com/vuetifyjs/vuetify | 2026-12-11 |
| `ev-002` | Official Vuetify documentation covers installation, the createVuetify plugin, components, theming, and Vue 3 integration. | https://vuetifyjs.com/en/getting-started/installation/ | 2026-12-11 |

**Unknowns:** Exact latest stable Vuetify major and patch were not verified in this revision; check the official Vuetify releases. SSR and Nuxt integration specifics per release were not pinned in this revision.
