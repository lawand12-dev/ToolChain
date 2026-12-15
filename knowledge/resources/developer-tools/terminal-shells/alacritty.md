---
schema_version: "2.0.0"
id: "tech:alacritty"
record_revision: 2
kind: "developer_tool"
name: "Alacritty"
aliases: ["alacritty terminal"]
summary: "Fast, cross-platform GPU terminal emulator in Rust focused on rendering speed and a simple TOML configuration, with no tabs or splits."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source", "terminal", "rust", "cross-platform", "local-first"]
maintainer:
  name: "Alacritty contributors"
  type: "community"
  url: "https://alacritty.org"
external_ids:
  github_repo: "alacritty/alacritty"
links:
  official_site: "https://alacritty.org"
  documentation: "https://alacritty.org/config-alacritty.html"
  repository: "https://github.com/alacritty/alacritty"
  changelog: "https://github.com/alacritty/alacritty/releases"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0-licensed open-source terminal emulator."
  status: "verified"
platforms: ["linux", "macos", "windows"]
languages: ["Rust"]
software_status:
  state: "active"
  note: "Minimal GPU terminal: rendering only, with multiplexing and tabs deliberately left to tools such as tmux."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.17.0"
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2018-10-03"
fit:
  use_when:
    - {statement: "You want the fastest simple GPU terminal on Linux/macOS/Windows and manage sessions with tmux instead of terminal tabs.", evidence_ids: ["ev-002"]}
    - {statement: "You prefer a small TOML configuration with window, font, cursor, and colour settings only.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need built-in tabs, split panes, hyperlinks UI, or a GUI settings editor inside the terminal itself.", evidence_ids: ["ev-002"]}
    - {statement: "You rely on terminal image protocols or shell-integration features beyond basic emulator support.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Minimal, very fast rendering core, traded against no tabs/splits/multiplexing in the emulator itself.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:ghostty", relation: "alternative_to", conditions: "Both are GPU terminal emulators; Alacritty is deliberately minimal, Ghostty bundles more integrated features.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:tmux", relation: "works_with", conditions: "Alacritty is commonly paired with tmux, which supplies the tabs, panes, and session persistence Alacritty omits.", status: "verified", evidence_ids: ["ev-002"]}
  - target_id: "tech:rust"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Alacritty is built and installed with the Rust compiler and Cargo per the official INSTALL guide."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  permissions_required: ["terminal_shell", "filesystem_read"]
  trust_notes: "The TOML config is declarative (no code execution), but imported colour schemes from untrusted sources should still be reviewed."
evidence:
  - {id: "ev-001", claim: "The official alacritty/alacritty repository publishes Alacritty under the Apache-2.0 licence.", source_url: "https://github.com/alacritty/alacritty", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Alacritty pages document the TOML configuration file, fonts, window, cursor, and keybinding options.", source_url: "https://alacritty.org/config-alacritty.html", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official alacritty/alacritty release v0.17.0 confirms latest stable version 0.17.0.", source_url: "https://github.com/alacritty/alacritty/releases/tag/v0.17.0", source_tier: "tier1_official_primary", version_scope: "0.17.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official alacritty/alacritty releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/alacritty/alacritty/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Alacritty INSTALL guide installs Alacritty through Cargo (cargo install alacritty) after installing the Rust compiler with rustup."
    source_url: "https://raw.githubusercontent.com/alacritty/alacritty/master/INSTALL.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one."
spec:
  interface: "gui"
  install_methods: ["homebrew", "apt", "dnf", "winget", "binary_release", "cargo"]
  primary_workflows: ["terminal_emulation", "gpu_rendering"]
  config_files: ["~/.config/alacritty/alacritty.toml"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# Alacritty

## Overview

Alacritty is a cross-platform terminal emulator written in Rust that does one job: fast GPU rendering of terminal text. It deliberately excludes tabs, split panes, and multiplexing, leaving session management to tmux or the shell. Configuration is a single TOML file covering window, font, colours, cursor, and keybindings.

## When to use

- You want the fastest simple GPU terminal on Linux/macOS/Windows and manage sessions with tmux instead of terminal tabs.
- You prefer a small TOML configuration with window, font, cursor, and colour settings only.

## When to avoid

- You need built-in tabs, split panes, hyperlinks UI, or a GUI settings editor inside the terminal itself.
- You rely on terminal image protocols or shell-integration features beyond basic emulator support.

## Installation and setup

Install from Homebrew or your package manager:

```bash
brew install --cask alacritty
alacritty --version
```

## Configuration and usage

Edit `~/.config/alacritty/alacritty.toml`:

```bash
[window]
opacity = 0.95
padding = { x = 8, y = 8 }

[font]
size = 13.0

[font.normal]
family = "JetBrains Mono"
```

Pair Alacritty with tmux for tabs/sessions: Alacritty renders, tmux persists.

## Limitations and trade-offs

- No tabs, splits, or scrollback search UI beyond what tmux/shell integration provides.
- Configuration file location changed historically to TOML; old YAML configs need conversion.
- Features such as shell integration and image protocols arrive via the shell/tmux ecosystem, not the emulator.

## Security and trust

- Alacritty's TOML config does not execute code, but shell startup files it launches still do; audit those separately.
- Importing third-party colour themes is low risk, yet font and programme settings should come from trusted sources.

## Version notes

- Exact latest stable release was not pinned for this record; releases are published on GitHub (Apache-2.0).
- The config format moved from YAML to TOML in recent majors; keep team dotfiles on one format.

## Sources and unknowns

| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Alacritty repository and Apache-2.0 licence | github.com | 2026-12-11 |
| `ev-002` | Official Alacritty configuration reference | alacritty.org | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one.
