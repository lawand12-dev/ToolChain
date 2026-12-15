---
schema_version: "2.0.0"
id: "tech:mdbook"
record_revision: 2
kind: "developer_tool"
name: "mdBook"
aliases: ["mdbook cli"]
summary: "Command-line tool that builds books and documentation sites from Markdown chapters with a SUMMARY.md table of contents, used by Rust project docs."
primary_category: "developer-tools"
subcategory: "docs-authoring"
tags: ["open-source", "documentation", "markdown", "rust", "static-site", "cli-first"]
maintainer:
  name: "rust-lang contributors"
  type: "community"
  url: "https://github.com/rust-lang"
external_ids:
  github_repo: "rust-lang/mdBook"
links:
  official_site: "https://rust-lang.github.io/mdBook/"
  documentation: "https://rust-lang.github.io/mdBook/format/configuration/"
  repository: "https://github.com/rust-lang/mdBook"
  changelog: "https://github.com/rust-lang/mdBook/releases"
license:
  spdx: "MPL-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MPL-2.0 licensed open-source documentation builder."
  status: "verified"
platforms: ["linux", "macos", "windows"]
languages: ["Rust", "Markdown"]
software_status:
  state: "active"
  note: "The builder behind much of the Rust book ecosystem; markdown chapters plus a SUMMARY.md become a static HTML book."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.5.4"
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2015-08-11"
fit:
  use_when:
    - {statement: "You publish a Markdown book or manual and want a fast static HTML build with a SUMMARY.md outline.", evidence_ids: ["ev-002"]}
    - {statement: "You need Rust-project-style documentation that deploys as plain static files anywhere.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a full docs framework with versioning, search plugins, and React components (use Docusaurus).", evidence_ids: ["ev-002"]}
    - {statement: "Your docs are a marketing site with heavy templating rather than a linear book.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Dead-simple linear Markdown books with fast builds, traded against a narrower plugin and theming ecosystem.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:docusaurus", relation: "alternative_to", conditions: "Both build documentation sites; mdBook targets linear Markdown books, Docusaurus targets versioned product docs with React.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:mkdocs-material", relation: "alternative_to", conditions: "Both render Markdown docs to static sites; mdBook is book-shaped with SUMMARY.md, MkDocs Material is site-shaped.", status: "verified", evidence_ids: ["ev-002"]}
  - target_id: "tech:cargo"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "mdBook installs and builds via Cargo (cargo install mdbook) per the official installation guide."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "static_build_pipeline"]
  trust_notes: "mdBook preprocessors and renderers execute during the build; only enable backends and preprocessors from trusted sources."
evidence:
  - {id: "ev-001", claim: "The official rust-lang/mdBook repository and its LICENSE publish mdBook under the Mozilla Public License 2.0 terms.", source_url: "https://github.com/rust-lang/mdBook", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official mdBook documentation covers book structure, SUMMARY.md chapters, configuration, and preprocessors.", source_url: "https://rust-lang.github.io/mdBook/format/configuration/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official rust-lang/mdBook release v0.5.4 confirms latest stable version 0.5.4.", source_url: "https://github.com/rust-lang/mdBook/releases/tag/v0.5.4", source_tier: "tier1_official_primary", version_scope: "0.5.4", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official rust-lang/mdBook releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/rust-lang/mdBook/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official mdBook installation guide builds and installs mdBook with cargo install mdbook after installing Rust and Cargo."
    source_url: "https://rust-lang.github.io/mdBook/guide/installation.html"
    source_tier: "tier1_official_primary"
    version_scope: "current"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one."
  - "mdBook licence terms were recorded from the repository LICENSE and crate metadata; confirm MPL-2.0 terms before redistributing patched copies."
spec:
  interface: "cli"
  install_methods: ["cargo", "homebrew", "binary_release", "nix"]
  primary_workflows: ["documentation_building", "markdown_books", "static_publishing"]
  config_files: ["book.toml", "src/SUMMARY.md"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# mdBook

## Overview
mdBook turns a directory of Markdown chapters, organised by a SUMMARY.md table of contents, into a static HTML book with navigation, search, and theming. It is the tool behind the Rust Book and much of the Rust ecosystem's documentation, favouring a linear book model and fast rebuilds.

## When to use
- You publish a Markdown book or manual and want a fast static HTML build with a SUMMARY.md outline.
- You need Rust-project-style documentation that deploys as plain static files anywhere.

## When to avoid
- You need a full docs framework with versioning, search plugins, and React components (use Docusaurus).
- Your docs are a marketing site with heavy templating rather than a linear book.

## Installation and setup
Install mdBook with cargo:
```bash
cargo install mdbook
mdbook --version
```

## Configuration and usage
A book needs `book.toml` and a `src/SUMMARY.md`; minimal config:
```bash
# book.toml
[book]
title = "My Project Book"
authors = ["Ada Lovelace"]
language = "en"
# build and serve: mdbook serve --open
```

## Limitations and trade-offs
- The linear book model fits manuals better than sprawling product docs with versioning.
- Theming and plugins are simpler than Docusaurus/MkDocs ecosystems.
- Math and diagram support come via preprocessors you must wire up yourself.

## Security and trust
- Preprocessors run arbitrary commands during builds; vet them like build scripts in CI.
- Publish only the built `book/` output; keep source drafts and notes out of the deployed site.

## Version notes
- Exact latest stable release was not pinned for this record; releases are published on GitHub (MPL-2.0).
- Preprocessor APIs evolve between releases; pin mdBook in CI the same way you pin other builders.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | mdBook repository and MPL-2.0 licence | github.com | 2026-12-11 |
| `ev-002` | Official mdBook documentation | rust-lang.github.io | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one. mdBook licence terms were recorded from the repository LICENSE and crate metadata; confirm MPL-2.0 terms before redistributing patched copies.
