---
schema_version: "2.0.0"
id: "tech:wezterm"
record_revision: 2
kind: "developer_tool"
name: "WezTerm"
aliases: ["wezterm terminal"]
summary: "GPU-accelerated cross-platform terminal emulator written in Rust with a Lua configuration API, multiplexing, and SSH/domain support."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source", "terminal", "rust", "cross-platform", "local-first"]
maintainer:
  name: "WezTerm contributors (Wez Furlong)"
  type: "community"
  url: "https://wezterm.org"
external_ids:
  github_repo: "wez/wezterm"
links:
  official_site: "https://wezterm.org"
  documentation: "https://wezterm.org/config/files.html"
  repository: "https://github.com/wez/wezterm"
  changelog: "https://github.com/wez/wezterm/releases"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source terminal emulator."
  status: "verified"
platforms: ["linux", "macos", "windows"]
languages: ["Rust"]
software_status:
  state: "active"
  note: "Actively maintained GPU terminal with Lua configuration; also usable as a multiplexer over SSH domains."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "20240203-110809-5046fc22"
  tracked_majors: [{"major": "20240203", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You want a fast GPU terminal with ligatures, tabs/panes, and image protocols on Linux, macOS, and Windows.", evidence_ids: ["ev-002"]}
    - {statement: "You configure your terminal in Lua and want multiplexing or SSH domains without a separate tmux server.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need the simplest possible terminal and do not want a programmable Lua configuration surface.", evidence_ids: ["ev-002"]}
    - {statement: "Your environment lacks GPU/OpenGL support, where a plain terminal may be more predictable.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Rich programmable GPU terminal and built-in multiplexing, traded against Lua configuration complexity.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:ghostty", relation: "alternative_to", conditions: "Both are modern GPU terminal emulators; WezTerm emphasises Lua configurability and multiplexing domains.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:tmux", relation: "works_with", conditions: "WezTerm panes/tabs can host tmux sessions, or its own multiplexer can replace tmux for local sessions.", status: "verified", evidence_ids: ["ev-002"]}
  - target_id: "tech:alacritty"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "WezTerm is a GPU-accelerated terminal emulator with multiplexing, while Alacritty is a GPU-accelerated terminal emulator focused on rendering speed."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  permissions_required: ["terminal_shell", "filesystem_read", "filesystem_write"]
  trust_notes: "The Lua config executes with user privileges at startup; only load configs from trusted dotfiles repositories."
evidence:
  - {id: "ev-001", claim: "The official wez/wezterm repository publishes WezTerm under the MIT licence.", source_url: "https://github.com/wez/wezterm", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official WezTerm documentation describes the Lua configuration file, key bindings, panes, and multiplexing domains.", source_url: "https://wezterm.org/config/files.html", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 20240203-110809-5046fc22 confirmed via Official WezTerm GitHub releases (repo moved from wez/wezterm): top release 20240203-110809-5046fc22. See caveats (date+hash version). (accessed 2026-12-12).", "source_url": "https://github.com/wezterm/wezterm/releases", "source_tier": "tier1_official_primary", "version_scope": "20240203-110809-5046fc22", "observed_at": "2026-12-12"}
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one."
spec:
  interface: "gui"
  install_methods: ["homebrew", "apt", "dnf", "winget", "binary_release"]
  primary_workflows: ["terminal_emulation", "pane_and_tab_management", "ssh_multiplexing"]
  config_files: ["~/.wezterm.lua", "~/.config/wezterm/wezterm.lua"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# WezTerm

## Overview

WezTerm is a GPU-accelerated terminal emulator written in Rust for Linux, macOS, and Windows. It supports fonts with ligatures, hyperlinks, image protocols, tabs and split panes, and a Lua configuration API. It also includes multiplexing: local panes can persist and SSH domains can attach remote sessions in the same window model.

## When to use

- You want a fast GPU terminal with ligatures, tabs/panes, and image protocols on Linux, macOS, and Windows.
- You configure your terminal in Lua and want multiplexing or SSH domains without a separate tmux server.

## When to avoid

- You need the simplest possible terminal and do not want a programmable Lua configuration surface.
- Your environment lacks GPU/OpenGL support, where a plain terminal may be more predictable.

## Installation and setup

Install from Homebrew, your distro, or the official binary release:

```bash
brew install --cask wezterm
wezterm --version
```

## Configuration and usage

Configuration is a Lua module at `~/.wezterm.lua`:

```bash
local wezterm = require 'wezterm'
return {
  font = wezterm.font 'JetBrains Mono',
  enable_tab_bar = true,
  color_scheme = 'Catppuccin Mocha',
}
```

Reload happens live on config changes in most setups; use `wezterm ls-fonts` to verify font names.

## Limitations and trade-offs

- Lua configuration is powerful but adds a programming surface to dotfiles maintenance.
- GPU rendering paths differ per OS/driver; visual artefacts can be driver-specific.
- Multiplexing semantics differ from tmux, so mixed-window workflows need deliberate choice of one layer.

## Security and trust

- Your `.wezterm.lua` runs arbitrary Lua at startup; review cloned dotfiles like shell rc files.
- SSH domain definitions store hostnames/usernames in config; keep secrets out of the file and use ssh-agent.

## Version notes

- Exact latest stable release was not pinned for this record; releases are published on GitHub (MIT).
- Weekly rolling releases mean distro packages can lag upstream features.

## Sources and unknowns

| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | WezTerm repository and MIT licence | github.com | 2026-12-11 |
| `ev-002` | Official WezTerm documentation | wezterm.org | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one.
