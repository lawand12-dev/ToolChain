---
schema_version: "2.0.0"
id: "tech:hyper"
record_revision: 1
kind: "developer_tool"
name: "Hyper"
aliases: ["Hyper terminal"]
summary: "Electron-based desktop terminal built on open web standards with JavaScript plugins and themes, configurable through a JavaScript configuration file."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source", "terminal", "cross-platform", "desktop", "extensible", "javascript"]
maintainer:
  name: "Hyper contributors"
  type: "community"
  url: "https://hyper.is/"
external_ids:
  github_repo: "vercel/hyper"
links:
  official_site: "https://hyper.is/"
  documentation: null
  repository: "https://github.com/vercel/hyper"
  changelog: "https://github.com/vercel/hyper/releases"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source software."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Terminal built on web technologies, distributed as a desktop app for macOS, Windows, and Linux."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.4.1"
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2016-10-06'
    - major: '1'
      status: eol
      released_at: '2016-12-12'
    - major: '2'
      status: eol
      released_at: '2018-04-16'
    - major: '3'
      status: current
      released_at: '2019-05-06'
fit:
  use_when:
    - {statement: "You want a beautiful, extensible terminal experience built on open web standards with plugins and themes from npm.", evidence_ids: ["ev-001"]}
    - {statement: "You prefer configuring your terminal, fonts, colours, and keymaps in a JavaScript file you can version with your dotfiles.", evidence_ids: ["ev-001"]}
  avoid_when:
    - {statement: "You need the leanest native emulator or minimal resource use; an Electron terminal carries a heavier footprint than native tools.", evidence_ids: ["ev-002"]}
    - {statement: "Your workflow is multiplexer- or SSH-profile-first; Hyper is a local extensible terminal, not a connection manager.", evidence_ids: ["ev-001"]}
  tradeoffs:
    - {statement: "A hackable, plugin-driven terminal in the web stack, traded against Electron weight compared with minimal native emulators.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:tabby", relation: "alternative_to", conditions: "Both are extensible Electron-based cross-platform terminals; Tabby emphasises SSH and serial profiles, Hyper emphasises JavaScript plugins and themes.", status: "verified", evidence_ids: ["ev-001", "ev-002"]}
  - {target_id: "tech:alacritty", relation: "alternative_to", conditions: "Both are cross-platform terminal emulators; Hyper is an Electron web-technology terminal with plugins, Alacritty is a minimal native GPU emulator.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:wezterm", relation: "alternative_to", conditions: "Both are modern cross-platform terminals; Hyper is configured and extended in JavaScript, WezTerm is a Lua-configured emulator and multiplexer.", status: "verified", evidence_ids: ["ev-001", "ev-002"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process"]
  trust_notes: "Hyper plugins are Node.js modules loaded into the Electron and renderer processes; install only trusted plugins, review .hyper.js changes, and keep the desktop app updated."
evidence:
  - {id: "ev-001", claim: "The official Hyper site presents Hyper as a beautiful and extensible terminal built on open web standards, documents .hyper.js configuration and npm plugins and themes, and lists an MIT licence.", source_url: "https://hyper.is/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official vercel/hyper repository describes Hyper as a terminal built on web technologies.", source_url: "https://github.com/vercel/hyper", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms vercel/hyper latest stable version 3.4.1 (accessed 2026-12-12).","source_url":"https://github.com/vercel/hyper/releases/tag/v3.4.1","source_tier":"tier2_registry_advisory","version_scope":"3.4.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:hyper: versions.tracked_majors (source: https://github.com/vercel/hyper/releases).'
    source_url: https://github.com/vercel/hyper/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://github.com/vercel/hyper). GitHub repo archived (archived_at absent)'
    source_url: https://github.com/vercel/hyper
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check hyper.is downloads or GitHub releases before citing one."
  - "Individual Hyper plugins and themes are third-party npm packages; their maintenance and trust must be checked per plugin before installation."
spec:
  interface: "gui"
  install_methods: ["installer", "binary_release"]
  primary_workflows: ["interactive_shell", "terminal_workspace", "plugin_customization", "theme_customization"]
  config_files: ["~/.config/Hyper/.hyper.js"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# Hyper

## Overview
Hyper is a desktop terminal built on web technologies, using Electron and xterm.js to present your shell in a graphical window. Its goal is a beautiful and extensible command-line experience built on open web standards. Configuration lives in a JavaScript file, and plugins and themes are Node.js modules installed from npm, loaded into both the Electron main process and the renderer.

## When to use
- You want a beautiful, extensible terminal experience built on open web standards with plugins and themes from npm.
- You prefer configuring your terminal, fonts, colours, and keymaps in a JavaScript file you can version with your dotfiles.

## When to avoid
- You need the leanest native emulator or minimal resource use; an Electron terminal carries a heavier footprint than native tools.
- Your workflow is multiplexer- or SSH-profile-first; Hyper is a local extensible terminal, not a connection manager.

## Installation and setup
Download the installer for macOS, Windows, or Linux from hyper.is, then launch Hyper:
```bash
brew install --cask hyper 2>/dev/null || open -a Hyper 2>/dev/null || true
```

## Configuration and usage
Edit `.hyper.js` in the Hyper config directory to set fonts, colours, shell, and plugins:
```javascript
module.exports = {
  config: {
    fontSize: 14,
    fontFamily: "Menlo, DejaVu Sans Mono, monospace",
    cursorShape: "BEAM"
  },
  plugins: []
};
```

## Limitations and trade-offs
- Electron-based: heavier memory and startup cost than native emulators such as Alacritty or WezTerm.
- Plugin code runs inside the terminal process; a bad or abandoned plugin can break startup or widen the trust surface, and SSH profiles or multiplexing come from your shell/client, not Hyper.

## Security and trust
- Review every plugin before adding it to `.hyper.js`; plugins execute with your user privileges in Electron and the renderer.
- Keep Hyper updated, treat terminal output as untrusted, and audit shell startup files separately since they execute inside Hyper.

## Version notes
- Exact latest stable release was not pinned for this record; check hyper.is downloads or GitHub releases of vercel/hyper for the current release.
- Hyper is MIT-licensed per the official site; individual plugins and themes carry their own terms.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Official site: open-web-standards terminal, .hyper.js config, plugins/themes, MIT licence | hyper.is | 2026-12-11 |
| `ev-002` | Repository: a terminal built on web technologies | github.com | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check hyper.is downloads or GitHub releases before citing one. Individual Hyper plugins and themes are third-party npm packages; their maintenance and trust must be checked per plugin before installation.
