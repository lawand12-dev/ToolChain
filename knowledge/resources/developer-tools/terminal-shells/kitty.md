---
schema_version: "2.0.0"
id: "tech:kitty"
record_revision: 2
kind: "developer_tool"
name: "Kitty"
aliases: ["kitty terminal"]
summary: "GPU-accelerated terminal emulator written in Python and C with kitten extensions, graphics protocol support, and highly programmable layouts."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source", "terminal", "cross-platform", "local-first", "gpl"]
maintainer:
  name: "Kovid Goyal"
  type: "individual"
  url: "https://github.com/kovidgoyal"
external_ids:
  github_repo: "kovidgoyal/kitty"
links:
  official_site: "https://sw.kovidgoyal.net/kitty/"
  documentation: "https://sw.kovidgoyal.net/kitty/faq.html"
  repository: "https://github.com/kovidgoyal/kitty"
  changelog: "https://github.com/kovidgoyal/kitty/releases"
license:
  spdx: "GPL-3.0-only"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "GPL-3.0-licensed open-source terminal emulator."
  status: "verified"
platforms: ["linux", "macos"]
languages: ["Python", "C", "Go"]
software_status:
  state: "active"
  note: "Fast GPU terminal with the kitty graphics protocol and kittens (diff, ssh, themes); Linux and macOS are the primary platforms."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.51.1"
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2017-02-02"
fit:
  use_when:
    - {statement: "You want a fast GPU terminal with ligatures, graphics protocol images, and scriptable window layouts.", evidence_ids: ["ev-002"]}
    - {statement: "You use kittens such as diff, ssh integration, or theme switching inside your terminal workflow.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a native Windows terminal emulator or the simplest possible terminal with no configuration.", evidence_ids: ["ev-002"]}
    - {statement: "Your GPU or driver stack renders OpenGL poorly, where a plain terminal is more predictable.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "High-performance programmable GPU terminal and graphics protocol, traded against GPL licensing and no native Windows build.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:ghostty", relation: "alternative_to", conditions: "Both are modern GPU terminal emulators; Kitty emphasises kittens and the graphics protocol, Ghostty emphasises native integration.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:wezterm", relation: "alternative_to", conditions: "Both are GPU terminals; Kitty uses kitty.conf and kittens, WezTerm uses Lua configuration and multiplexing domains.", status: "verified", evidence_ids: ["ev-002"]}
  - target_id: "tech:tmux"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Kitty FAQ says kitty contains features that do all of what tmux does except remote persistence; tmux can still be used inside kitty where persistence is needed."
    status: "conditional"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  permissions_required: ["terminal_shell", "filesystem_read", "filesystem_write"]
  trust_notes: "kitty.conf options and user kittens run with user privileges; only load configs and kittens from trusted dotfiles."
evidence:
  - {id: "ev-001", claim: "The official kovidgoyal/kitty repository publishes Kitty under the GPL-3.0 licence.", source_url: "https://github.com/kovidgoyal/kitty", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Kitty documentation covers configuration, kittens, graphics support, and key handling for the terminal.", source_url: "https://sw.kovidgoyal.net/kitty/faq.html", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official kovidgoyal/kitty release v0.51.1 confirms latest stable version 0.51.1.", source_url: "https://github.com/kovidgoyal/kitty/releases/tag/v0.51.1", source_tier: "tier1_official_primary", version_scope: "0.51.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official kovidgoyal/kitty releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/kovidgoyal/kitty/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Kitty FAQ states kitty contains features that do all of what tmux does with the exception of remote persistence and discusses using tmux if still wanted."
    source_url: "https://sw.kovidgoyal.net/kitty/faq/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one."
spec:
  interface: "gui"
  install_methods: ["homebrew", "apt", "dnf", "binary_release", "nix"]
  primary_workflows: ["terminal_emulation", "layout_and_tab_management", "graphics_and_images"]
  config_files: ["~/.config/kitty/kitty.conf"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# Kitty

## Overview
Kitty is a GPU-accelerated terminal emulator for Linux and macOS whose core is written in a mix of Python, C, and Go kittens. Beyond fonts and ligatures it adds a graphics protocol for images inside the terminal, remote-file and diff kittens, and a thoroughly scriptable configuration and layout system.

## When to use
- You want a fast GPU terminal with ligatures, graphics protocol images, and scriptable window layouts.
- You use kittens such as diff, ssh integration, or theme switching inside your terminal workflow.

## When to avoid
- You need a native Windows terminal emulator or the simplest possible terminal with no configuration.
- Your GPU or driver stack renders OpenGL poorly, where a plain terminal is more predictable.

## Installation and setup
Install Kitty from Homebrew or your distro, then check the version:
```bash
brew install --cask kitty
kitty --version
```

## Configuration and usage
Configuration lives at `~/.config/kitty/kitty.conf` with simple `key value` lines:
```bash
# ~/.config/kitty/kitty.conf
font_family JetBrains Mono
font_size 13.0
enable_audio_bell no
map ctrl+shift+t new_tab
```

## Limitations and trade-offs
- No native Windows build; use WezTerm or Windows Terminal there.
- The configuration surface is large, so dotfiles can grow complex over time.
- GPU rendering quirks are driver-specific and occasionally need `linux_display_server` tuning.

## Security and trust
- Your kitty.conf and any custom kittens execute with user privileges; review cloned dotfiles like shell rc files.
- Kitty's remote-file kitten talks to a helper on the target host; keep that helper's trust boundary in mind over SSH.

## Version notes
- Exact latest stable release was not pinned for this record; releases are published on GitHub (GPL-3.0-only).
- Kittens added in minors can change layouts; snapshot your config before upgrading.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Kitty repository and GPL-3.0 licence | github.com | 2026-12-11 |
| `ev-002` | Official Kitty FAQ and documentation | sw.kovidgoyal.net | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one.
