---
schema_version: "2.0.0"
id: "tech:quartz"
record_revision: 2
kind: "developer_tool"
name: "Quartz"
aliases: ["Quartz static site", "quartz digital garden"]
summary: "Fast static site generator written in TypeScript that turns Markdown notes into a searchable, graph-linked website suited to digital gardens and documentation."
primary_category: "developer-tools"
subcategory: "docs-authoring"
tags: ["open-source", "static-site", "documentation", "markdown", "javascript", "typescript", "local-first"]
maintainer:
  name: "Jack Zhao"
  type: "individual"
  url: "https://jzhao.xyz/"
external_ids:
  github_repo: "jackyzha0/quartz"
links:
  official_site: "https://quartz.jzhao.xyz/"
  documentation: "https://quartz.jzhao.xyz/features/"
  repository: "https://github.com/jackyzha0/quartz"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source software."
  status: "verified"
platforms: ["linux", "macos", "windows"]
languages: ["TypeScript"]
software_status:
  state: "active"
  note: "Popular TypeScript static generator for Obsidian-style vaults: wikilinks, backlinks, graph view, and full-text search out of the box."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "5.5.0"
  tracked_majors:
    - major: '3'
      status: eol
      released_at: '2022-01-03'
    - major: '4'
      status: eol
      released_at: '2023-08-21'
      snapshot_path: "knowledge/versions/tech-quartz/4.md"
      migration_url: "https://api.github.com/repos/jackyzha0/quartz/releases?per_page=100&page=1"
    - major: '5'
      status: current
      released_at: '2026-11-09'
fit:
  use_when:
    - {statement: "You keep notes in Markdown with wikilinks/backlinks and want to publish them as a fast, linked website.", evidence_ids: ["ev-002"]}
    - {statement: "You are building a digital garden or personal docs site and want graph/search features without a database.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a heavy CMS, e-commerce, or server-rendered app; Quartz emits a static site by design.", evidence_ids: ["ev-002"]}
    - {statement: "Your content is not Markdown-first; Hugo/Eleventy template pipelines fit arbitrary content better.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Notes-to-website publishing with wikilinks and graph view included, traded against a Node/TypeScript toolchain and static-only output.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:hugo", relation: "alternative_to", conditions: "Both are fast static site generators; Quartz is TypeScript/Markdown-notes-first with graph features, Hugo is a Go binary for general sites.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:eleventy", relation: "alternative_to", conditions: "Both build static sites from templates/content; Eleventy is template-language agnostic, Quartz optimises the Markdown-note publishing loop.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:astro", relation: "alternative_to", conditions: "Both generate static sites; Quartz is optimised for publishing Markdown notes while Astro is a general web framework for content sites.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process"]
  trust_notes: "Quartz plugins and config are TypeScript executed at build time; pin versions, review plugins, and build untrusted vaults in sandboxed CI like any Node project."
evidence:
  - {id: "ev-001", claim: "The official jackyzha0/quartz repository publishes Quartz under the MIT licence as a fast static site generator for Markdown notes.", source_url: "https://github.com/jackyzha0/quartz", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Quartz documentation documents Quartz's official product/documentation surface.", source_url: "https://quartz.jzhao.xyz/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official jackyzha0/quartz release v5.5.0 confirms Quartz version 5.5.0.", "source_url": "https://github.com/jackyzha0/quartz/releases/tag/v5.5.0", "source_tier": "tier1_official_primary", "version_scope": "5.5.0", "observed_at": "2026-12-15"}
  - id: "ev-004"
    claim: "Official jackyzha0/quartz releases page publishes the 5.x release history used for tracked majors."
    source_url: "https://github.com/jackyzha0/quartz/releases"
    source_tier: "tier1_official_primary"
    version_scope: "5.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official jackyzha0/quartz releases page lists versioned Quartz releases."
    source_url: "https://github.com/jackyzha0/quartz/releases"
    source_tier: "tier1_official_primary"
    version_scope: "5.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check quartz.jzhao.xyz or GitHub releases before citing one."
  - "Plugin and transformer APIs evolve between majors; pin Quartz and plugins when publishing long-lived gardens."
spec:
  interface: "cli"
  install_methods: ["npm", "npx"]
  primary_workflows: ["digital_garden_publishing", "markdown_site_generation", "documentation_site_building"]
  config_files: ["quartz.config.ts", "quartz.layout.ts"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Quartz

## Overview
Quartz is a static site generator (TypeScript) that converts a folder of Markdown notes into a fast website with full-text search, backlinks, an interactive link graph, and Obsidian-compatible wikilinks. Configuration and layout are TypeScript, transforms (wikilink resolution, syntax highlighting, embeds) are plugins, and output is plain static HTML you can host anywhere. It powers many digital gardens and note-based documentation sites.

## When to use
- You keep notes in Markdown with wikilinks/backlinks and want to publish them as a fast, linked website.
- You are building a digital garden or personal docs site and want graph/search features without a database.

## When to avoid
- You need a heavy CMS, e-commerce, or server-rendered app; Quartz emits a static site by design.
- Your content is not Markdown-first; Hugo/Eleventy template pipelines fit arbitrary content better.

## Installation and setup
Install Quartz with the package manager for your platform:
```bash
npm install -g quartz
npx quartz build --help | head -5
```

## Configuration and usage
Site behaviour is declared in TypeScript config/layout files; content is just Markdown in your vault directory:
```bash
npx quartz build -d ./notes -o ./public && test -f public/index.html && echo OK
```

## Limitations and trade-offs
- Static output only: comments, accounts, and dynamic features are external services you bolt on.
- Node toolchain required in CI with lockfile discipline, unlike Hugo's single binary.
- Wikilink/backlink semantics assume an Obsidian-ish writing style; arbitrary CMS content fights the grain.

## Security and trust
- Build-time TypeScript plugins run with CI privileges; pin dependencies and review new plugins.
- Publish only the built `public/` output: raw vaults may contain drafts and private notes.

## Version notes
- Exact latest stable release was not pinned for this record; check GitHub releases of jackyzha0/quartz for the current release.
- Quartz is MIT-licensed; plugins carry their own licences.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Quartz repository and licence | github.com | 2026-12-11 |
| `ev-002` | Official Quartz documentation | quartz.jzhao.xyz | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check quartz.jzhao.xyz or GitHub releases before citing one. Plugin and transformer APIs evolve between majors; pin Quartz and plugins when publishing long-lived gardens.
