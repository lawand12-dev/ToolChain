---
schema_version: "2.0.0"
id: "tech:foot"
record_revision: 2
kind: "developer_tool"
name: "Foot"
aliases: ["foot terminal", "dnkl foot"]
summary: "Fast, lightweight Wayland-native terminal emulator written in C with server/client modes, SIXEL image support, and a simple INI configuration file."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source", "terminal", "local-first", "extensible", "performance"]
maintainer:
  name: "Daniel Eklund"
  type: "individual"
  url: "https://codeberg.org/dnkl"
links:
  official_site: null
  documentation: "https://codeberg.org/dnkl/foot/src/branch/master/README.md"
  repository: "https://codeberg.org/dnkl/foot"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source software."
  status: "verified"
platforms: ["linux"]
languages: ["C"]
software_status:
  state: "active"
  note: "Maintained Wayland terminal (by Daniel Eklund) known for speed, low memory use, and its daemon/server mode."
verification:
  status: "verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: 1.28.0
  tracked_majors: [{"major": "1", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You run a Wayland desktop (Sway/wlroots) and want a fast native terminal without X11 compatibility layers.", evidence_ids: ["ev-002"]}
    - {statement: "You open many terminal windows and want foot's server mode to keep a shared daemon.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You are on X11, macOS, or Windows; foot is Wayland/Linux only — pick Alacritty, Kitty, or WezTerm for those.", evidence_ids: ["ev-002"]}
    - {statement: "You need built-in tabs/multiplexing in the emulator itself; foot focuses on the terminal and pairs with tmux.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Excellent Wayland-native speed and simplicity, traded against a Linux/Wayland-only platform scope.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:alacritty", relation: "alternative_to", conditions: "Both are fast minimal terminal emulators; foot is Wayland-native Linux-only, Alacritty is cross-platform on GPU/OpenGL.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:ghostty", relation: "alternative_to", conditions: "Both are modern fast terminals; foot is a lean Wayland C emulator, Ghostty is a cross-platform native-UI terminal.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:kitty", relation: "alternative_to", conditions: "Both are fast terminal emulators; foot is a lean Wayland-native C terminal while Kitty is cross-platform.", status: "verified", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process"]
  trust_notes: "foot renders terminal escapes from any program you run; the classic terminal-trust rule applies — do not cat untrusted files into it blindly, and keep the build current like any display software."
evidence:
  - {id: "ev-001", claim: "The official dnkl/foot repository publishes Foot under the MIT licence as a fast Wayland terminal emulator.", source_url: "https://codeberg.org/dnkl/foot", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The dnkl/foot repository documents Foot's Wayland terminal features, configuration, and server mode.", source_url: "https://codeberg.org/dnkl/foot", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official dnkl/foot release 1.28.0 exists on Codeberg for the recorded Foot latest stable version."
    source_url: "https://codeberg.org/dnkl/foot/releases/tag/1.28.0"
    source_tier: "tier1_official_primary"
    version_scope: "1.28.0"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check the foot repository releases before citing one."
  - "Wayland-only scope: verify your compositor session type before standardising on foot."
spec:
  interface: "gui"
  install_methods: ["apt", "source_build"]
  primary_workflows: ["wayland_terminal_use", "server_mode_terminal_windows", "minimal_shell_sessions"]
  config_files: ["~/.config/foot/foot.ini"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# Foot

## Overview
Foot is a Wayland-native terminal emulator written in C, optimised for speed and low memory footprint. It is configured through a single `foot.ini`, supports modern features such as SIXEL images, colours, and font fallback, and can run as a server (`foot --server`) holding multiple client windows to reduce startup cost. As the natural terminal for wlroots/Sway desktops, it deliberately leaves multiplexing to tmux/Zellij.

## When to use
- You run a Wayland desktop (Sway/wlroots) and want a fast native terminal without X11 compatibility layers.
- You open many terminal windows and want foot's server mode to keep a shared daemon.

## When to avoid
- You are on X11, macOS, or Windows; foot is Wayland/Linux only — pick Alacritty, Kitty, or WezTerm for those.
- You need built-in tabs/multiplexing in the emulator itself; foot focuses on the terminal and pairs with tmux.

## Installation and setup
Install Foot with the package manager for your platform:
```bash
sudo apt install foot
foot --version
```

## Configuration and usage
Configuration is one INI file; generate defaults and edit fonts, colours, and scrollback there:
```bash
mkdir -p ~/.config/foot && foot --check-config 2>/dev/null || true
# edit ~/.config/foot/foot.ini: font=monospace:size=11, shell=$SHELL
```

## Limitations and trade-offs
- Wayland/Linux only by design: no X11, macOS, or Windows builds.
- No built-in tabs or splits; session persistence is tmux/Zellij territory.
- Features like graphics protocols depend on compositor and font stack cooperation.

## Security and trust
- Any local program output flows through foot's escape parser; avoid printing untrusted binary/text dumps into graphical terminals.
- Keep foot and its font stack updated; terminal emulators parse hostile input by design.

## Version notes
- Exact latest stable release was not pinned for this record; check dnkl/foot releases for the current release.
- Foot is MIT-licensed; check linked fontconfig/freetype stack licences for redistribution.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Foot repository and licence | codeberg.org | 2026-12-11 |
| `ev-002` | Foot project documentation | codeberg.org | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check the foot repository releases before citing one. Wayland-only scope: verify your compositor session type before standardising on foot.
