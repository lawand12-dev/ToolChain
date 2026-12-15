---
schema_version: "2.0.0"
id: "tech:byobu"
record_revision: 2
kind: "developer_tool"
name: "Byobu"
aliases: ["Byobu terminal multiplexer", "byobu"]
summary: "Text-based window manager and terminal multiplexer enhancement layer that profiles GNU Screen or tmux with status bars, keybindings, and configuration utilities."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["terminal", "local-first", "open-source", "cli-first", "gpl", "cross-platform"]
maintainer:
  name: "Byobu contributors"
  type: "community"
  url: "https://byobu.org/"
external_ids:
  github_repo: "dustinkirkland/byobu"
links:
  official_site: "https://byobu.org/"
  documentation: "https://github.com/dustinkirkland/byobu/blob/HEAD/README.md"
  repository: "https://github.com/dustinkirkland/byobu"
license:
  spdx: "GPL-3.0-only"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "GPL-3.0-only-licensed open-source software."
  status: "verified"
platforms: ["linux", "macos", "windows"]
languages: ["Shell", "Python"]
software_status:
  state: "active"
  note: "Long-running enhancement layer over tmux and GNU Screen, originally designed for Ubuntu servers and now distro-agnostic."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "7.24"
  tracked_majors:
    - major: '6'
      status: unknown
      released_at: "2023-12-23"
    - major: '7'
      status: current
      released_at: "2026-05-28"
fit:
  use_when:
    - {statement: "You already use tmux or Screen and want sensible profiles, a status bar, and toggleable system indicators without hand-writing config.", evidence_ids: ["ev-002"]}
    - {statement: "You administer remote servers over SSH and want persistent sessions with at-a-glance load, memory, and network status.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You want a bare, scriptable multiplexer with no opinions; plain tmux or Screen fits better than Byobu profiles.", evidence_ids: ["ev-002"]}
    - {statement: "You need a GPU terminal emulator with panes and GUI features; Byobu is a multiplexer layer, not an emulator like Alacritty.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Opinionated, ready-made multiplexer profiles and status indicators, traded against Byobu keybindings and profiles diverging from stock tmux.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:tmux", relation: "works_with", conditions: "Byobu runs its window manager and status profiles on top of tmux (or GNU Screen); tmux provides the underlying multiplexer.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:zellij", relation: "alternative_to", conditions: "Both are terminal multiplexers; Byobu profiles tmux or Screen while Zellij is a standalone multiplexer.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:screen", relation: "alternative_to", conditions: "Both keep terminal sessions alive past disconnects; Screen is the classic bare multiplexer, Byobu adds profiles and status tooling over Screen or tmux.", status: "verified", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process"]
  trust_notes: "Byobu sessions run your shell inside tmux/Screen server processes; treat byobu sockets and status output like any terminal session and do not share servers with untrusted users."
evidence:
  - {id: "ev-001", claim: "The official dustinkirkland/byobu repository describes Byobu as a GPLv3 open-source text-based window manager and terminal multiplexer.", source_url: "https://github.com/dustinkirkland/byobu", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Byobu site documents Byobu's enhancements over GNU Screen and tmux, including profiles, keybindings, and status notifications.", source_url: "https://byobu.org/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official dustinkirkland/byobu release 7.24 publishes Byobu version 7.24.", "source_url": "https://github.com/dustinkirkland/byobu/releases/tag/7.24", "source_tier": "tier1_official_primary", "version_scope": "7.24", "observed_at": "2026-12-15"}
  - id: "ev-004"
    claim: "Official dustinkirkland/byobu releases page publishes the Byobu release history used for tracked majors."
    source_url: "https://github.com/dustinkirkland/byobu/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check byobu.org before citing one."
  - "Byobu keybindings replace tmux or Screen defaults; confirm muscle-memory conflicts before standardising it for a team."
spec:
  interface: "tui"
  install_methods: ["apt", "source_build"]
  primary_workflows: ["persistent_terminal_sessions", "tmux_profile_management", "remote_server_administration", "system_status_monitoring"]
  config_files: ["~/.byobu/"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# Byobu

## Overview
Byobu is a GPLv3 text-based window manager and terminal multiplexer enhancement layer. It was designed to improve plain GNU Screen for server administration and now works over either Screen or the more modern tmux, adding enhanced profiles, convenient keybindings, configuration utilities, and toggleable system status notifications for CPU, memory, load, and network. It works on most Linux, BSD, and macOS systems and is the fastest route to a useful persistent-session setup over SSH.

## When to use
- You already use tmux or Screen and want sensible profiles, a status bar, and toggleable system indicators without hand-writing config.
- You administer remote servers over SSH and want persistent sessions with at-a-glance load, memory, and network status.

## When to avoid
- You want a bare, scriptable multiplexer with no opinions; plain tmux or Screen fits better than Byobu profiles.
- You need a GPU terminal emulator with panes and GUI features; Byobu is a multiplexer layer, not an emulator like Alacritty.

## Installation and setup
Install Byobu with the package manager for your platform:
```bash
sudo apt install byobu
byobu --version
```

## Configuration and usage
Byobu wraps tmux (or Screen) with profile selection and a status bar; configuration utilities manage windows, panes, and session behaviour:
```bash
byobu new-session -d -s work   # or simply: byobu
byobu-ctrl-t                   # toggle status indicators from inside a session
```

## Limitations and trade-offs
- Opinionated defaults: F-key centred keybindings differ from stock tmux, which can slow down shared-session work.
- Adds a layer over tmux/Screen, so debugging odd behaviour means understanding both layers.
- Terminal multiplexer only: no GPU rendering, images, or GUI pane management like modern emulators.

## Security and trust
- Byobu sessions inherit your shell privileges inside tmux/Screen server processes; protect the user account and SSH keys.
- Status indicators display system information on screen; avoid leaving Byobu sessions visible on shared displays.

## Version notes
- Exact latest stable release was not pinned for this record; check byobu.org or GitHub releases of dustinkirkland/byobu.
- Byobu is GPL-3.0-only licensed; distro packages track upstream and select tmux or Screen backends.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Byobu repository and GPLv3 licence | github.com | 2026-12-11 |
| `ev-002` | Official Byobu site | byobu.org | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check byobu.org before citing one. Byobu keybindings replace tmux or Screen defaults; confirm muscle-memory conflicts before standardising it for a team.
