---
schema_version: "2.0.0"
id: "tech:gedit"
record_revision: 1
kind: "developer_tool"
name: "gedit"
aliases: ["gedit text editor"]
summary: "General-purpose GNOME text editor with syntax highlighting and a plugin system for notes, configuration files, and lightweight code editing on Unix-like systems."
primary_category: "developer-tools"
subcategory: "ides-editors"
tags: ["open-source", "editor", "desktop", "extensible", "local-first", "cross-platform"]
maintainer:
  name: "GNOME contributors"
  type: "community"
  url: "https://gedit-text-editor.org/"
external_ids: {}
links:
  official_site: "https://gedit-text-editor.org/"
  documentation: null
  repository: null
license:
  spdx: "GPL-2.0-or-later"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "GPL-2.0-or-later open-source software."
  status: "verified"
platforms: ["linux", "macos", "windows"]
languages: ["C", "Python"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "No longer the GNOME default text editor since GNOME 42, but still maintained as a lightweight general-purpose editor with plugins."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: '50'
  tracked_majors: []
fit:
  use_when:
    - {statement: "You want a simple, fast GNOME-integrated editor for notes, configuration files, and small code edits.", evidence_ids: ["ev-002"]}
    - {statement: "You are already on a Linux desktop that ships gedit and want its plugin-extensible GTK editing model.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a full IDE with integrated debugging and language servers; use VS Code or an IDE instead of gedit.", evidence_ids: ["ev-002"]}
    - {statement: "You standardise on a terminal editor; gedit is a GTK GUI and will not fit SSH-only workflows like Neovim.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Lightweight, familiar GNOME editing with plugins, traded against no built-in IDE features and loss of default-editor status in GNOME.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:kate", relation: "alternative_to", conditions: "Both are mature native Linux desktop editors; Kate targets KDE with deeper IDE-style features, gedit targets GNOME simplicity and plugins.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:vscode", relation: "alternative_to", conditions: "Both edit code with syntax highlighting and extensions; VS Code adds a large extension marketplace and integrated debugging gedit lacks.", status: "verified", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process"]
  trust_notes: "gedit plugins written in Python or C run with your user privileges inside the editor; install only plugins you trust and review them before enabling."
evidence:
  - {id: "ev-001", claim: "The official gedit site describes gedit as a general-purpose, multi-platform text editor released under free/libre open-source licences, originally part of GNOME.", source_url: "https://gedit-text-editor.org/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official GNOME GitLab repository hosts gedit source, with syntax highlighting, plugin support, and editing for notes, configuration files, and software development.", source_url: "https://gitlab.gnome.org/World/gedit/gedit", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:gedit: versions.latest_stable (source: https://www.phoronix.com/news/Gedit-50-Released).'
    source_url: https://www.phoronix.com/news/Gedit-50-Released
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check the official site before citing one."
  - "gedit is no longer the GNOME default editor since GNOME 42; confirm your distribution still ships and maintains it before standardising on it."
spec:
  interface: "gui"
  install_methods: ["package_manager"]
  primary_workflows: ["text_editing", "code_editing", "configuration_file_editing", "plugin_customisation"]
  config_files: ["~/.config/gedit/"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# gedit

## Overview
gedit is a general-purpose text editor originating in the GNOME desktop environment, built on GTK. It covers notes, configuration files, and lightweight software development through syntax highlighting, tabs, search and replace, and a powerful plugin system including Python plugins. Development started in 1998 and it remains multi-platform, although GNOME 42 replaced it as the default GNOME text editor with GNOME Text Editor, leaving gedit in maintenance for existing users.

## When to use
- You want a simple, fast GNOME-integrated editor for notes, configuration files, and small code edits.
- You are already on a Linux desktop that ships gedit and want its plugin-extensible GTK editing model.

## When to avoid
- You need a full IDE with integrated debugging and language servers; use VS Code or an IDE instead of gedit.
- You standardise on a terminal editor; gedit is a GTK GUI and will not fit SSH-only workflows like Neovim.

## Installation and setup
Install gedit with your distribution package manager:
```bash
sudo apt install gedit
gedit --version
```

## Configuration and usage
Preferences and plugin choices are stored per user; enable only the plugins you need:
```bash
dconf dump /org/gnome/gedit/ | head -20
```

## Limitations and trade-offs
- No integrated debugger, build system, or language-server client comparable to a full IDE.
- Plugin quality varies; some older Python plugins may not load on current GTK/Python versions.
- Superseded as the GNOME default editor, so new GNOME installations may ship GNOME Text Editor instead.

## Security and trust
- gedit plugins execute with full user privileges; do not enable plugins from untrusted sources.
- Opening files from untrusted projects is local editing only, but plugin preferences in shared dotfiles should be reviewed before reuse.

## Version notes
- Exact latest stable release was not pinned for this record; check the official site or repository releases.
- gedit is GPL-2.0-or-later licensed; the exact packaged version follows your distribution.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | The official gedit site describes gedit as a general-purpose, multi-platform text editor r | gedit-text-editor.org | 2026-12-11 |
| `ev-002` | The official GNOME GitLab repository hosts gedit source, with syntax highlighting, plugin  | gitlab.gnome.org | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check the official site before citing one. gedit is no longer the GNOME default editor since GNOME 42; confirm your distribution still ships and maintains it before standardising on it.
