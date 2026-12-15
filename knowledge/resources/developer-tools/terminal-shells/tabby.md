---
schema_version: "2.0.0"
id: "tech:tabby"
record_revision: 2
kind: "developer_tool"
name: "Tabby"
aliases: ["Tabby terminal", "Eugeny Tabby"]
summary: "Open-source terminal emulator and shell interface written in TypeScript/Electron with tabs, splits, profiles, and built-in SSH and serial connection management."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source", "terminal", "cross-platform", "desktop", "extensible", "typescript"]
maintainer:
  name: "Tabby contributors"
  type: "community"
  url: "https://tabby.sh/"
external_ids:
  github_repo: "Eugeny/tabby"
links:
  official_site: "https://tabby.sh/"
  documentation: "https://docs.tabby.sh/terminal/"
  repository: "https://github.com/Eugeny/tabby"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source software."
  status: "verified"
platforms: ["linux", "macos", "windows"]
languages: ["TypeScript"]
software_status:
  state: "active"
  note: "Actively developed TypeScript terminal (successor to Terminus) emphasising profiles for local shells, SSH, and serial devices."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.0.238"
  tracked_majors:
    - major: '1'
      status: current
      released_at: "2018-11-28"
fit:
  use_when:
    - {statement: "You juggle many shell, SSH, and serial sessions and want profiles, tabs, and splits managed in one GUI.", evidence_ids: ["ev-002"]}
    - {statement: "You want an extensible, hackable terminal in the Electron/TypeScript ecosystem.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need the leanest possible emulator or Wayland-native rendering; Alacritty/foot-class tools are lighter.", evidence_ids: ["ev-002"]}
    - {statement: "Your workflow is multiplexer-first (tmux/Zellij over SSH); Tabby profiles duplicate some of that role locally.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "A feature-rich, profile-driven terminal for SSH/serial work, traded against Electron weight compared with native emulators.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:alacritty", relation: "alternative_to", conditions: "Both are cross-platform terminal emulators; Tabby is an Electron GUI with profiles and SSH, Alacritty is a minimal GPU emulator.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:wezterm", relation: "alternative_to", conditions: "Both are programmable cross-platform terminals; Tabby manages GUI profiles and connections, WezTerm adds multiplexing and Lua config.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:kitty", relation: "alternative_to", conditions: "Both are cross-platform terminal emulators; Tabby adds GUI profiles and SSH management while Kitty focuses on GPU-accelerated terminal performance.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process"]
  trust_notes: "Tabby stores SSH profiles and may hold credentials/keys per profile; protect the OS account, prefer key/agent auth, and review plugins since they run in the Electron renderer."
evidence:
  - {id: "ev-001", claim: "The official Eugeny/tabby repository publishes Tabby under the MIT licence as a terminal emulator with SSH and serial support.", source_url: "https://github.com/Eugeny/tabby", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Tabby site documents Tabby's official product/documentation surface.", source_url: "https://tabby.sh/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"Official Eugeny/tabby release v1.0.238 confirms latest stable version 1.0.238.","source_url":"https://github.com/Eugeny/tabby/releases/tag/v1.0.238","source_tier":"tier1_official_primary","version_scope":"1.0.238","observed_at":"2026-12-15"}
  - id: ev-004
    claim: 'Official Eugeny/tabby releases page publishes the 1.x release history used for tracked majors.'
    source_url: https://github.com/Eugeny/tabby/releases
    source_tier: tier1_official_primary
    version_scope: 1.x
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check tabby.sh or GitHub releases before citing one."
  - "Serial and SSH profile details are local app state; teams should document connection settings outside the tool."
spec:
  interface: "gui"
  install_methods: ["installer", "homebrew", "winget"]
  primary_workflows: ["terminal_workspace", "ssh_connection_management", "serial_console_use", "tabs_and_splits"]
  config_files: ["~/.config/tabby/"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# Tabby

## Overview
Tabby is an open-source terminal emulator for Windows, macOS, and Linux built with TypeScript on Electron. Beyond tabs and split panes, its centre of gravity is connection profiles: local shells, SSH hosts, telnet, and serial devices are saved, organised, and launched from one interface, with themes and plugins on top. It is the successor to Terminus and suits administrators who manage many machines from a desktop.

## When to use
- You juggle many shell, SSH, and serial sessions and want profiles, tabs, and splits managed in one GUI.
- You want an extensible, hackable terminal in the Electron/TypeScript ecosystem.

## When to avoid
- You need the leanest possible emulator or Wayland-native rendering; Alacritty/foot-class tools are lighter.
- Your workflow is multiplexer-first (tmux/Zellij over SSH); Tabby profiles duplicate some of that role locally.

## Installation and setup
Install Tabby with the package manager for your platform:
```bash
# macOS example; otherwise use the installer for your OS from tabby.sh:
brew install --cask tabby
open -a Tabby
```

## Configuration and usage
Profiles, appearance, and keybindings are stored in the Tabby user config directory; shell dotfiles still apply inside each session:
```bash
# Launch Tabby, then add profiles under Settings > Profiles (local shell / SSH / serial)
ls ~/.config/tabby 2>/dev/null || true
```

## Limitations and trade-offs
- Electron-based: heavier memory footprint and startup than native emulators like Alacritty or foot.
- Profile/credential state is per-machine app data; shared team connection inventories live elsewhere.
- Plugin ecosystem is smaller than the editor ecosystems it resembles; verify maintenance on specific plugins.

## Security and trust
- Saved SSH passwords and keys in profiles are secrets; protect the user account and prefer ssh-agent/key auth.
- Plugins execute in the app; audit them like desktop software and keep the Electron build updated.

## Version notes
- Exact latest stable release was not pinned for this record; check GitHub releases of Eugeny/tabby for the current release.
- Tabby is MIT-licensed; bundled fonts/plugins may carry their own terms.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Tabby repository and licence | github.com | 2026-12-11 |
| `ev-002` | Official Tabby site | tabby.sh | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check tabby.sh or GitHub releases before citing one. Serial and SSH profile details are local app state; teams should document connection settings outside the tool.
