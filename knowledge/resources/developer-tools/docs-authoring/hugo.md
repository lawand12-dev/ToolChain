---
schema_version: "2.0.0"
id: "tech:hugo"
record_revision: 2
kind: "developer_tool"
name: "Hugo"
aliases: ["hugo site generator"]
summary: "Fast static site generator written in Go that builds sites from Markdown content and templates, popular for docs, blogs, and landing pages."
primary_category: "developer-tools"
subcategory: "docs-authoring"
tags: ["open-source", "documentation", "static-site", "go", "cli-first", "markdown"]
maintainer:
  name: "Hugo contributors"
  type: "community"
  url: "https://github.com/gohugoio"
external_ids:
  github_repo: "gohugoio/hugo"
links:
  official_site: "https://gohugo.io/"
  documentation: "https://gohugo.io/documentation/"
  repository: "https://github.com/gohugoio/hugo"
  changelog: "https://github.com/gohugoio/hugo/releases"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0-licensed open-source static site generator."
  status: "verified"
platforms: ["linux", "macos", "windows"]
languages: ["Go"]
software_status:
  state: "active"
  note: "Single-binary Go generator known for very fast builds of large content trees with Go templates and shortcodes."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.172.1"
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2019-08-17"
fit:
  use_when:
    - {statement: "You build a docs site, blog, or landing pages from thousands of Markdown files and need fast rebuilds.", evidence_ids: ["ev-002"]}
    - {statement: "You want a single static binary generator with no Node toolchain in the docs pipeline.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your docs need React components or MDX interactivity inside pages (use Docusaurus/Astro).", evidence_ids: ["ev-002"]}
    - {statement: "Your team writes templates in Jinja/Python and wants MkDocs Material conventions.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Extremely fast single-binary static builds, traded against Go-template conventions and fewer UI-component ecosystems.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:docusaurus", relation: "alternative_to", conditions: "Both generate documentation sites; Hugo is a Go-template static generator, Docusaurus is a React/MDX framework.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:mkdocs-material", relation: "alternative_to", conditions: "Both render Markdown docs statically; Hugo uses Go templates and shortcodes, MkDocs Material uses Python and Jinja themes.", status: "verified", evidence_ids: ["ev-002"]}
  - target_id: "tech:go"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Building Hugo from source requires Go 1.27.0 or later; released binaries do not need a Go toolchain."
    status: "conditional"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "static_build_pipeline"]
  trust_notes: "Hugo templates and shortcodes execute at build time; only use themes and modules from trusted sources in CI."
evidence:
  - {id: "ev-001", claim: "The official gohugoio/hugo repository publishes Hugo under the Apache-2.0 licence.", source_url: "https://github.com/gohugoio/hugo", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Hugo documentation covers content organisation, templates, shortcodes, and building and serving sites.", source_url: "https://gohugo.io/documentation/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official gohugoio/hugo release v0.172.1 confirms latest stable version 0.172.1.", source_url: "https://github.com/gohugoio/hugo/releases/tag/v0.172.1", source_tier: "tier1_official_primary", version_scope: "0.172.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official gohugoio/hugo releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/gohugoio/hugo/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Hugo README states building Hugo from source requires Go version 1.27.0 or later."
    source_url: "https://github.com/gohugoio/hugo/blob/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one."
spec:
  interface: "cli"
  install_methods: ["homebrew", "apt", "dnf", "winget", "binary_release", "nix"]
  primary_workflows: ["static_site_generation", "documentation_sites", "content_publishing"]
  config_files: ["hugo.toml", "hugo.yaml", "config/_default/"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Hugo

## Overview
Hugo is a static site generator written in Go that turns Markdown content, front matter metadata, and Go templates into a complete website in one fast build. It suits documentation sets, blogs, and marketing sites where build speed and a single binary matter more than in-page React components.

## When to use
- You build a docs site, blog, or landing pages from thousands of Markdown files and need fast rebuilds.
- You want a single static binary generator with no Node toolchain in the docs pipeline.

## When to avoid
- Your docs need React components or MDX interactivity inside pages (use Docusaurus/Astro).
- Your team writes templates in Jinja/Python and wants MkDocs Material conventions.

## Installation and setup
Install Hugo from Homebrew or your distro:
```bash
brew install hugo
hugo version
```

## Configuration and usage
Site configuration is TOML/YAML at the project root, for example `hugo.toml`:
```bash
baseURL = "https://example.org/docs/"
title = "Project Docs"
[params]
author = "Platform Team"
# then: hugo server --buildDrafts
```

## Limitations and trade-offs
- Interactivity inside pages needs JavaScript you ship yourself; no MDX/React component model.
- Go template syntax is its own learning curve for Python/Jinja-oriented teams.
- Large template customisation can hide in theme overrides that are hard to audit.

## Security and trust
- Pin Hugo and theme/module versions in CI; build-time templates execute with CI privileges.
- Do not publish draft content accidentally: keep `--buildDrafts` out of production builds.

## Version notes
- Exact latest stable release was not pinned for this record; releases are published on GitHub (Apache-2.0).
- Template function changes land in minors; snapshot-render key pages after upgrades.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Hugo repository and Apache-2.0 licence | github.com | 2026-12-11 |
| `ev-002` | Official Hugo documentation | gohugo.io | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one.
