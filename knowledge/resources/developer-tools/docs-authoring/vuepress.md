---
schema_version: 2.0.0
id: tech:vuepress
record_revision: 3
kind: developer_tool
name: VuePress
aliases:
  - vuepress
summary: Vue-powered static site generator for documentation sites, pre-rendering Markdown with Vue components, themes, and Vite or Webpack builds for project documentation.
primary_category: developer-tools
subcategory: docs-authoring
tags:
  - open-source
  - documentation
  - markdown
  - vue
  - static-site
  - javascript
maintainer:
  name: VuePress contributors
  type: community
  url: https://vuepress.vuejs.org
external_ids:
  github_repo: vuepress/core
links:
  official_site: https://vuepress.vuejs.org/
  documentation: https://vuepress.vuejs.org/guide/
  repository: https://github.com/vuepress/core
license:
  spdx: MIT
  status: verified
  evidence_ids:
    - ev-001
pricing:
  model: open_source_free
  summary: MIT-licensed open-source documentation site generator.
  status: verified
platforms:
  - linux
  - macos
  - windows
languages:
  - JavaScript
  - TypeScript
  - Vue
software_status:
  state: active
  note: VuePress 2 builds on Vite; the v1 line used Webpack — pin your major and bundler per project upstream guidance.
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: 1.9.10
  tracked_majors:
    - major: '1'
      status: current
      released_at: null
fit:
  use_when:
    - statement: You publish Vue-ecosystem or Markdown documentation and want pre-rendered pages with Vue components available.
      evidence_ids:
        - ev-002
    - statement: You need a conventional docs folder (docs/) that builds to static HTML for any static host.
      evidence_ids:
        - ev-002
  avoid_when:
    - statement: You need React/MDX docs or large-scale versioning/i18n platforms; Docusaurus is the stronger default there.
      evidence_ids:
        - ev-002
    - statement: You want zero-build runtime docs with no Node build step; VuePress still requires a build.
      evidence_ids:
        - ev-002
  tradeoffs:
    - statement: Pre-rendered Vue docs with components and a mature theme system, traded against Node build complexity versus Docsify-style zero build.
      evidence_ids:
        - ev-001
        - ev-002
relationships:
  - target_id: tech:vitepress
    relation: alternative_to
    conditions: Both are Vue-ecosystem docs generators; VuePress is the general generator with themes/plugins, VitePress is the focused Vite-native successor line.
    status: verified
    evidence_ids:
      - ev-002
  - target_id: tech:docusaurus
    relation: alternative_to
    conditions: Both build pre-rendered documentation sites; VuePress uses Vue/Markdown, Docusaurus uses React/MDX with built-in versioning.
    status: verified
    evidence_ids:
      - ev-002
  - target_id: tech:mkdocs-material
    relation: alternative_to
    source_version_range: null
    target_version_range: null
    conditions: VuePress builds documentation sites from Markdown and Vue components, while Material for MkDocs builds them from MkDocs with a Material theme.
    status: conditional
    evidence_ids:
      - ev-002
security:
  execution_model: local_code
  permissions_required:
    - filesystem_read
    - filesystem_write
    - static_build_pipeline
  trust_notes: VuePress plugins and Markdown Vue components execute at build time; vet plugins and custom components like build code in CI.
evidence:
  - id: ev-001
    claim: The official vuepress/core repository publishes VuePress under the MIT licence terms.
    source_url: https://github.com/vuepress/core
    source_tier: tier1_official_primary
    version_scope: current
    observed_at: '2026-12-11'
  - id: ev-002
    claim: Official VuePress documentation covers getting started, Markdown and Vue components, themes, and deployment.
    source_url: https://vuepress.vuejs.org/guide/
    source_tier: tier1_official_primary
    version_scope: current
    observed_at: '2026-12-11'
  - id: ev-003
    claim: Latest stable version 1.9.10 confirmed via npm registry vuepress latest = 1.9.10 (v1 stable line); vuepress/core v2 line is still at 2.0.0-rc.33, a release candidate excluded from latest stable. (accessed 2026-12-12).
    source_url: https://www.npmjs.com/package/vuepress
    source_tier: tier2_registry_advisory
    version_scope: 1.9.10
    observed_at: '2026-12-12'
unknowns:
  - Exact latest stable release number and v1-versus-v2 line were not pinned as one record on 2026-12-11; check vuepress.vuejs.org for your major.
  - Theme and plugin licences vary; confirm terms for any theme package you adopt.
spec:
  interface: cli
  install_methods:
    - npm
    - pnpm
    - yarn
  primary_workflows:
    - documentation_building
    - markdown_publishing
    - static_site_hosting
  config_files:
    - docs/.vuepress/config.ts
    - docs/.vuepress/config.js
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# VuePress

## Overview
VuePress is a Vue-powered static site generator aimed at documentation: Markdown in a `docs/` folder becomes pre-rendered HTML, with Vue components usable inside pages and a theme/plugin system for navigation and search. The v2 line builds on Vite, while v1 used Webpack, so the major you adopt determines bundler behaviour.

## When to use
- You publish Vue-ecosystem or Markdown documentation and want pre-rendered pages with Vue components available.
- You need a conventional docs folder (docs/) that builds to static HTML for any static host.

## When to avoid
- You need React/MDX docs or large-scale versioning/i18n platforms; Docusaurus is the stronger default there.
- You want zero-build runtime docs; Docsify removes the build step, VuePress keeps one.

## Installation and setup
Add VuePress (v2 line) to a Node project and run the dev server:
```bash
npm i -D vuepress@next
npx vuepress dev docs
```

## Configuration and usage
Site config lives under `docs/.vuepress/`; a minimal v2 config:
```ts
// docs/.vuepress/config.ts
import { defineUserConfig } from 'vuepress'
export default defineUserConfig({
  title: 'My Project',
  description: 'Project documentation',
  lang: 'en-US'
})
```

## Limitations and trade-offs
- v1-to-v2 migration changes bundler and config APIs; pin the major per doc site.
- Versioning and large-scale i18n are less turnkey than Docusaurus.
- Node build is required, unlike Docsify's zero-build runtime rendering.

## Security and trust
- Plugins and in-page Vue components execute during builds; review them like application code in CI.
- Publish only the built output directory; keep drafts and `.vuepress` internals out of the deployed site where appropriate.

## Version notes
- Exact latest stable release was not pinned for this record; check vuepress.vuejs.org for your major line (MIT).
- Bundler choice (Vite in v2) affects build speed and plugin compatibility; record it in project docs.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | VuePress core repository and MIT licence | github.com | 2026-12-11 |
| `ev-002` | Official VuePress guide documentation | vuepress.vuejs.org | 2026-12-11 |

**Unknowns:** Exact latest stable release number and v1-versus-v2 line were not pinned as one record on 2026-12-11; check vuepress.vuejs.org for your major. Theme and plugin licences vary; confirm terms for any theme package you adopt.
