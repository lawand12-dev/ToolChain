---
schema_version: "2.0.0"
id: "tech:antora"
record_revision: 2
kind: "developer_tool"
name: "Antora"
aliases: ["antora docs"]
summary: "Modular static site generator for multi-repository AsciiDoc documentation sites, assembling components and versions from many Git repositories into one versioned site."
primary_category: "developer-tools"
subcategory: "docs-authoring"
tags: ["open-source", "documentation", "static-site", "javascript", "cli-first"]
maintainer:
  name: "Antora Project"
  type: "community"
  url: "https://antora.org"
links:
  official_site: "https://antora.org/"
  documentation: "https://docs.antora.org/antora/latest/"
  repository: "https://gitlab.com/antora/antora"
license:
  spdx: "MPL-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MPL-2.0 licensed open-source documentation site generator."
  status: "verified"
platforms: ["linux", "macos", "windows"]
languages: ["JavaScript"]
software_status:
  state: "active"
  note: "Built by the Asciidoctor lead maintainers for versioned multi-repo doc sets; content stays in Git repositories."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.2.3"
  tracked_majors: [{"major": "3", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "Your documentation is AsciiDoc spread across several Git repositories and needs one versioned site.", evidence_ids: ["ev-002"]}
    - {statement: "You need component/version navigation assembled from remote content without copying docs into one repo.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your docs are Markdown in one repository; Docusaurus, MkDocs Material, or VitePress fit better.", evidence_ids: ["ev-002"]}
    - {statement: "You need React-component-authored pages rather than AsciiDoc content with a UI bundle.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Multi-repository versioned AsciiDoc sites from a single playbook, traded against AsciiDoc-only authoring and UI-bundle customisation.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:docusaurus", relation: "alternative_to", conditions: "Both build versioned documentation sites; Antora assembles AsciiDoc from many repos, Docusaurus uses React/MDX in typically one repo.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:mdbook", relation: "alternative_to", conditions: "Both build documentation sites; Antora is multi-repo and versioned, mdBook is a single linear Markdown book.", status: "verified", evidence_ids: ["ev-002"]}
  - target_id: "tech:asciidoctor"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Antora processes AsciiDoc content through Asciidoctor when building documentation sites."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "network_remote_access", "static_build_pipeline"]
  trust_notes: "Antora clones content repositories and runs Asciidoctor extensions during builds; only build trusted playbooks/content in CI and pin UI bundles."
evidence:
  - {id: "ev-001", claim: "The official Antora GitLab repository publishes Antora under the Mozilla Public License 2.0 terms.", source_url: "https://gitlab.com/antora/antora", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Antora documentation covers playbooks, components, versions, content repositories, and UI bundles.", source_url: "https://docs.antora.org/antora/latest/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 3.2.3 confirmed via Official Antora GitLab repository tags: latest tag v3.2.3 'release 3.2.3' (2026-11-15); npm @antora/cli latest 3.2.3 agrees. (accessed 2026-12-12).", "source_url": "https://gitlab.com/antora/antora/-/tags", "source_tier": "tier1_official_primary", "version_scope": "3.2.3", "observed_at": "2026-12-12"}
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check the Antora project releases before citing one."
  - "UI bundle templates carry their own licensing; confirm terms for any custom bundle you ship."
spec:
  interface: "cli"
  install_methods: ["npm", "npx", "docker"]
  primary_workflows: ["documentation_building", "multi_repository_sites", "versioned_docs", "asciidoc_publishing"]
  config_files: ["antora-playbook.yml", "antora.yml"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Antora

## Overview
Antora is a modular, multi-repository static site generator for AsciiDoc documentation. A playbook names content sources (local or remote Git repositories), components, and versions; Antora clones/collects the docs, processes them with Asciidoctor.js, and assembles one versioned site with shared navigation — without forcing all docs into a single repository.

## When to use
- Your documentation is AsciiDoc spread across several Git repositories and needs one versioned site.
- You need component/version navigation assembled from remote content without copying docs into one repo.

## When to avoid
- Your docs are Markdown in one repository; Docusaurus, MkDocs Material, or VitePress fit better.
- You need React-component-authored pages rather than AsciiDoc content with a UI bundle.

## Installation and setup
Install Antora from npm:
```bash
npm i -g @antora/cli @antora/site-generator-default
antora --version
```

## Configuration and usage
A minimal playbook points Antora at a content source and a UI bundle:
```yaml
# antora-playbook.yml
site:
  title: Example Docs
content:
  sources:
    - url: ./docs-repo
      branches: HEAD
ui:
  bundle:
    url: ./ui-bundle.zip
```

## Limitations and trade-offs
- AsciiDoc-only authoring: Markdown doc sets should stay on Docusaurus/MkDocs/VitePress.
- Customising look and feel means maintaining a UI bundle, not just CSS tweaks.
- Remote content cloning makes builds heavier; CI needs Git credentials for private sources.

## Security and trust
- Playbooks clone repositories and run extensions at build time; treat playbooks and content sources as build code in CI.
- Private content repositories need read credentials scoped to docs only; never commit those tokens to the playbook.

## Version notes
- Exact latest stable release was not pinned for this record; check the Antora project for the current release (MPL-2.0).
- UI bundle and extension APIs evolve; pin Antora and your bundle together per doc site release.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Antora repository and MPL-2.0 licence | gitlab.com | 2026-12-11 |
| `ev-002` | Official Antora documentation | docs.antora.org | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check the Antora project releases before citing one. UI bundle templates carry their own licensing; confirm terms for any custom bundle you ship.
