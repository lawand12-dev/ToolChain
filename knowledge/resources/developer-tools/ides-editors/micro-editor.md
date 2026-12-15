---
schema_version: "2.0.0"
id: "tech:micro-editor"
record_revision: 2
kind: "developer_tool"
name: "Micro"
aliases: ["micro editor", "micro text editor"]
summary: "Small, dependency-light terminal text editor written in Go with mouse support, Lua plugins, and sane defaults that need almost no configuration."
primary_category: "developer-tools"
subcategory: "ides-editors"
tags: ["open-source", "editor", "go", "terminal", "cli-first", "local-first"]
maintainer:
  name: "Micro contributors (Zachary Yedidia origin)"
  type: "community"
  url: "https://micro-editor.github.io"
external_ids:
  github_repo: "zyedidia/micro"
links:
  official_site: "https://micro-editor.github.io/"
  documentation: "https://github.com/zyedidia/micro/blob/master/README.md"
  repository: "https://github.com/zyedidia/micro"
  changelog: "https://github.com/zyedidia/micro/releases"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source terminal editor."
  status: "verified"
platforms: ["linux", "macos", "windows"]
languages: ["Go"]
software_status:
  state: "active"
  note: "Single-binary terminal editor with mouse support and a Lua plugin system; a friendlier on-ramp than modal editors for quick edits."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.0.15"
  tracked_majors:
    - major: '1'
      status: eol
      released_at: '2016-08-29'
    - major: '2'
      status: current
      released_at: '2020-02-11'
fit:
  use_when:
    - {statement: "You need fast terminal edits over SSH with mouse support and sane defaults and no config file.", evidence_ids: ["ev-002"]}
    - {statement: "You want a tiny Go editor binary you can copy to a server for ad-hoc fixes.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need modal Vim muscle memory or deep LSP IDE behaviour from your terminal editor.", evidence_ids: ["ev-002"]}
    - {statement: "Your workflow requires a full IDE with integrated debugging and project tooling.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Immediate usability and a tiny single binary, traded against less modal-editor depth and a smaller plugin ecosystem.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:neovim", relation: "alternative_to", conditions: "Both are terminal editors; Micro emphasises sane defaults and mouse use, Neovim emphasises modal editing and Lua extensibility.", status: "verified", evidence_ids: ["ev-002"]}
  - target_id: "tech:lua"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Micro plugins are written in Lua per the official README feature list."
    status: "verified"
    evidence_ids: ["ev-006"]
  - target_id: "tech:go"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Micro is built for Go platforms; the README states it should work on all platforms Go runs on."
    status: "conditional"
    evidence_ids: ["ev-007"]
security:
  execution_model: "local_code"
  permissions_required: ["workspace_filesystem", "terminal_shell"]
  trust_notes: "Micro plugins written in Lua run with user privileges; only enable plugins from trusted sources in shared dotfiles."
evidence:
  - {id: "ev-001", claim: "The official zyedidia/micro repository publishes Micro under the MIT licence.", source_url: "https://github.com/zyedidia/micro", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official Micro README documents installation, keybindings, options, and the Lua plugin system.", source_url: "https://github.com/zyedidia/micro/blob/master/README.md", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official micro-editor/micro release v2.0.15 confirms latest stable version 2.0.15 (canonical repo; zyedidia/micro redirects here).", source_url: "https://github.com/micro-editor/micro/releases/tag/v2.0.15", source_tier: "tier1_official_primary", version_scope: "2.0.15", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official micro-editor/micro releases page publishes the 2.x release history used for tracked majors."
    source_url: "https://github.com/micro-editor/micro/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official micro-editor/micro releases page lists 2.x releases with publication dates used for tracked majors."
    source_url: "https://github.com/micro-editor/micro/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Micro README feature list says its plugin system plugins are written in Lua."
    source_url: "https://github.com/micro-editor/micro/blob/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: "current"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Micro README says Micro should work on all the platforms Go runs on."
    source_url: "https://github.com/micro-editor/micro/blob/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: "current"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one."
spec:
  interface: "tui"
  install_methods: ["homebrew", "apt", "dnf", "winget", "binary_release", "go_install"]
  primary_workflows: ["terminal_editing", "quick_file_fixes", "plugin_extending"]
  config_files: ["~/.config/micro/settings.json", "~/.config/micro/bindings.json"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# Micro

## Overview
Micro is a terminal text editor written in Go that ships as a single binary with mouse support, syntax highlighting, and common shortcuts that work out of the box. It supports a Lua plugin API and a simple JSON settings file, positioning it between a GUI editor's friendliness and a terminal editor's portability.

## When to use
- You need fast terminal edits over SSH with mouse support and sane defaults and no config file.
- You want a tiny Go editor binary you can copy to a server for ad-hoc fixes.

## When to avoid
- You need modal Vim muscle memory or deep LSP IDE behaviour from your terminal editor.
- Your workflow requires a full IDE with integrated debugging and project tooling.

## Installation and setup
Install Micro from Homebrew or your package manager:
```bash
brew install micro
micro -version
```

## Configuration and usage
Settings are JSON at `~/.config/micro/settings.json`; most users need almost nothing. A minimal example:
```json
{
  "tabsize": 4,
  "savebackup": false
}
```

## Limitations and trade-offs
- Not a modal editor: Vim-trained users may miss motions and macros.
- LSP support comes via plugins and is less integrated than a full IDE.
- Large files and complex projects still belong in a GUI IDE or Neovim setup.

## Security and trust
- Lua plugins execute with your privileges; audit plugins before enabling them on shared machines.
- Micro itself only edits files you open; risk is mainly from plugins and shell actions inside buffers.

## Version notes
- Exact latest stable release was not pinned for this record; releases are published on GitHub (MIT).
- Plugin-manager and settings formats are simple, but pin a binary version for reproducible servers.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Micro repository and MIT licence | github.com | 2026-12-11 |
| `ev-002` | Official Micro README and docs | github.com | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one.
