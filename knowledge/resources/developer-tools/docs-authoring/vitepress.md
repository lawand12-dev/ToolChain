---
schema_version: "2.0.0"
id: "tech:vitepress"
record_revision: 1
kind: "framework"
name: "VitePress"
aliases: ["vitepress"]
summary: "Vite-powered static documentation generator by the Vue team combining Markdown with Vue components and instant HMR."
primary_category: "developer-tools"
subcategory: "docs-authoring"
tags: ["open-source", "documentation", "static-site", "vite", "vue", "markdown"]
maintainer:
  name: "Vue Core Team"
  type: "community"
  url: "https://vitepress.dev"
external_ids:
  purl: "pkg:npm/vitepress"
  github_repo: "vuejs/vitepress"
  npm_package: "vitepress"
  context7_id: "/vuejs/vitepress"
links:
  official_site: "https://vitepress.dev"
  documentation: "https://vitepress.dev/guide/getting-started"
  repository: "https://github.com/vuejs/vitepress"
  changelog: "https://github.com/vuejs/vitepress/releases"
  security_advisories: "https://github.com/vuejs/vitepress/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source documentation framework powered by Vite and Vue."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "browser"]
languages: ["TypeScript", "Markdown", "Vue"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "Stable 1.x line is 1.6.3 (GitHub); a 2.0.0-alpha line is in development and is not recorded as stable."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "1.6.3"
  lts: null
  tracked_majors:
    - major: "1"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You are publishing Markdown documentation and want Vite-fast dev reloads with Vue components embedded in pages."
      evidence_ids: ["ev-002"]
    - statement: "Your docs are versioned by git branch/deploy environment rather than built-in doc version snapshots."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need built-in multi-version documentation snapshots like Docusaurus provides."
      evidence_ids: ["ev-002"]
    - statement: "You cannot track the 2.0.0-alpha line closely enough to adopt pre-stable VitePress releases."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "Very fast Vite builds and simple config, traded against fewer built-in docs features such as versioning and i18n tooling."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:vite"
    relation: "requires"
    source_version_range: ">=1.6"
    target_version_range: ">=5"
    conditions: "VitePress is built on Vite for dev server, HMR, and production bundling."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:vue"
    relation: "works_with"
    source_version_range: ">=1.6"
    target_version_range: ">=3"
    conditions: "VitePress uses Vue 3 for its theme runtime and in-page components."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:docusaurus"
    relation: "alternative_to"
    source_version_range: ">=1.6"
    target_version_range: ">=3.0"
    conditions: "Alternative static docs generators; VitePress favors speed/simplicity, Docusaurus favors versioning/i18n."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["static_build_pipeline"]
  trust_notes: "Markdown pages may execute Vue components at build time; pin vitepress versions and review custom Vite plugins in config."
evidence:
  - id: "ev-001"
    claim: "Latest stable VitePress GitHub release is v1.6.3 under MIT; the newer v2.0.0-alpha.21 release is a prerelease line, not stable."
    source_url: "https://github.com/vuejs/vitepress/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.6.3"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official VitePress guide documents Vite-powered Markdown docs with Vue components, themes, and sidebar configuration."
    source_url: "https://vitepress.dev/guide/getting-started"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official site for VitePress describes the product, its features, and intended use."
    source_url: "https://vitepress.dev"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official repository for VitePress contains source code, README, and project documentation."
    source_url: "https://github.com/vuejs/vitepress"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-11"
unknowns:
  - "Release date and breaking-change scope of stable 2.0.0 are not pinned; npm also publishes patch releases ahead of GitHub tags."
spec:
  domain: "documentation_static_site"
  primary_languages: ["TypeScript", "Markdown", "Vue"]
  rendering_or_execution_model: "Vite-built static HTML with Vue 3 theme hydration"
  install_command: "npm install -D vitepress@1.6.3"
  routing_model: "filesystem_markdown"
  deployment_targets: ["github_pages", "vercel", "netlify", "cloudflare_pages"]
  built_in_capabilities: ["markdown_rendering", "vue_components_in_md", "sidebar_generation", "local_search"]
  starter_cli: "npx vitepress init"
---

# VitePress

## Overview
VitePress is the Vue team's Vite-based documentation generator. Markdown files under a docs root become static pages with a Vue 3 theme, instant HMR in development, and file-based routing. It powers the Vue, Vite, and Vitest documentation sites, which keeps its 1.x line widely battle-tested even while a 2.0 alpha line develops.

## When to use
- Documentation sites where fast local iteration and Vue components in Markdown matter.
- API references and project docs deployed per branch or per release via CI.
- Teams already using Vite/Vue and wanting one toolchain.

## When to avoid
- Sites needing Docusaurus-style built-in versioned snapshots or heavy i18n workflows.
- Promising a stable 2.0 feature set today; 2.0 is still alpha.

## Installation and setup

```bash
npm install -D vitepress@1.6.3
npx vitepress init   # optional scaffolding
```

## Configuration and usage
Site config lives in `.vitepress/config.mts`:

```typescript
import { defineConfig } from "vitepress";

export default defineConfig({
  title: "My Project",
  description: "Documentation",
  themeConfig: {
    nav: [{ text: "Guide", link: "/guide/" }],
    sidebar: [{ text: "Guide", items: [{ text: "Intro", link: "/guide/" }] }],
  },
});
```

```bash
npx vitepress dev      # local dev server
npx vitepress build    # static output in .vitepress/dist
```

## Limitations and trade-offs
- No built-in doc versioning; versioned sites are usually deployed per Git ref.
- Built-in search is local-index based; large sites benefit from external search services.
- The 2.0 alpha line should not be treated as the stable baseline.

## Security and trust
- Custom Vite/Vue plugins in config execute during build; pin dependencies.
- Treat Markdown as build-time code when components or transforms are enabled.

## Version notes
- `v1.6.3` is the latest verified stable GitHub release as of 2026-12-11; `v2.0.0-alpha.21` is the newest prerelease-line release and is excluded from `latest_stable`.
- Pin `vitepress@1.6.3` in `package.json` and review the alpha line separately.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Stable `v1.6.3`, MIT; `v2.0.0-alpha.21` prerelease | GitHub releases | 2026-12-11 |
| `ev-002` | Vite/Markdown/Vue docs model | vitepress.dev/guide | 2026-12-11 |
| `ev-003` | Official site | Official site | 2026-12-11 |
| `ev-004` | Official repository | GitHub repository | 2026-12-11 |

**Unknowns:** Stable 2.0 release timing and migration scope are not pinned.
