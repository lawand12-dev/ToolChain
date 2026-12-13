---
schema_version: "2.0.0"
id: "tech:docusaurus"
record_revision: 1
kind: "framework"
name: "Docusaurus"
aliases: ["@docusaurus/core"]
summary: "React-based static documentation site generator by Meta with MDX content, docs versioning, i18n, and a plugin/theme ecosystem."
primary_category: "developer-tools"
subcategory: "docs-authoring"
tags: ["open-source", "documentation", "static-site", "react", "markdown", "typescript"]
maintainer:
  name: "Meta"
  type: "company"
  url: "https://docusaurus.io"
external_ids:
  purl: "pkg:npm/%40docusaurus/core"
  github_repo: "meta/docusaurus"
  npm_package: "@docusaurus/core"
  context7_id: "/meta/docusaurus"
links:
  official_site: "https://docusaurus.io"
  documentation: "https://docusaurus.io/docs"
  repository: "https://github.com/meta/docusaurus"
  changelog: "https://github.com/meta/docusaurus/releases"
  security_advisories: "https://github.com/meta/docusaurus/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source documentation framework maintained by Meta."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "browser"]
languages: ["TypeScript", "Markdown", "MDX"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively maintained by Meta on the 3.x line; v3.10.2 verified on 2026-12-11. Repository moved from facebook/docusaurus to meta/docusaurus."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "3.10.2"
  lts: null
  tracked_majors:
    - major: "3"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: "https://docusaurus.io/docs/migration"
fit:
  use_when:
    - statement: "You are publishing product or API documentation in Markdown/MDX and need versioned docs, i18n, and React component embedding."
      evidence_ids: ["ev-002"]
    - statement: "You want a batteries-included docs preset with sidebar generation, search integrations, and blog support."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You only need a tiny single-page markdown site and a full React docs framework is unnecessary weight."
      evidence_ids: ["ev-002"]
    - statement: "Your team does not use React/Node and prefers a Vite-native or Astro-native docs stack."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Rich versioning, i18n, and plugin ecosystem at the cost of a heavier React/Webpack build than VitePress or Starlight."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:react"
    relation: "works_with"
    source_version_range: ">=3.0"
    target_version_range: ">=18"
    conditions: "Docusaurus pages and themes are React components; MDX files can import React components."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:astro-starlight"
    relation: "alternative_to"
    source_version_range: ">=3.0"
    target_version_range: ">=0.43"
    conditions: "Both are static documentation frameworks; Starlight favors Astro/Vite builds, Docusaurus favors React/versioned docs."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:vitepress"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both generate documentation websites, with Docusaurus built on React and VitePress built on Vite and Vue."
    status: "verified"
    evidence_ids: ["ev-004"]
  - target_id: tech:boxen
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:chalk
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:chokidar
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:commander
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:escape-html
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:execa
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:fs-extra
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:html-webpack-plugin
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:lodash
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:open
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:p-map
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:prompts
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:react-router
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:semver
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:tslib
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:webpack
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:webpack-dev-server
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:webpack-merge
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["static_build_pipeline"]
  trust_notes: "Builds run plugin code with local privileges; pin @docusaurus/* versions and review third-party plugins before enabling them."
evidence:
  - id: "ev-001"
    claim: "Docusaurus v3.10.2 is released on GitHub (meta/docusaurus, moved from facebook/docusaurus) under the MIT License."
    source_url: "https://github.com/meta/docusaurus/releases/tag/v3.10.2"
    source_tier: "tier1_official_primary"
    version_scope: "3.10.2"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Docusaurus documentation covers MDX docs, versioning, i18n, themes, and plugins."
    source_url: "https://docusaurus.io/docs"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official changelog or releases page for Docusaurus lists versioned releases and changes."
    source_url: "https://github.com/meta/docusaurus/releases"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official site for Docusaurus describes the product, its features, and intended use."
    source_url: "https://docusaurus.io"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-11"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:boxen for tech:docusaurus: npm registry dependencies of @docusaurus/core@3.10.2: boxen ^6.2.1 (source: https://registry.npmjs.org/%40docusaurus%2Fcore).'
    source_url: https://registry.npmjs.org/%40docusaurus%2Fcore
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:chalk for tech:docusaurus: npm registry dependencies of @docusaurus/core@3.10.2: chalk ^4.1.2 (source: https://registry.npmjs.org/%40docusaurus%2Fcore).'
    source_url: https://registry.npmjs.org/%40docusaurus%2Fcore
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:chokidar for tech:docusaurus: npm registry dependencies of @docusaurus/core@3.10.2: chokidar ^3.5.3 (source: https://registry.npmjs.org/%40docusaurus%2Fcore).'
    source_url: https://registry.npmjs.org/%40docusaurus%2Fcore
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:commander for tech:docusaurus: npm registry dependencies of @docusaurus/core@3.10.2: commander ^5.1.0 (source: https://registry.npmjs.org/%40docusaurus%2Fcore).'
    source_url: https://registry.npmjs.org/%40docusaurus%2Fcore
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:escape-html for tech:docusaurus: npm registry dependencies of @docusaurus/core@3.10.2: escape-html ^1.0.3 (source: https://registry.npmjs.org/%40docusaurus%2Fcore).'
    source_url: https://registry.npmjs.org/%40docusaurus%2Fcore
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:execa for tech:docusaurus: npm registry dependencies of @docusaurus/core@3.10.2: execa ^5.1.1 (source: https://registry.npmjs.org/%40docusaurus%2Fcore).'
    source_url: https://registry.npmjs.org/%40docusaurus%2Fcore
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:fs-extra for tech:docusaurus: npm registry dependencies of @docusaurus/core@3.10.2: fs-extra ^11.1.1 (source: https://registry.npmjs.org/%40docusaurus%2Fcore).'
    source_url: https://registry.npmjs.org/%40docusaurus%2Fcore
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:html-webpack-plugin for tech:docusaurus: npm registry dependencies of @docusaurus/core@3.10.2: html-webpack-plugin ^5.6.0 (source: https://registry.npmjs.org/%40docusaurus%2Fcore).'
    source_url: https://registry.npmjs.org/%40docusaurus%2Fcore
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:lodash for tech:docusaurus: npm registry dependencies of @docusaurus/core@3.10.2: lodash ^4.17.21 (source: https://registry.npmjs.org/%40docusaurus%2Fcore).'
    source_url: https://registry.npmjs.org/%40docusaurus%2Fcore
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:open for tech:docusaurus: npm registry dependencies of @docusaurus/core@3.10.2: open ^8.4.0 (source: https://registry.npmjs.org/%40docusaurus%2Fcore).'
    source_url: https://registry.npmjs.org/%40docusaurus%2Fcore
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:p-map for tech:docusaurus: npm registry dependencies of @docusaurus/core@3.10.2: p-map ^4.0.0 (source: https://registry.npmjs.org/%40docusaurus%2Fcore).'
    source_url: https://registry.npmjs.org/%40docusaurus%2Fcore
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:prompts for tech:docusaurus: npm registry dependencies of @docusaurus/core@3.10.2: prompts ^2.4.2 (source: https://registry.npmjs.org/%40docusaurus%2Fcore).'
    source_url: https://registry.npmjs.org/%40docusaurus%2Fcore
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:react-router for tech:docusaurus: npm registry dependencies of @docusaurus/core@3.10.2: react-router ^5.3.4 (source: https://registry.npmjs.org/%40docusaurus%2Fcore).'
    source_url: https://registry.npmjs.org/%40docusaurus%2Fcore
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:semver for tech:docusaurus: npm registry dependencies of @docusaurus/core@3.10.2: semver ^7.5.4 (source: https://registry.npmjs.org/%40docusaurus%2Fcore).'
    source_url: https://registry.npmjs.org/%40docusaurus%2Fcore
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:tslib for tech:docusaurus: npm registry dependencies of @docusaurus/core@3.10.2: tslib ^2.6.0 (source: https://registry.npmjs.org/%40docusaurus%2Fcore).'
    source_url: https://registry.npmjs.org/%40docusaurus%2Fcore
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: relationship requires tech:webpack for tech:docusaurus: npm registry dependencies of @docusaurus/core@3.10.2: webpack ^5.95.0 (source: https://registry.npmjs.org/%40docusaurus%2Fcore).'
    source_url: https://registry.npmjs.org/%40docusaurus%2Fcore
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: 'Staging draft evidence: relationship requires tech:webpack-dev-server for tech:docusaurus: npm registry dependencies of @docusaurus/core@3.10.2: webpack-dev-server ^5.2.2 (source: https://registry.npmjs.org/%40docusaurus%2Fcore).'
    source_url: https://registry.npmjs.org/%40docusaurus%2Fcore
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-022
    claim: 'Staging draft evidence: relationship requires tech:webpack-merge for tech:docusaurus: npm registry dependencies of @docusaurus/core@3.10.2: webpack-merge ^6.0.1 (source: https://registry.npmjs.org/%40docusaurus%2Fcore).'
    source_url: https://registry.npmjs.org/%40docusaurus%2Fcore
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact timing of future major releases and Webpack-to-Rspack build changes should be checked in upgrade guides."
spec:
  domain: "documentation_static_site"
  primary_languages: ["TypeScript", "Markdown", "MDX"]
  rendering_or_execution_model: "React-rendered static HTML with MDX content and optional client hydration"
  install_command: "npx create-docusaurus@3.10.2 my-site classic"
  routing_model: "filesystem_docs_with_versioned_snapshots"
  deployment_targets: ["github_pages", "vercel", "netlify", "cloudflare_pages"]
  built_in_capabilities: ["docs_versioning", "i18n", "sidebar_generation", "mdx_components", "blog"]
  starter_cli: "npx create-docusaurus@3.10.2"
---

# Docusaurus

## Overview
Docusaurus is Meta's static documentation site generator. Content lives as Markdown/MDX files and is rendered through React, with a classic preset that bundles docs, blog, themes, and versioning. It is the framework behind many large open-source documentation sites that need multiple maintained doc versions side by side.

## When to use
- Product or project documentation needing versioned docs (current/next/release branches) and translations.
- MDX pages that embed live React components and diagrams.
- Teams already standardised on React/Node tooling.

## When to avoid
- A minimal marketing or single-page docs site where a lighter generator suffices.
- Builds where Webpack startup time matters more than the plugin ecosystem.

## Installation and setup

```bash
npx create-docusaurus@3.10.2 my-site classic
cd my-site
npm install
```

## Configuration and usage
Site configuration lives in `docusaurus.config.ts`:

```typescript
import type { Config } from "@docusaurus/types";

const config: Config = {
  title: "My Project",
  url: "https://example.com",
  baseUrl: "/",
  onBrokenLinks: "throw",
  presets: [
    [
      "classic",
      {
        docs: { sidebarPath: "./sidebars.ts" },
      },
    ],
  ],
};
export default config;
```

```bash
npm run start   # local dev server
npm run build   # static output in build/
```

## Limitations and trade-offs
- Heavier build pipeline than VitePress/Starlight for large doc sets.
- Versioned docs multiply content maintenance when backporting fixes.
- Search is delegated to providers such as Algolia or local plugins.

## Security and trust
- Third-party Docusaurus plugins execute at build time; pin versions in the lockfile.
- Run `onBrokenLinks: "throw"` in CI to catch dead or unsafe outbound references early.

## Version notes
- `v3.10.2` is the latest verified stable release as of 2026-12-11.
- The GitHub repository moved from `facebook/docusaurus` to `meta/docusaurus`; old links redirect.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `v3.10.2`, MIT license, repo move | GitHub releases | 2026-12-11 |
| `ev-002` | MDX docs, versioning, i18n, plugins | docusaurus.io/docs | 2026-12-11 |
| `ev-003` | Releases and changelog | GitHub releases | 2026-12-11 |
| `ev-004` | Official site | Official site | 2026-12-11 |

**Unknowns:** Future major-release timing should be checked in the official migration guides.
