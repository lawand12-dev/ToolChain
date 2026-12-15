---
schema_version: "2.0.0"
id: "tech:helix"
record_revision: 2
kind: "developer_tool"
name: "Helix"
aliases: ["hx", "helix-editor"]
summary: "Modal terminal code editor in Rust with built-in language servers, tree-sitter syntax highlighting, and multiple selections out of the box."
primary_category: "developer-tools"
subcategory: "ides-editors"
tags: ["open-source", "editor", "terminal", "rust", "lsp"]
maintainer:
  name: "Helix contributors"
  type: "community"
  url: "https://helix-editor.com"
external_ids:
  github_repo: "helix-editor/helix"
links:
  official_site: "https://helix-editor.com"
  documentation: "https://docs.helix-editor.com/"
  repository: "https://github.com/helix-editor/helix"
  changelog: "https://github.com/helix-editor/helix/releases"
license:
  spdx: "MPL-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MPL-2.0-licensed open-source editor."
  status: "verified"
platforms: ["linux", "macos", "windows"]
languages: ["Rust"]
software_status:
  state: "active"
  note: "Actively developed modal editor; binary is `hx`, configuration is TOML with no plugin system by design."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "25.07.1"
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2021-05-12'
    - major: '22'
      status: eol
      released_at: '2022-03-29'
      snapshot_path: "knowledge/versions/tech-helix/22.md"
      migration_url: "https://api.github.com/repos/helix-editor/helix/releases?per_page=100&page=1"
    - major: '23'
      status: eol
      released_at: '2023-03-31'
      snapshot_path: "knowledge/versions/tech-helix/23.md"
      migration_url: "https://api.github.com/repos/helix-editor/helix/releases?per_page=100&page=1"
    - major: '24'
      status: unknown
      released_at: '2024-03-30'
    - major: '25'
      status: current
      released_at: '2025-01-03'
fit:
  use_when:
    - {statement: "You edit code in a terminal over SSH and want built-in LSP, tree-sitter highlighting, and multi-selection editing without plugins.", evidence_ids: ["ev-002"]}
    - {statement: "You prefer a single static binary editor with opinionated defaults over a programmable editor.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a plugin ecosystem or programmable configuration in Lua/JavaScript; Helix intentionally omits plugins.", evidence_ids: ["ev-002"]}
    - {statement: "You require a GUI editor with graphical debuggers and marketplace extensions (prefer VS Code).", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Fast, batteries-included terminal editing with built-in LSP, traded against no plugin system and a smaller configuration surface than Neovim.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:neovim", relation: "alternative_to", conditions: "Both are modal terminal editors; Helix ships LSP and tree-sitter built in, Neovim is programmable via plugins.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:tmux", relation: "works_with", conditions: "Helix commonly runs inside a tmux pane for persistent terminal editing sessions.", status: "verified", evidence_ids: ["ev-002"]}
  - target_id: "tech:rust"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Helix is written in Rust (hx binaries) per the official README."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  permissions_required: ["workspace_filesystem", "lsp_subprocesses"]
  trust_notes: "Language servers are spawned per project; review cloned `.helix/languages.toml` overrides and keep editor binaries updated."
evidence:
  - {id: "ev-001", claim: "The official helix-editor/helix repository publishes Helix under the MPL-2.0 licence, with binaries named `hx`.", source_url: "https://github.com/helix-editor/helix", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Helix documentation covers keybindings, languages.toml, themes, and built-in language server configuration.", source_url: "https://docs.helix-editor.com/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official helix-editor/helix release 25.07.1 publishes version 25.07.1.", source_url: "https://github.com/helix-editor/helix/releases/tag/25.07.1", source_tier: "tier1_official_primary", version_scope: "25.07.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official helix-editor/helix releases page publishes the Helix release history used for tracked majors."
    source_url: "https://github.com/helix-editor/helix/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official helix-editor/helix releases page publishes the tracked Helix release history including older releases."
    source_url: "https://github.com/helix-editor/helix/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Helix README describes Helix as a Kakoune/Neovim-inspired editor written in Rust."
    source_url: "https://github.com/helix-editor/helix/blob/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one."
spec:
  interface: "tui"
  install_methods: ["homebrew", "apt", "scoop", "winget", "source_build", "binary_release"]
  primary_workflows: ["terminal_code_editing", "multi_selection_editing", "lsp_navigation"]
  config_files: ["~/.config/helix/config.toml", "~/.config/helix/languages.toml"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: true
---

# Helix

## Overview

Helix (`hx`) is a modal terminal editor written in Rust. Unlike plugin-driven editors it ships language-server support, tree-sitter grammars, and multiple-selection editing built in, configured through TOML files rather than a scripting API. Its model is intentionally opinionated: fewer extensions, more consistent defaults.

## When to use

- You edit code in a terminal over SSH and want built-in LSP, tree-sitter highlighting, and multi-selection editing without plugins.
- You prefer a single static binary editor with opinionated defaults over a programmable editor.

## When to avoid

- You need a plugin ecosystem or programmable configuration in Lua/JavaScript; Helix intentionally omits plugins.
- You require a GUI editor with graphical debuggers and marketplace extensions (prefer VS Code).

## Installation and setup

Install from your OS package manager or Homebrew:

```bash
brew install helix
hx --version
```

## Configuration and usage

User configuration lives in `~/.config/helix/config.toml`; language servers are declared in `languages.toml`:

```bash
[editor]
line-number = "relative"
cursor-shape.insert = "bar"

[[language]]
name = "go"
formatter = { command = "gofmt" }
```

Run `hx --tutor` for the interactive tutorial keybindings.

## Limitations and trade-offs

- No plugin system by design: niche integrations must come from external tools or upstream patches.
- Keybindings differ from Vim/Neovim habits; muscle memory needs retraining.
- Debugging is external (via DAP-capable tools) rather than a visually integrated debugger.

## Security and trust

- Language server commands in `languages.toml` execute local binaries; do not copy overrides from untrusted repositories blindly.
- Open only trusted workspaces when using project-local `.helix/` folders from clones.

## Version notes

- Exact latest stable release was not pinned for this record; binary releases are published on GitHub (MPL-2.0).
- Configuration is TOML-based and version-sensitive; pin `hx` before rolling editor upgrades across a team.

## Sources and unknowns

| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Helix repository and MPL-2.0 licence | github.com | 2026-12-11 |
| `ev-002` | Official Helix documentation | docs.helix-editor.com | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one.
