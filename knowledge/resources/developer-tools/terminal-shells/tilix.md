---
schema_version: "2.0.0"
id: "tech:tilix"
record_revision: 2
kind: "developer_tool"
name: "Tilix"
aliases: ["Tilix terminal"]
summary: "Tiling terminal emulator for Linux using GTK 3 and VTE, splitting terminals hierarchically with drag-and-drop rearrangement and session profiles."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["terminal", "desktop", "local-first", "open-source"]
maintainer:
  name: "Tilix contributors"
  type: "community"
  url: "https://gnunn1.github.io/tilix-web/"
external_ids:
  github_repo: "gnunn1/tilix"
links:
  official_site: "https://gnunn1.github.io/tilix-web/"
  documentation: "https://gnunn1.github.io/tilix-web/manual/"
  repository: "https://github.com/gnunn1/tilix"
license:
  spdx: "MPL-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Mozilla Public License 2.0 open-source software."
  status: "verified"
platforms: ["linux"]
languages: ["D"]
software_status:
  state: "maintenance"
  note: "Project is seeking maintainers and receives only minimal maintenance; no new features are planned by the current team."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.9.6"
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2015-12-31"
    - major: '1'
      status: current
      released_at: "2016-05-21"
fit:
  use_when:
    - {statement: "You work on Linux and want a tiling terminal where splits can be rearranged hierarchically by drag and drop.", evidence_ids: ["ev-002"]}
    - {statement: "You rely on named sessions and profiles to restore multi-pane layouts across projects on a GNOME-style desktop.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need an actively feature-developed terminal; Tilix is in minimal maintenance while Alacritty, Kitty, and WezTerm evolve faster.", evidence_ids: ["ev-002"]}
    - {statement: "You work primarily on macOS or Windows; Tilix is a Linux GTK terminal.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Flexible GTK tiling splits with sessions and profiles, traded against minimal maintenance and a Linux-only platform.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:alacritty", relation: "alternative_to", conditions: "Both are GPU/VTE-class terminal emulators; Alacritty is a minimal actively developed emulator, Tilix is a GTK tiling terminal in maintenance mode.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:wezterm", relation: "alternative_to", conditions: "Both support panes and splits; WezTerm adds multiplexing and Lua config cross-platform, Tilix focuses on GTK tiling on Linux.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:kitty", relation: "alternative_to", conditions: "Both are GPU-accelerated Linux terminals; Kitty is actively developed cross-platform while Tilix focuses on GTK tiling splits in maintenance mode.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process"]
  trust_notes: "Tilix runs your shell locally with profiles stored in user config; the maintenance-mode status means security fixes depend on a small maintainer pool, so track distro updates."
evidence:
  - {id: "ev-001", claim: "The official gnunn1/tilix repository publishes Tilix under the Mozilla Public License 2.0 as a GTK 3 tiling terminal emulator.", source_url: "https://github.com/gnunn1/tilix", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Tilix site and repository describe hierarchical tiling splits, drag-and-drop rearrangement, sessions, and the minimal-maintenance status.", source_url: "https://gnunn1.github.io/tilix-web/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"Official gnunn1/tilix release 1.9.6 confirms latest stable version 1.9.6.","source_url":"https://github.com/gnunn1/tilix/releases/tag/1.9.6","source_tier":"tier1_official_primary","version_scope":"1.9.6","observed_at":"2026-12-15"}
  - id: ev-004
    claim: 'Official gnunn1/tilix releases page publishes the 1.x release history used for tracked majors.'
    source_url: https://github.com/gnunn1/tilix/releases
    source_tier: tier1_official_primary
    version_scope: 1.x
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check the Tilix site before citing one."
  - "Maintenance is minimal and maintainers are sought; verify distro package freshness before standardising on Tilix."
spec:
  interface: "gui"
  install_methods: ["apt"]
  primary_workflows: ["interactive_shell", "tiling_pane_layouts", "terminal_session_profiles", "multi_pane_development"]
  config_files: ["~/.config/tilix/"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# Tilix

## Overview
Tilix is a tiling terminal emulator for Linux built on GTK 3 and the VTE widget. Terminals split horizontally and vertically into a hierarchical layout that can be rearranged by drag and drop, with named sessions and profiles for restoring multi-pane workspaces. It is written in D and covered by the Mozilla Public License 2.0. The upstream repository states that maintainers are wanted and only minimal maintenance is currently done, with no new features planned.

## When to use
- You work on Linux and want a tiling terminal where splits can be rearranged hierarchically by drag and drop.
- You rely on named sessions and profiles to restore multi-pane layouts across projects on a GNOME-style desktop.

## When to avoid
- You need an actively feature-developed terminal; Tilix is in minimal maintenance while Alacritty, Kitty, and WezTerm evolve faster.
- You work primarily on macOS or Windows; Tilix is a Linux GTK terminal.

## Installation and setup
Install Tilix with the package manager for your platform:
```bash
sudo apt install tilix
tilix --version
```

## Configuration and usage
Layouts are built interactively with split shortcuts and saved as sessions/profiles in user config; no config file editing is required for basic use:
```bash
tilix -s dev   # example: restore a named session layout if you saved one
gsettings list-recursively com.gexperts.Tilix 2>/dev/null | head  # inspect GTK settings
```

## Limitations and trade-offs
- Minimal maintenance: bug fixes and dependency updates arrive slowly, and new features are not planned upstream.
- Linux-only GTK application; macOS and Windows users need another emulator or multiplexer setup.
- Tiling is GUI-driven rather than scriptable config like WezTerm Lua or tmux, which limits reproducible layouts in dotfiles.

## Security and trust
- Tilix executes your shell locally; profiles and session data are per-user config, not network services.
- Because maintenance is thin, prefer your distro package and watch for GTK/VTE security updates rather than old local builds.

## Version notes
- Exact latest stable release was not pinned for this record; check gnunn1.github.io/tilix-web or distro packages for the current release.
- Tilix is MPL-2.0 licensed; upstream warns that only very minimal maintenance is done at present.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Tilix repository and MPL-2.0 licence | github.com | 2026-12-11 |
| `ev-002` | Official Tilix site and maintenance status | gnunn1.github.io | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check the Tilix site before citing one. Maintenance is minimal and maintainers are sought; verify distro package freshness before standardising on Tilix.
