---
schema_version: "2.0.0"
id: "tech:docsify"
record_revision: 1
kind: "developer_tool"
name: "Docsify"
aliases: ["docsify js"]
summary: "Zero-build documentation site generator that renders Markdown files in the browser from a static host, with sidebar, search, and theming from a single index.html."
primary_category: "developer-tools"
subcategory: "docs-authoring"
tags: ["open-source", "documentation", "markdown", "javascript", "static-site", "cli-first"]
maintainer:
  name: "Docsify contributors"
  type: "community"
  url: "https://docsify.js.org"
external_ids:
  github_repo: "docsifyjs/docsify"
links:
  official_site: "https://docsify.js.org/"
  documentation: null
  repository: "https://github.com/docsifyjs/docsify"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source documentation site generator."
  status: "verified"
platforms: ["linux", "macos", "windows", "browser"]
languages: ["JavaScript"]
software_status:
  state: "active"
  note: "Runtime-rendered docs: Markdown files are served as-is and converted in the browser; no build step."
verification:
  status: "verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "5.1.0"
  tracked_majors:
    - major: '4'
      status: eol
      released_at: '2018-02-11'
    - major: '5'
      status: current
      released_at: '2026-07-23'
fit:
  use_when:
    - {statement: "You want a docs site with no build step: serve Markdown files and an index.html from any static host or CDN.", evidence_ids: ["ev-002"]}
    - {statement: "You need a lightweight project page or internal wiki where docs live next to code in Markdown.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need SEO-friendly pre-rendered HTML, versioning, or heavy plugins; pick Docusaurus or VitePress instead.", evidence_ids: ["ev-002"]}
    - {statement: "Your docs need React components, MDX, or a build-time asset pipeline.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Zero-build instant docs from plain Markdown, traded against client-side rendering limits for SEO, versioning, and heavy content.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:docusaurus", relation: "alternative_to", conditions: "Both build documentation sites; Docsify renders Markdown at runtime with no build, Docusaurus pre-renders React/MDX sites with versioning.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:vitepress", relation: "alternative_to", conditions: "Both are lightweight Vue-era docs options; Docsify has no build step, VitePress pre-renders with Vite and Vue components.", status: "verified", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "static_build_pipeline"]
  trust_notes: "Docsify loads plugins and CDN scripts in the reader's browser; self-host pinned assets for internal docs and review third-party plugins."
evidence:
  - {id: "ev-001", claim: "The official docsifyjs/docsify repository publishes Docsify under the MIT licence terms.", source_url: "https://github.com/docsifyjs/docsify", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Docsify documentation covers quick start, configuration, plugins, theming, and deployment of Markdown docs.", source_url: "https://docsify.js.org/#/introduction", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms docsifyjs/docsify latest stable version 5.1.0 (accessed 2026-12-12).","source_url":"https://github.com/docsifyjs/docsify/releases/tag/v5.1.0","source_tier":"tier2_registry_advisory","version_scope":"5.1.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:docsify: versions.tracked_majors (source: https://github.com/docsifyjs/docsify/releases).'
    source_url: https://github.com/docsifyjs/docsify/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://api.github.com/repos/docsifyjs/docsify/releases?per_page=100&page=1). github releases docsifyjs/docsify: major 4 last tag v4.13.1 published 2023-06-24; major 5 firs…'
    source_url: https://api.github.com/repos/docsifyjs/docsify/releases?per_page=100&page=1
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one."
  - "Plugin maintenance varies across the ecosystem; vet any plugin you enable for internal docs."
spec:
  interface: "cli"
  install_methods: ["npm", "npx", "cdn"]
  primary_workflows: ["documentation_building", "markdown_publishing", "static_site_hosting"]
  config_files: ["index.html", "_sidebar.md", "_navbar.md"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Docsify

## Overview
Docsify turns Markdown files into a documentation site at runtime: an `index.html` configures it, the browser fetches `.md` files (with `_sidebar.md`/`_navbar.md` navigation), and JavaScript renders them — no build step. It suits project pages and wikis that should deploy by dropping files on any static host.

## When to use
- You want a docs site with no build step: serve Markdown files and an index.html from any static host or CDN.
- You need a lightweight project page or internal wiki where docs live next to code in Markdown.

## When to avoid
- You need SEO-friendly pre-rendered HTML, versioning, or heavy plugins; pick Docusaurus or VitePress instead.
- Your docs need React components, MDX, or a build-time asset pipeline.

## Installation and setup
Scaffold a site with the CLI, or use the CDN files in an index.html:
```bash
npm i -g docsify-cli
docsify init ./docs
docsify serve docs
```

## Configuration and usage
Configuration lives inline in `index.html`; a minimal setup:
```html
<script>
  window.$docsify = {
    name: 'My Project',
    loadSidebar: true,
    search: 'auto'
  }
</script>
```

## Limitations and trade-offs
- Client-side rendering hurts SEO and first paint on slow connections compared with pre-rendered sites.
- No built-in versioning; multiple doc versions mean multiple static roots you manage yourself.
- Plugin ecosystem is thinner than Docusaurus/VitePress, and plugins run in readers' browsers.

## Security and trust
- CDN-loaded scripts execute in readers' browsers; pin versions or self-host for internal documentation.
- Markdown content is rendered client-side — keep docs in trusted repos and avoid embedding secrets in served files.

## Version notes
- Exact latest stable release was not pinned for this record; releases are published on GitHub (MIT).
- Theme and plugin APIs evolve; pin the Docsify version in index.html/CDN URLs for stable rendering.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Docsify repository and MIT licence | github.com | 2026-12-11 |
| `ev-002` | Official Docsify documentation | docsify.js.org | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one. Plugin maintenance varies across the ecosystem; vet any plugin you enable for internal docs.
