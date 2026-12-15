---
schema_version: "2.0.0"
id: "tech:pulsar-edit"
record_revision: 2
kind: "developer_tool"
name: "Pulsar Editor"
aliases: ["Pulsar Edit"]
summary: "Community-led Electron text editor forked from Atom, offering a deeply customisable hackable editing experience with packages and themes on Linux, macOS, and Windows."
primary_category: "developer-tools"
subcategory: "ides-editors"
tags: ["open-source", "editor", "extensible", "desktop", "cross-platform", "javascript", "local-first"]
maintainer:
  name: "Pulsar contributors"
  type: "community"
  url: "https://pulsar-edit.dev/"
external_ids:
  github_repo: "pulsar-edit/pulsar"
links:
  official_site: "https://pulsar-edit.dev/"
  documentation: "https://docs.pulsar-edit.dev/customizing-pulsar/"
  repository: "https://github.com/pulsar-edit/pulsar"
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
  note: "Community fork of the discontinued Atom editor, maintained by the Pulsar Edit project as a hackable Electron editor."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.133.1"
  tracked_majors:
    - major: '1'
      status: current
      released_at: "2023-02-16"
fit:
  use_when:
    - {statement: "You want an Atom-style hackable editor you can reconfigure with packages, themes, and init scripts.", evidence_ids: ["ev-002"]}
    - {statement: "You are migrating off Atom and want a community-maintained Electron editor that reuses its package ecosystem.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need the full VS Code marketplace and Microsoft language tooling; use VS Code instead of Pulsar.", evidence_ids: ["ev-002"]}
    - {statement: "You want a fast native or terminal editor; Pulsar is an Electron GUI with a larger footprint than Neovim or Zed.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Deep hackability and Atom package compatibility, traded against an Electron footprint and dependence on the community package ecosystem.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:atom", relation: "alternative_to", conditions: "Pulsar is a community fork of Atom, reusing its package and theme ecosystem as a maintained successor.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:vscode", relation: "alternative_to", conditions: "Both are extensible Electron editors; Pulsar emphasises Atom-style hackability, VS Code has the larger marketplace and language ecosystem.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:electron", relation: "works_with", conditions: "Pulsar is built on Electron, so its editor extends Electron web technology with Atom packages.", status: "verified", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process"]
  trust_notes: "Pulsar packages run as trusted code with full user privileges; install only packages you trust and review init scripts before sharing a Pulsar configuration."
evidence:
  - {id: "ev-001", claim: "The official pulsar-edit/pulsar repository publishes Pulsar Editor under the MIT licence, with the original Atom work under its MIT terms.", source_url: "https://github.com/pulsar-edit/pulsar", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Pulsar Edit site documents Pulsar as a community-led fork of Atom built on Electron for customisable editing.", source_url: "https://pulsar-edit.dev/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"Official pulsar-edit/pulsar release v1.133.1 confirms latest stable version 1.133.1.","source_url":"https://github.com/pulsar-edit/pulsar/releases/tag/v1.133.1","source_tier":"tier1_official_primary","version_scope":"1.133.1","observed_at":"2026-12-15"}
  - id: ev-004
    claim: 'Official pulsar-edit/pulsar releases page publishes the 1.x release history used for tracked majors.'
    source_url: https://github.com/pulsar-edit/pulsar/releases
    source_tier: tier1_official_primary
    version_scope: 1.x
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check pulsar-edit.dev before citing one."
  - "Atom package compatibility is broad but not total; test legacy packages before depending on them in a team setup."
spec:
  interface: "gui"
  install_methods: ["installer"]
  primary_workflows: ["code_editing", "package_and_theme_customisation", "atom_package_migration", "text_editing"]
  config_files: ["~/.pulsar/config.cson"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: true
---

# Pulsar Editor

## Overview
Pulsar Editor is a community-led text editor forked from the discontinued Atom editor and built on Electron. It keeps Atom's model of everything being customisable — packages, themes, keymaps, menus, and init scripts in JavaScript and CoffeeScript-era config — with a modern package manager and cross-platform builds for Linux, macOS, and Windows. The project positions itself as a zero-compromise combination of hackability and usability for people who liked Atom.

## When to use
- You want an Atom-style hackable editor you can reconfigure with packages, themes, and init scripts.
- You are migrating off Atom and want a community-maintained Electron editor that reuses its package ecosystem.

## When to avoid
- You need the full VS Code marketplace and Microsoft language tooling; use VS Code instead of Pulsar.
- You want a fast native or terminal editor; Pulsar is an Electron GUI with a larger footprint than Neovim or Zed.

## Installation and setup
Install Pulsar Editor with the installer for your platform:
```bash
# Download the Linux, macOS, or Windows build from pulsar-edit.dev, then:
pulsar --version
```

## Configuration and usage
Settings, keymaps, and installed packages live in your Pulsar config directory; most customisation is declarative config plus packages:
```bash
pulsar ~/.pulsar/config.cson   # opens settings; install packages from the GUI package manager
ppm list 2>/dev/null || echo "manage packages inside Pulsar (Settings > Packages)"
```

## Limitations and trade-offs
- Electron footprint: slower startup and higher memory than native editors like Zed, Neovim, or Emacs.
- The package ecosystem is community-maintained since the Atom shutdown; some packages are unmaintained.
- No first-party VS Code marketplace parity; extension availability and quality vary by package.

## Security and trust
- Packages and init scripts execute with your full user privileges; only install packages from sources you trust.
- Review shared Pulsar configs before loading them: keymaps and snippets can hide unexpected commands.

## Version notes
- Exact latest stable release was not pinned for this record; check pulsar-edit.dev downloads or GitHub releases of pulsar-edit/pulsar.
- Pulsar is MIT-licensed; individual community packages carry their own licences.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Pulsar repository and licence | github.com | 2026-12-11 |
| `ev-002` | Official Pulsar Edit site | pulsar-edit.dev | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check pulsar-edit.dev before citing one. Atom package compatibility is broad but not total; test legacy packages before depending on them in a team setup.
