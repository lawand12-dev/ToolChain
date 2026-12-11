---
schema_version: "2.0.0"
id: "tech:tmux"
record_revision: 1
kind: "developer_tool"
name: "tmux"
aliases: ["tmux multiplexer", "terminal multiplexer"]
summary: "ISC-licensed terminal multiplexer that keeps sessions identifiable across SSH disconnects and splits one terminal into persistent windows and panes controlled from the keyboard."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source", "terminal", "cli-first", "local-first"]
maintainer:
  name: "tmux contributors (Nicholas Marriott)"
  type: "community"
  url: "https://tmux.github.io"
external_ids:
  github_repo: "tmux/tmux"
  context7_id: "/tmux/tmux"
links:
  official_site: "https://tmux.github.io"
  documentation: "https://github.com/tmux/tmux/wiki"
  repository: "https://github.com/tmux/tmux"
  changelog: "https://github.com/tmux/tmux/releases"
  security_advisories: "https://github.com/tmux/tmux/security/advisories"
license:
  spdx: "ISC"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "ISC-licensed open-source utility; free for personal and commercial use."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["C"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively maintained; 3.8a verified on 2026-12-11 via GitHub releases."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "major_minor"
  latest_stable: "3.8a"
  lts: null
  tracked_majors:
    - major: "3"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "SSH sessions must survive disconnects so long builds, debuggers, and agent CLIs keep running server-side."
      evidence_ids: ["ev-002"]
    - statement: "One terminal should host an editor, tests, and logs in split panes with persistent scrollback."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need GPU-rendered terminal emulation or rich mouse/graphics protocols; use a modern terminal emulator instead."
      evidence_ids: ["ev-002"]
    - statement: "Your workflow is a single local shell with no detach/resume or multi-pane needs."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Ubiquitous, scriptable session persistence, traded against a dated default keybinding and rendering model."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:ghostty"
    relation: "works_with"
    source_version_range: ">=3.8"
    target_version_range: null
    conditions: "tmux runs inside any terminal emulator (for example Ghostty) and persists sessions independently of the emulator window."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:neovim"
    relation: "works_with"
    source_version_range: ">=3.8"
    target_version_range: null
    conditions: "Neovim commonly runs in a tmux pane alongside test runners and log panes in the same detached session."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:nushell"
    relation: "alternative_to"
    source_version_range: ">=3.8"
    target_version_range: null
    conditions: "Both shape terminal workflows; Nushell is a structured-data shell, tmux is a session/pane multiplexer orthogonal to shell choice."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_read", "filesystem_write", "outbound_network"]
  trust_notes: "A tmux socket is effectively shell access to that user's account; keep socket permissions default-tight, avoid shared XDG_RUNTIME_DIR setups, and kill idle root sessions."
evidence:
  - id: "ev-001"
    claim: "tmux 3.8a is published on GitHub under the ISC license."
    source_url: "https://github.com/tmux/tmux/releases/tag/3.8a"
    source_tier: "tier1_official_primary"
    version_scope: "3.8a"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "tmux releases and repository describe the terminal multiplexer: multiple terminal sessions managed from one window, detached over SSH, with windows and panes."
    source_url: "https://github.com/tmux/tmux/releases"
    source_tier: "tier1_official_primary"
    version_scope: "3.8.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "tmux 3.8 GitHub release page documents the 3.8 feature release that precedes the 3.8a bug-fix release."
    source_url: "https://github.com/tmux/tmux/releases/tag/3.8"
    source_tier: "tier1_official_primary"
    version_scope: "3.8"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "The official tmux project site (tmux.github.io) is the project homepage linking source, documentation, and mailing lists."
    source_url: "https://tmux.github.io"
    source_tier: "tier1_official_primary"
    version_scope: "3.8.x"
    observed_at: "2026-12-11"
unknowns:
  - "Alpha-suffix bug-fix releases (3.8a vs 3.8) should be matched intentionally when pinning distro packages that track only the base 3.8 release."
spec:
  interface: "cli"
  install_methods: ["apt", "homebrew", "binary_release", "source_build"]
  primary_workflows: ["session_persistence", "pane_splitting", "remote_session_detach_resume", "scripted_terminal_automation"]
  config_files: ["~/.tmux.conf", "$XDG_CONFIG_HOME/tmux/tmux.conf"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# tmux

## Overview
tmux is the ISC-licensed terminal multiplexer: a server/client system where sessions persist after terminal windows close or SSH connections drop. Each session holds windows, each window splits into panes running ordinary shells or programs, and everything is driven by a prefix key plus a powerful command/scripting interface (`tmux.conf`, `if-shell`, capture-pane). It is the default session layer for remote development, long-running builds, and agent CLIs on servers.

## When to use
- Remote hosts where network drops must not kill builds, debuggers, database sessions, or coding agents.
- Local layouts with an editor pane, a test pane, and a log pane that survive window management accidents.
- Scripted terminal automation: launch a fixed multi-pane workspace identically on every machine.

## When to avoid
- Needing modern terminal graphics protocols (Kitty/iTerm image protocols, true GPU rendering); use the emulator's own splits/tabs.
- Pure single-shell local use with no persistence requirement — plain terminal is simpler.

## Installation and setup
Install from your OS package manager, or build the pinned 3.8a release tarball:

```bash
curl -LO https://github.com/tmux/tmux/releases/download/3.8a/tmux-3.8a.tar.gz
tar xzf tmux-3.8a.tar.gz && cd tmux-3.8a
./configure && make -j"$(nproc)"
sudo make install
tmux -V   # tmux 3.8a
```

## Configuration and usage
Essential session lifecycle (prefix is `Ctrl-b` by default):

```bash
tmux new -s work            # start named session
tmux ls                     # list sessions
tmux attach -t work         # reattach after detach/drop
# inside tmux: prefix % split vertical, prefix " split horizontal,
# prefix d detach, prefix : capture-pane -p to grab pane text
tmux kill-session -t work
```

A minimal `~/.tmux.conf` for sane defaults:

```bash
set -g mouse on
set -g history-limit 100000
set -g status-keys vi
setw -g mode-keys vi
```

## Limitations and trade-offs
- Older rendering model: no native support for newer terminal graphics/image protocols in many setups.
- Config and plugin ecosystem conventions (tpm) are community practices, not built-in package management.
- Detached root sessions are a convenience and a security liability if left running.

## Security and trust
- Anyone who can write to your tmux socket effectively has your shell; keep `$TMUX_TMPDIR`/`XDG_RUNTIME_DIR` permissions tight and never run shared root servers.
- Review plugin scripts loaded from `~/.tmux.conf` in cloned dotfiles repos like any other shell startup code.

## Version notes
- `3.8a` is the latest verified stable release as of 2026-12-11 (GitHub `releases/latest`, ISC); `3.8` was the latest feature release.
- Distro packages may lag at base `3.8`; pin `3.8a` explicitly when you need its bug fixes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `3.8a` and `ISC` license | GitHub release | 2026-12-11 |
| `ev-002` | Multiplexer sessions, windows, panes | GitHub releases | 2026-12-11 |
| `ev-003` | `3.8` feature release preceding 3.8a | GitHub release | 2026-12-11 |
| `ev-004` | Official project site | tmux.github.io | 2026-12-11 |

**Unknowns:** Alpha-suffix bug-fix releases (3.8a vs 3.8) should be matched intentionally when pinning distro packages that track only the base release.
