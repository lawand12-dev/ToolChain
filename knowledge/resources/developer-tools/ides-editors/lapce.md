---
schema_version: "2.0.0"
id: "tech:lapce"
record_revision: 2
kind: "developer_tool"
name: "Lapce"
aliases: ["lapce editor"]
summary: "Open-source code editor written in Rust with a native GUI, LSP support, and remote development ambitions aimed at fast, modern editing."
primary_category: "developer-tools"
subcategory: "ides-editors"
tags: ["open-source", "editor", "rust", "lsp", "desktop", "cross-platform"]
maintainer:
  name: "Lapce contributors"
  type: "community"
  url: "https://lapce.dev"
external_ids:
  github_repo: "lapce/lapce"
links:
  official_site: "https://lapce.dev/"
  documentation: "https://github.com/lapce/lapce/blob/master/README.md"
  repository: "https://github.com/lapce/lapce"
  changelog: "https://github.com/lapce/lapce/releases"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0-licensed open-source code editor."
  status: "verified"
platforms: ["linux", "macos", "windows"]
languages: ["Rust"]
software_status:
  state: "active"
  note: "Native Rust editor with LSP-backed language features; release cadence and feature set have been irregular, so pin a build for team use."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.4.6"
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2021-10-06"
fit:
  use_when:
    - {statement: "You want a fast native Rust editor with LSP language features rather than an Electron editor.", evidence_ids: ["ev-002"]}
    - {statement: "You edit code on Linux or macOS and prefer a single lightweight open-source GUI editor.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You depend on a specific VS Code-only extension ecosystem that has no Lapce equivalent.", evidence_ids: ["ev-002"]}
    - {statement: "Your team needs the most mature debugging or remote-development stack on day one.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Native speed and an open Rust codebase, traded against a smaller extension ecosystem than VS Code.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:vscode", relation: "alternative_to", conditions: "Both are GUI code editors with LSP support; Lapce is a native Rust editor, VS Code is the Electron extension-host incumbent.", status: "verified", evidence_ids: ["ev-002"]}
  - target_id: "tech:rust"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Lapce is written in pure Rust."
    status: "verified"
    evidence_ids: ["ev-005"]
  - target_id: "tech:vim"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Lapce provides toggleable Vim-like modal editing as a first-class feature; this does not require an external Vim installation."
    status: "conditional"
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  permissions_required: ["workspace_filesystem", "lsp_server_subprocesses", "terminal_shell"]
  trust_notes: "Language servers and terminal commands run with user privileges; review workspace settings and spawned servers from cloned projects."
evidence:
  - {id: "ev-001", claim: "The official lapce/lapce repository publishes Lapce under the Apache-2.0 licence.", source_url: "https://github.com/lapce/lapce", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official Lapce README documents the editor, installation, and features including LSP support and configuration.", source_url: "https://github.com/lapce/lapce/blob/master/README.md", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official lapce/lapce release v0.4.6 confirms latest stable version 0.4.6.", source_url: "https://github.com/lapce/lapce/releases/tag/v0.4.6", source_tier: "tier1_official_primary", version_scope: "0.4.6", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official lapce/lapce releases page publishes the versioned release history used for tracked majors."
    source_url: "https://github.com/lapce/lapce/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Lapce README states Lapce is written in pure Rust, with a UI in Floem."
    source_url: "https://github.com/lapce/lapce/blob/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Lapce README lists modal editing support as a first class citizen (Vim-like, and toggleable) among Lapce features."
    source_url: "https://github.com/lapce/lapce/blob/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one."
  - "Plugin marketplace maturity differs from VS Code; verify required extensions exist before standardising."
spec:
  interface: "gui"
  install_methods: ["homebrew", "winget", "binary_release", "source_build"]
  primary_workflows: ["code_editing", "lsp_navigation", "search_and_replace", "terminal_integration"]
  config_files: ["~/.config/lapce/settings.toml", "~/.local/share/lapce/"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: true
---

# Lapce

## Overview
Lapce is an open-source code editor written in Rust with a native graphical interface. It uses the Language Server Protocol for completion, diagnostics, and navigation, aims at fast startup and rendering, and includes features such as multiple cursors, search, and an integrated terminal without Electron overhead.

## When to use
- You want a fast native Rust editor with LSP language features rather than an Electron editor.
- You edit code on Linux or macOS and prefer a single lightweight open-source GUI editor.

## When to avoid
- You depend on a specific VS Code-only extension ecosystem that has no Lapce equivalent.
- Your team needs the most mature debugging or remote-development stack on day one.

## Installation and setup
Install Lapce from Homebrew, winget, or the GitHub release:
```bash
brew install --cask lapce
lapce --version || true
```

## Configuration and usage
Open a project folder and Lapce starts language servers as needed; settings live under your Lapce config directory. Launch it on a repository like this:
```bash
lapce ~/path/to/project
# then open settings from the palette to set theme, font, and LSP options
```

## Limitations and trade-offs
- The extension and plugin ecosystem is much smaller than VS Code's marketplace.
- Release cadence has been irregular; pin a known-good build for team onboarding.
- Some advanced debugging and remote workflows are less mature than incumbent IDEs.

## Security and trust
- Lapce spawns language servers and terminal shells from workspace settings; review cloned project config before opening.
- Only install plugins from trusted sources, since they run inside the editor process.

## Version notes
- Exact latest stable release was not pinned for this record; releases are published on GitHub (Apache-2.0).
- Check release notes for LSP and plugin API changes before upgrading a pinned team build.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Lapce repository and Apache-2.0 licence | github.com | 2026-12-11 |
| `ev-002` | Official Lapce README | github.com | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one. Plugin marketplace maturity differs from VS Code; verify required extensions exist before standardising.
