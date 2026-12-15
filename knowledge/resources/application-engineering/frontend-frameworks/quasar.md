---
schema_version: "2.0.0"
id: "tech:quasar"
record_revision: 2
kind: "framework"
name: "Quasar"
aliases: ["Quasar Framework"]
summary: "Quasar is a Vue.js framework for building responsive web, mobile, and desktop apps from one codebase with Vue components, routing, state, and PWA/electron/cordova modes."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source", "vue", "javascript", "typescript", "frontend", "components", "cross-platform", "mobile", "desktop"]
maintainer: {name: "Quasar contributors", type: "community", url: "https://quasar.dev"}
external_ids: {npm_package: "quasar", purl: "pkg:npm/quasar", github_repo: "quasarframework/quasar"}
links: {official_site: "https://quasar.dev", documentation: "https://quasar.dev/introduction-to-quasar", repository: "https://github.com/quasarframework/quasar", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["browser", "ios", "android"]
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
  latest_stable: "2.36.0"
  lts: null
  tracked_majors: [{"major": "2", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You are building a Vue app that must ship as web plus mobile/desktop shells from one material-design codebase.", evidence_ids: ["ev-002"]}
    - {statement: "Your team wants Quasar components, routing, layouts, and CLI modes instead of assembling a Vue stack manually.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need React, Angular, or framework-free widgets; Quasar is a Vue-centred framework opinion.", evidence_ids: ["ev-002"]}
    - {statement: "You only need a few components in an existing non-Vue app, where a smaller library fits better.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Quasar modes cover many targets from one Vue codebase, but its opinionated layout/component system is a framework commitment.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:vue", relation: "requires", status: "verified", conditions: "Quasar applications are Vue applications using Vue reactivity and components.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:capacitor", relation: "works_with", status: "conditional", conditions: "Quasar mobile mode can target native shells including Capacitor packaging.", evidence_ids: ["ev-002"]}
  - target_id: "tech:nuxt"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Quasar and Nuxt are both Vue frameworks; Quasar targets multi-platform app shells from one codebase while Nuxt focuses on Vue web applications with SSR."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-004"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Quasar SPA/PWA builds run in the browser; validate user input in Vue components and keep API tokens out of client bundles."
evidence:
  - {id: "ev-001", claim: "Quasar is distributed under the MIT License in the quasarframework/quasar repository on GitHub.", source_url: "https://github.com/quasarframework/quasar/blob/dev/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Quasar documentation covers the Vue framework, CLI modes (SPA, PWA, mobile, desktop), components, and plugins.", source_url: "https://quasar.dev/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official quasarframework/quasar ui/package.json on dev declares the quasar package at version 2.36.0 under the MIT License.", source_url: "https://github.com/quasarframework/quasar/blob/dev/ui/package.json", source_tier: "tier1_official_primary", version_scope: "2.36.0", observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official Nuxt site presents Nuxt as a Vue framework for building web applications.", source_url: "https://www.nuxt.com/", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check official Quasar releases."
spec:
  domain: "frontend_web_framework"
  primary_languages: ["JavaScript", "TypeScript"]
  rendering_or_execution_model: "Vue single-page application with optional SSR/PWA and native-shell build modes"
  install_command: "npm install -g @quasar/cli"
  routing_model: "vue_router_integration"
  deployment_targets: ["browser", "android", "ios"]
  built_in_capabilities: ["vue_components", "pwa_mode", "cordova_capacitor_modes", "ssr_mode"]
  starter_cli: "quasar create"
---

# Quasar

## Overview
Quasar is a Vue.js framework for responsive applications. One codebase can build a single-page app, SSR or PWA build, and mobile or desktop shells, using Quasar's Material-design components, layouts, plugins, and Vue Router/Pinia integration.

## When to use
- You are building a Vue app that must ship as web plus mobile/desktop shells from one material-design codebase.
- Your team wants Quasar components, routing, layouts, and CLI modes instead of assembling a Vue stack manually.
- See the fit evidence IDs in the frontmatter for the documented basis of these conditions.

## When to avoid
- You need React, Angular, or framework-free widgets; Quasar is a Vue-centred framework opinion.
- You only need a few components in an existing non-Vue app, where a smaller library fits better.

## Installation and setup
Scaffold a Quasar app with the CLI, or install the framework package into a Vue project:

```bash
npm install -g @quasar/cli
quasar create my-app
```

## Configuration and usage
```vue
<template>
  <q-btn color="primary" label="Hello from Quasar" @click="count++" />
  <p>Count: {{ count }}</p>
</template>

<script setup>
import { ref } from 'vue'
const count = ref(0)
</script>
```

## Limitations and trade-offs
- Quasar modes cover many targets from one Vue codebase, but its opinionated layout/component system is a framework commitment.
- Quasar Material components speed delivery but impose visual/layout opinions on every target.
- Mobile/desktop modes add native packaging complexity even when the Vue code is shared.

## Security and trust
- Quasar SPA/PWA builds run in the browser; validate user input in Vue components and keep API tokens out of client bundles.
- Ship production builds only, sanitize rendered user content in Vue templates, and patch quasar/vue-router dependencies via npm audit.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Quasar follows semantic versioning for the quasar package and CLI; check migration notes between majors.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Quasar is distributed under the MIT License in the quasarframework/quasar repository on GitHub. | https://github.com/quasarframework/quasar/blob/dev/LICENSE | 2026-12-11 |
| `ev-002` | Official Quasar documentation covers the Vue framework, CLI modes (SPA, PWA, mobile, desktop), components, and plugins. | https://quasar.dev/ | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check official Quasar releases.
