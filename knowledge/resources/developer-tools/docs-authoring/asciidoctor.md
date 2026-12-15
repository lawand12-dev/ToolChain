---
schema_version: "2.0.0"
id: "tech:asciidoctor"
record_revision: 2
kind: "developer_tool"
name: "Asciidoctor"
aliases: ["asciidoctor cli"]
summary: "Fast AsciiDoc processor written in Ruby, with JavaScript and JVM ports, that converts AsciiDoc documents to HTML, PDF, and other outputs for books, manuals, and docs sites."
primary_category: "developer-tools"
subcategory: "docs-authoring"
tags: ["open-source", "documentation", "cli-first", "static-site", "local-first"]
maintainer:
  name: "Asciidoctor Project"
  type: "community"
  url: "https://asciidoctor.org"
external_ids:
  github_repo: "asciidoctor/asciidoctor"
links:
  official_site: "https://asciidoctor.org/"
  documentation: "https://docs.asciidoctor.org/"
  repository: "https://github.com/asciidoctor/asciidoctor"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source AsciiDoc processor."
  status: "verified"
platforms: ["linux", "macos", "windows"]
languages: ["Ruby", "JavaScript"]
software_status:
  state: "active"
  note: "Reference open-source AsciiDoc processor; Antora and many book pipelines build on Asciidoctor.js or the Ruby implementation."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.0.26"
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2013-08-27'
    - major: '1'
      status: unknown
      released_at: '2014-09-19'
    - major: '2'
      status: current
      released_at: '2019-03-22'
fit:
  use_when:
    - {statement: "You author manuals, books, or specs in AsciiDoc and convert them to HTML or PDF in CI.", evidence_ids: ["ev-002"]}
    - {statement: "You feed AsciiDoc content into Antora or another pipeline that expects Asciidoctor-compatible output.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your docs are Markdown-first and you want MkDocs, Docusaurus, or mdBook conventions instead.", evidence_ids: ["ev-002"]}
    - {statement: "You need a full multi-page docs site framework with nav and versioning rather than a document converter.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Rich AsciiDoc semantics and fast multi-format conversion, traded against a syntax and extension model distinct from Markdown toolchains.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:mdbook", relation: "alternative_to", conditions: "Both convert authored text to documentation sites/books; Asciidoctor processes AsciiDoc to multiple formats, mdBook builds linear Markdown books.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:mkdocs-material", relation: "alternative_to", conditions: "Both produce documentation output; Asciidoctor is a document converter, MkDocs Material is a Markdown site generator and theme.", status: "verified", evidence_ids: ["ev-002"]}
  - target_id: "tech:ruby"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The core Asciidoctor implementation is written in Ruby; AsciidoctorJ and Asciidoctor.js provide JVM and JavaScript variants."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "static_build_pipeline"]
  trust_notes: "Asciidoctor extensions and include files execute during conversion; enable extensions from trusted sources and treat document includes like build inputs in CI."
evidence:
  - {id: "ev-001", claim: "The official asciidoctor/asciidoctor repository publishes Asciidoctor under the MIT licence terms.", source_url: "https://github.com/asciidoctor/asciidoctor", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Asciidoctor documentation covers the CLI, attributes, extensions, and converting AsciiDoc documents.", source_url: "https://docs.asciidoctor.org/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official asciidoctor/asciidoctor release v2.0.26 confirms latest stable version 2.0.26.", source_url: "https://github.com/asciidoctor/asciidoctor/releases/tag/v2.0.26", source_tier: "tier1_official_primary", version_scope: "2.0.26", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official asciidoctor/asciidoctor releases page publishes the 2.x release history used for tracked majors."
    source_url: "https://github.com/asciidoctor/asciidoctor/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official asciidoctor/asciidoctor releases page lists versioned Asciidoctor releases."
    source_url: "https://github.com/asciidoctor/asciidoctor/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Asciidoctor README states Asciidoctor is written in Ruby, while also running on JVM or JavaScript via AsciidoctorJ or Asciidoctor.js."
    source_url: "https://raw.githubusercontent.com/asciidoctor/asciidoctor/main/README.adoc"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one."
  - "PDF conversion uses the separate asciidoctor-pdf toolchain; its version is tracked independently of the core converter."
spec:
  interface: "cli"
  install_methods: ["apt", "homebrew", "gem", "npm", "docker"]
  primary_workflows: ["asciidoc_conversion", "documentation_building", "html_and_pdf_publishing"]
  config_files: ["asciidoc.conf", "attributes.adoc"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Asciidoctor

## Overview
Asciidoctor is the open-source AsciiDoc processor: given `.adoc` documents it produces HTML, DocBook, PDF (via asciidoctor-pdf), and other outputs. Originally Ruby, it also powers Asciidoctor.js in Node/browser pipelines and underpins Antora's document model, making it the converter choice when docs need AsciiDoc semantics like rigorous cross-references, tables, and conditional content.

## When to use
- You author manuals, books, or specs in AsciiDoc and convert them to HTML or PDF in CI.
- You feed AsciiDoc content into Antora or another pipeline that expects Asciidoctor-compatible output.

## When to avoid
- Your docs are Markdown-first and you want MkDocs, Docusaurus, or mdBook conventions instead.
- You need a full multi-page docs site framework with nav and versioning rather than a document converter.

## Installation and setup
Install Asciidoctor with Homebrew or your package manager:
```bash
brew install asciidoctor
asciidoctor --version
```

## Configuration and usage
Convert a document to standalone HTML, passing attributes from the command line:
```bash
asciidoctor -b html5 -a toc=left -o index.html adoc/index.adoc
# PDF (separate toolchain): gem install asciidoctor-pdf && asciidoctor-pdf book.adoc
```

## Limitations and trade-offs
- AsciiDoc syntax/extensions differ from Markdown; teams must pick one authoring dialect per doc set.
- Full site navigation, versioning, and theming are out of scope — pair with Antora or a static host.
- Extensions run Ruby/JS code during conversion; pin extension versions in CI like build plugins.

## Security and trust
- Extensions and `include::` directives process local files during builds; only build trusted doc trees in privileged CI.
- Publish only generated output; AsciiDoc sources may contain internal attributes if you pass them on the command line.

## Version notes
- Exact latest stable release was not pinned for this record; releases are published on GitHub (MIT).
- Attribute and extension APIs evolve between releases; pin Asciidoctor in CI the same way you pin other builders.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Asciidoctor repository and MIT licence | github.com | 2026-12-11 |
| `ev-002` | Official Asciidoctor documentation | docs.asciidoctor.org | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one. PDF conversion uses the separate asciidoctor-pdf toolchain; its version is tracked independently of the core converter.
