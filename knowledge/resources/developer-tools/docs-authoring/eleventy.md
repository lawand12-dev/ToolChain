---
schema_version: "2.0.0"
id: "tech:eleventy"
record_revision: 2
kind: "developer_tool"
name: "Eleventy (11ty)"
aliases: ["11ty"]
summary: "Simpler static site generator (11ty) written in JavaScript that transforms templates and content in multiple languages to a deployable static site without a build framework."
primary_category: "developer-tools"
subcategory: "docs-authoring"
tags: ["open-source", "static-site", "documentation", "javascript", "nodejs", "cli-first", "local-first"]
maintainer:
  name: "Eleventy contributors"
  type: "community"
  url: "https://www.11ty.dev"
external_ids:
  github_repo: "11ty/eleventy"
links:
  official_site: "https://www.11ty.dev/"
  documentation: "https://www.11ty.dev/docs/"
  repository: "https://github.com/11ty/eleventy"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source software."
  status: "verified"
platforms: ["linux", "macos", "windows"]
languages: ["JavaScript"]
software_status:
  state: "active"
  note: "Actively developed JavaScript static site generator with a data-cascade model and multi-template-language support."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.1.8"
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2018-01-09'
    - major: '1'
      status: eol
      released_at: '2022-01-10'
      snapshot_path: "knowledge/versions/tech-eleventy/1.md"
      migration_url: "https://api.github.com/repos/11ty/eleventy/releases?per_page=100&page=1"
    - major: '2'
      status: eol
      released_at: '2023-02-08'
      snapshot_path: "knowledge/versions/tech-eleventy/2.md"
      migration_url: "https://api.github.com/repos/11ty/eleventy/releases?per_page=100&page=1"
    - major: '3'
      status: current
      released_at: '2024-10-01'
fit:
  use_when:
    - {statement: "You want a static site or docs project built from templates and data files without adopting a full framework runtime.", evidence_ids: ["ev-002"]}
    - {statement: "You publish content in Markdown, Nunjucks, Liquid, or WebC and want Eleventy's data cascade to shape pages.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need server rendering, APIs, or a React component ecosystem; Eleventy outputs plain static HTML by design.", evidence_ids: ["ev-002"]}
    - {statement: "You want Hugo's single Go binary speed or Astro's component model instead of a Node toolchain.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "A deliberately simple, flexible static generator with no mandated framework, traded against assembling your own asset pipeline and plugins.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:hugo", relation: "alternative_to", conditions: "Both are static site generators; Eleventy is a Node.js multi-language template transformer, Hugo is a single-binary Go generator with built-in asset pipelines.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:astro-starlight", relation: "alternative_to", conditions: "Both build content sites; Eleventy is template/data-first and framework-agnostic, Astro Starlight is a component-oriented documentation theme.", status: "verified", evidence_ids: ["ev-002"]}
  - target_id: "tech:nodejs"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Eleventy v3.1.8 requires Node.js 18 or higher."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process"]
  trust_notes: "Eleventy runs Node code and template filters during builds; treat eleventy config and plugins like build scripts, pin versions, and build untrusted forks in sandboxed CI."
evidence:
  - {id: "ev-001", claim: "The official 11ty/eleventy repository publishes Eleventy under the MIT licence as a simpler static site generator.", source_url: "https://github.com/11ty/eleventy", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Eleventy's official documentation covers the data cascade, template languages, collections, and building static output.", source_url: "https://www.11ty.dev/docs/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official 11ty/eleventy release v3.1.8 confirms latest stable version 3.1.8.", source_url: "https://github.com/11ty/eleventy/releases/tag/v3.1.8", source_tier: "tier1_official_primary", version_scope: "3.1.8", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official 11ty/eleventy releases page publishes the 3.x release history used for tracked majors."
    source_url: "https://github.com/11ty/eleventy/releases"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official 11ty/eleventy releases page lists versioned Eleventy releases used for tracked majors."
    source_url: "https://github.com/11ty/eleventy/releases"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Eleventy getting-started documentation states Eleventy v3.1.8 requires a JavaScript runtime, typically Node.js version 18 or higher."
    source_url: "https://www.11ty.dev/docs/getting-started/"
    source_tier: "tier1_official_primary"
    version_scope: "3.1.8"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check 11ty.dev or GitHub releases before citing one."
  - "Asset pipelines (images, CSS) are plugin territory; confirm current official plugins rather than assuming Hugo/Astro equivalents."
spec:
  interface: "cli"
  install_methods: ["npm", "npx"]
  primary_workflows: ["static_site_generation", "documentation_site_building", "template_transformation", "content_collections"]
  config_files: ["eleventy.config.js", ".eleventyignore"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Eleventy (11ty)

## Overview
Eleventy (11ty) is a static site generator that transforms templates and content files — Markdown, Nunjucks, Liquid, WebC, and more — through a data cascade into plain HTML output. There is no mandated framework or component model: you supply templates, data files, and collections, and Eleventy supplies the build and dev server. It suits blogs, documentation, and content sites that want maximum template freedom on the Node.js ecosystem.

## When to use
- You want a static site or docs project built from templates and data files without adopting a full framework runtime.
- You publish content in Markdown, Nunjucks, Liquid, or WebC and want Eleventy's data cascade to shape pages.

## When to avoid
- You need server rendering, APIs, or a React component ecosystem; Eleventy outputs plain static HTML by design.
- You want Hugo's single Go binary speed or Astro's component model instead of a Node toolchain.

## Installation and setup
Install Eleventy (11ty) with the package manager for your platform:
```bash
npm install --save-dev @11ty/eleventy
npx eleventy --version
```

## Configuration and usage
Configuration is a JavaScript file (`eleventy.config.js`) returning paths, template formats, and passthrough copies; build in CI with the pinned npm version:
```bash
npx eleventy --input=src --output=_site
# CI gate: npm ci && npx eleventy && test -f _site/index.html
```

## Limitations and trade-offs
- No built-in asset pipeline, image processing, or component framework; those are plugins or your own build steps.
- Template-language mix-and-match is flexible but can confuse contributors used to one templating system per site.
- Node toolchain required: CI images, version pinning, and lockfiles are part of adopting Eleventy.

## Security and trust
- Build-time code (config, custom filters, plugins) runs with CI privileges; pin npm dependencies and review new plugins like build scripts.
- Generated output is static HTML, but source templates may embed internal data; publish only the `_site` output directory.

## Version notes
- Exact latest stable release was not pinned for this record; check 11ty.dev release notes or GitHub releases for the current release.
- Eleventy is MIT-licensed; Node version requirements track the current major release, so pin both when standardising a site.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Eleventy (11ty) repository and licence | github.com | 2026-12-11 |
| `ev-002` | Official Eleventy (11ty) documentation | 11ty.dev | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check 11ty.dev or GitHub releases before citing one. Asset pipelines (images, CSS) are plugin territory; confirm current official plugins rather than assuming Hugo/Astro equivalents.
