---
schema_version: "2.0.0"
id: "tech:zellij"
record_revision: 2
kind: "developer_tool"
name: "Zellij"
aliases: ["zellij multiplexer"]
summary: "Terminal multiplexer written in Rust with floating panes, layouts, and a plugin system for persistent sessions over SSH and locally."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source", "terminal", "rust", "cross-platform", "local-first"]
maintainer:
  name: "Zellij contributors"
  type: "community"
  url: "https://zellij.dev"
external_ids:
  github_repo: "zellij-org/zellij"
links:
  official_site: "https://zellij.dev/"
  documentation: "https://zellij.dev/documentation/"
  repository: "https://github.com/zellij-org/zellij"
  changelog: "https://github.com/zellij-org/zellij/releases"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source terminal multiplexer."
  status: "verified"
platforms: ["linux", "macos", "windows"]
languages: ["Rust"]
software_status:
  state: "active"
  note: "Modern tmux alternative with discoverable keybindings, floating panes, layouts, and WASM plugins; sessions persist across disconnects."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.46.1"
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2021-04-23"
fit:
  use_when:
    - {statement: "You want persistent terminal sessions over SSH with discoverable keybindings instead of tmux mnemonics.", evidence_ids: ["ev-002"]}
    - {statement: "You use named layouts and floating panes for editor, tests, and server panes in one window.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your team has deep tmux scripting and muscle memory you would have to retrain.", evidence_ids: ["ev-002"]}
    - {statement: "You need the smallest possible multiplexer on constrained embedded systems.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Discoverable modern multiplexer UX with layouts and plugins, traded against retraining tmux habits and keybinding differences.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:tmux", relation: "alternative_to", conditions: "Both keep persistent terminal sessions; Zellij emphasises discoverability, layouts, and floating panes over tmux scripts.", status: "verified", evidence_ids: ["ev-002"]}
  - target_id: "tech:screen"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both multiplex terminal sessions persistently; GNU Screen is the classic VT100 window manager while Zellij emphasises discoverability, layouts and floating panes."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-005"]
  - target_id: "tech:cargo"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Zellij can be installed and compiled with Cargo using the documented cargo install command."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  permissions_required: ["terminal_shell", "filesystem_read", "filesystem_write", "session_server"]
  trust_notes: "Zellij layouts and WASM plugins run commands with user privileges; review cloned layout files before attaching."
evidence:
  - {id: "ev-001", claim: "The official zellij-org/zellij repository publishes Zellij under the MIT licence.", source_url: "https://github.com/zellij-org/zellij", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Zellij documentation covers layouts, keybindings, plugins, and session management.", source_url: "https://zellij.dev/documentation/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official zellij-org/zellij release v0.46.1 confirms latest stable version 0.46.1.", source_url: "https://github.com/zellij-org/zellij/releases/tag/v0.46.1", source_tier: "tier1_official_primary", version_scope: "0.46.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official zellij-org/zellij releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/zellij-org/zellij/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official GNU Screen project page describes Screen as a full-screen window manager that multiplexes a physical terminal between several processes, typically interactive shells."
    source_url: "https://savannah.gnu.org/projects/screen/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Zellij installation guide describes installing Zellij with Cargo via cargo install --locked zellij, or with cargo binstall."
    source_url: "https://zellij.dev/documentation/installation.html"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one."
spec:
  interface: "tui"
  install_methods: ["homebrew", "apt", "dnf", "winget", "cargo", "binary_release"]
  primary_workflows: ["session_persistence", "pane_and_tab_layouts", "ssh_remote_sessions"]
  config_files: ["~/.config/zellij/config.kdl", "~/.config/zellij/layouts/"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# Zellij

## Overview
Zellij is a terminal multiplexer written in Rust that keeps sessions alive across SSH disconnects like tmux, but with a friendlier discoverable interface, floating panes, shareable layouts written in KDL, and a WASM plugin system. It aims to be the multiplexer you can explain to a new hire in minutes.

## When to use
- You want persistent terminal sessions over SSH with discoverable keybindings instead of tmux mnemonics.
- You use named layouts and floating panes for editor, tests, and server panes in one window.

## When to avoid
- Your team has deep tmux scripting and muscle memory you would have to retrain.
- You need the smallest possible multiplexer on constrained embedded systems.

## Installation and setup
Install Zellij from Homebrew or cargo:
```bash
brew install zellij
zellij --version
```

## Configuration and usage
Configuration and layouts are KDL under `~/.config/zellij/`; a minimal config selects a theme:
```kdl
theme "tokyo-night"
default_shell "zsh"
copy_command "pbcopy"
```

## Limitations and trade-offs
- Keybindings and scripting differ from tmux, so existing tmux automation does not port directly.
- Plugin ecosystem is smaller and younger than tmux's script ecosystem.
- Very old terminals may not render floating panes and UI affordances as intended.

## Security and trust
- Layout files can specify commands to run on attach; review layouts from cloned repositories first.
- Treat the Zellij server socket like a tmux socket: any local user who can reach it controls your panes.

## Version notes
- Exact latest stable release was not pinned for this record; releases are published on GitHub (MIT).
- KDL config keys evolve between majors; regenerate defaults after major upgrades.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Zellij repository and MIT licence | github.com | 2026-12-11 |
| `ev-002` | Official Zellij documentation | zellij.dev | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one.
