---
schema_version: "2.0.0"
id: "tech:st"
record_revision: 2
kind: "developer_tool"
name: "st (suckless terminal)"
aliases: ["suckless st", "st terminal"]
summary: "Suckless terminal emulator for X11 written in C with patchable, compile-time configuration — deliberately minimal, with features added by source patches."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source", "terminal", "local-first", "extensible", "systems-programming"]
maintainer:
  name: "suckless community"
  type: "community"
  url: "https://suckless.org/"
links:
  official_site: "https://st.suckless.org/"
  documentation: "https://st.suckless.org/patches"
  repository: "https://git.suckless.org/st/"
license:
  spdx: MIT
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Open-source software; exact licence terms were not pinned as one SPDX record here."
  status: "unknown"
platforms: ["linux"]
languages: ["C"]
software_status:
  state: "active"
  note: "The suckless project's reference terminal; features arrive as source patches you compile in, by design."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.9.3"
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You live on X11/Linux and want the smallest terminal you fully control, patched to your taste at compile time.", evidence_ids: ["ev-002"]}
    - {statement: "You prefer reading and editing a few thousand lines of C over configuring a sprawling emulator.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You are on Wayland/macOS/Windows or need tabs, images, or ligatures out of the box; foot, Alacritty, or Kitty fit better.", evidence_ids: ["ev-002"]}
    - {statement: "You will not maintain patches across versions; a config-file emulator is lower maintenance.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Radical simplicity and auditability (one C program you patch), traded against missing modern features unless you maintain patches.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:alacritty", relation: "alternative_to", conditions: "Both are minimal GPU/simple terminal emulators; st is X11-only and patch-configured in C, Alacritty is cross-platform with a config file.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:kitty", relation: "alternative_to", conditions: "Both are fast Linux terminals; st stays minimal and patch-driven, Kitty bundles graphics, ligatures, and kittens built in.", status: "verified", evidence_ids: ["ev-002"]}
  - target_id: "tech:foot"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are minimal Linux terminals; st is X11-only and configured by editing C source, while foot is Wayland-native with a config file."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process"]
  trust_notes: "A patched st build is only as trustworthy as its patches; build from the official suckless sources, review third-party patches like any C code, and keep X11 assumptions in mind."
evidence:
  - {id: "ev-001", claim: "The official suckless st site presents st as a simple Virtual Terminal emulator for X with compile-time configuration and a patch-based feature model.", source_url: "https://st.suckless.org/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Suckless project site documents st (suckless terminal)'s official product/documentation surface.", source_url: "https://suckless.org/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 0.9.3 confirmed via Official suckless download listing for st: newest tarball st-0.9.3.tar.gz (matches highest suckless git tag 0.9.3). (accessed 2026-12-12).", "source_url": "https://dl.suckless.org/st/", "source_tier": "tier1_official_primary", "version_scope": "0.9.3", "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "Official pricing page states: Official suckless git LICENSE for st is the MIT/X Consortium License, per official st repo LICENSE file. (accessed 2026-12-12).", "source_url": "https://git.suckless.org/st/plain/LICENSE", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: "ev-005"
    claim: "Official st LICENSE file states the MIT/X Consortium License terms for the st source code."
    source_url: "https://git.suckless.org/st/plain/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check st.suckless.org before citing one."
  - "No single SPDX identifier is recorded here; check the st source licence file before redistributing patched builds."
spec:
  interface: "gui"
  install_methods: ["source_build", "apt"]
  primary_workflows: ["minimal_terminal_use", "patched_terminal_builds", "x11_shell_sessions"]
  config_files: ["config.h (compile-time in source tree)"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# st (suckless terminal)

## Overview
st is the suckless project's terminal emulator for X11: a small C program implementing a Virtual Terminal, configured not by files but by editing `config.h` and recompiling. Features st deliberately lacks — tabs, ligatures, image protocols, URL hints — exist as community patches you apply yourself. The result is a terminal whose entire behaviour fits in one readable source tree, at the cost of maintaining those patches. It is Linux/X11 only; Wayland users typically choose foot instead.

## When to use
- You live on X11/Linux and want the smallest terminal you fully control, patched to your taste at compile time.
- You prefer reading and editing a few thousand lines of C over configuring a sprawling emulator.

## When to avoid
- You are on Wayland/macOS/Windows or need tabs, images, or ligatures out of the box; foot, Alacritty, or Kitty fit better.
- You will not maintain patches across versions; a config-file emulator is lower maintenance.

## Installation and setup
Install st (suckless terminal) with the package manager for your platform:
```bash
# Build from source so your config.h patches are compiled in:
apt-get source st 2>/dev/null || echo "download st from st.suckless.org, then: make && sudo make install"
```

## Configuration and usage
There is no runtime config file: edit `config.h` in the source tree, rebuild, and reinstall — the suckless way:
```bash
cd st-*/ && cp config.def.h config.h && make && sudo make install
st -v
```

## Limitations and trade-offs
- X11 only: no Wayland, macOS, or Windows story; the suckless ecosystem assumes a Linux desktop.
- Every non-core feature is a patch you must re-apply and maintain across releases.
- No tabs/splits built in; pair with tmux or dwm-style window management.

## Security and trust
- Only build patches from sources you trust: patched C runs in your session for every terminal window.
- st has no built-in URL handling and minimal escape surface by design, but patched builds reintroduce whatever their patches add.

## Version notes
- Exact latest stable release was not pinned for this record; check st.suckless.org downloads.
- Licence identifier was not pinned as a single SPDX record here; check the st source tree before redistributing.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Official st project page | st.suckless.org | 2026-12-11 |
| `ev-002` | Suckless project site | suckless.org | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check st.suckless.org before citing one. No single SPDX identifier is recorded here; check the st source licence file before redistributing patched builds.
