---
schema_version: "2.0.0"
id: "tech:element-plus"
record_revision: 1
kind: "library"
name: "Element Plus"
aliases: []
summary: "Vue 3 component library with a broad set of form, data, navigation, and feedback components, CSS-variable theming, and TypeScript support for web apps."
primary_category: "application-engineering"
subcategory: "ui-styling"
tags: ["open-source", "typescript", "javascript", "vue", "frontend", "components"]
maintainer: {name: "Element Plus contributors", type: "community", url: "https://element-plus.org"}
external_ids: {npm_package: "element-plus", purl: "pkg:npm/element-plus", github_repo: "element-plus/element-plus"}
links: {official_site: "https://element-plus.org", documentation: "https://element-plus.org/en-US/guide/quickstart", repository: "https://github.com/element-plus/element-plus", changelog: null, pricing: null, security_advisories: null}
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
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.14.9"
  lts: null
  tracked_majors:
    - major: '1'
      status: unknown
      released_at: "2019-06-12"
    - major: '2'
      status: current
      released_at: "2022-02-07"
fit:
  use_when:
    - {statement: "You are building a Vue 3 web or admin app and want Element-style components for forms, tables, menus, and feedback.", evidence_ids: ["ev-002"]}
    - {statement: "Your team wants CSS-variable theming, dark mode, and internationalization support from a Vue component library.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your app is React or Angular; Element Plus is built for Vue 3.", evidence_ids: ["ev-002"]}
    - {statement: "You must implement Material Design exactly; Vuetify is the Material Vue library instead.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Element Plus speeds Vue UI delivery with mature components, traded against its design conventions and global CSS weight.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:vue", relation: "requires", status: "verified", conditions: "Element Plus components are Vue 3 components consumed in Vue applications.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:vuetify", relation: "alternative_to", status: "conditional", conditions: "Vuetify implements Material Design for Vue; Element Plus provides its own enterprise design language.", evidence_ids: ["ev-002"]}
  - target_id: tech:dayjs
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:lodash
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:memoize-one
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Element Plus components render Vue templates in the browser: sanitize user HTML, pin element-plus in the lockfile, and patch it via npm audit."
evidence:
  - {id: "ev-001", claim: "The element-plus/element-plus repository distributes Element Plus under the MIT License.", source_url: "https://github.com/element-plus/element-plus", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official Element Plus site documents Vue 3 components, theming, installation, and quickstart usage.", source_url: "https://element-plus.org/en-US/guide/quickstart", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"npm registry confirms element-plus latest stable version 2.14.9 (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/element-plus","source_tier":"tier2_registry_advisory","version_scope":"2.14.9","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:element-plus: versions.tracked_majors (source: https://registry.npmjs.org/element-plus).'
    source_url: https://registry.npmjs.org/element-plus
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:dayjs for tech:element-plus: npm registry dependencies of element-plus@2.14.9: ^1.11.20 (source: https://registry.npmjs.org/element-plus).'
    source_url: https://registry.npmjs.org/element-plus
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:lodash for tech:element-plus: npm registry dependencies of element-plus@2.14.9: ^4.18.1 (source: https://registry.npmjs.org/element-plus).'
    source_url: https://registry.npmjs.org/element-plus
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:memoize-one for tech:element-plus: npm registry dependencies of element-plus@2.14.9: ^6.0.0 (source: https://registry.npmjs.org/element-plus).'
    source_url: https://registry.npmjs.org/element-plus
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable element-plus version was not verified in this revision; check official Element Plus releases."
  - "Exact on-demand import resolver versions for current bundlers were not pinned in this revision."
spec:
  package_ecosystem: "npm"
  package_name: "element-plus"
  install_command: "npm install element-plus"
  module_formats: ["esm"]
  runtime_requirements: "Vue 3 application"
  typescript_types: "bundled"
---

# Element Plus

## Overview
Element Plus is a Vue 3 component library in the Element family.
It provides form controls, tables, trees, navigation, dialogs, and messages.
Theming uses CSS variables with a dark-mode variant.
Components are registered globally or imported on demand with resolvers.
TypeScript types ship with the package.
It is widely used for admin consoles and enterprise web apps.

## When to use
- Vue 3 admin consoles with forms, tables, trees, and dialogs.
- Teams wanting Element design conventions and CSS-variable theming.
- Apps needing dark mode and locale support from the component library.
- Internal tools where mature feedback components save assembly time.
- See the fit evidence IDs in the frontmatter for the documented basis.

## When to avoid
- React or Angular applications; Element Plus targets Vue 3 only.
- Material Design requirements, where Vuetify is the closer Vue fit.
- Fully unstyled headless primitive needs.
- Marketing pages where a few hand-written controls are lighter.

## Installation and setup
Add Element Plus to a Vue 3 project:

```bash
npm install element-plus
```

Registering the full library with its CSS is fastest for prototypes:

```typescript
import ElementPlus from "element-plus";
import "element-plus/dist/index.css";

createApp(App).use(ElementPlus).mount("#app");
```

## Configuration and usage
Render a form row and a primary action in a Vue SFC:

```vue
<script setup lang="ts">
import { ElButton, ElCard } from "element-plus";
</script>

<template>
  <el-card header="Project">
    <p>Project summary goes here.</p>
    <el-button type="primary">Open</el-button>
  </el-card>
</template>
```

## Limitations and trade-offs
- Global registration imports the full CSS and component weight.
- On-demand imports need bundler resolver setup to stay lean.
- Element design conventions differ from Material and Ant languages.
- Theme customization works through CSS variables and overrides.

## Security and trust
- Element Plus components execute browser Vue code from the npm package.
- Sanitize user HTML rendered in dialogs, tables, and notifications.
- Pin `element-plus` in the lockfile and patch it through npm audit.
- License and pricing claims are evidenced by ev-001; product claims by ev-002.

## Version notes
- Element Plus follows semver on the Vue 3 line.
- Pin the library together with Vue and bundler resolver versions.
- Exact latest-stable patch versions are not pinned where unverified; see Unknowns.
- Check changelogs for component renames and CSS variable changes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Element Plus is MIT-licensed in element-plus/element-plus. | https://github.com/element-plus/element-plus | 2026-12-11 |
| `ev-002` | Element Plus documents Vue 3 components and quickstart installation. | https://element-plus.org/en-US/guide/quickstart | 2026-12-11 |

**Unknowns:** Exact latest stable element-plus version was not verified in this revision; check official Element Plus releases. Exact on-demand import resolver versions for current bundlers were not pinned in this revision.
