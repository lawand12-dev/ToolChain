---
schema_version: "2.0.0"
id: "tech:tig"
record_revision: 2
kind: "developer_tool"
name: "tig"
aliases: ["tig git browser"]
summary: "Text-mode interface for Git that browses history, blame, refs, and diffs in a curses TUI, used for quick repository inspection from the command line."
primary_category: "developer-tools"
subcategory: "git-code-review"
tags: ["open-source", "git", "terminal", "cli-first", "local-first", "gpl", "code-review"]
maintainer:
  name: "Jonas Fonseca"
  type: "individual"
  url: "https://github.com/jonas"
external_ids:
  github_repo: "jonas/tig"
links:
  official_site: "https://jonas.github.io/tig/"
  documentation: "https://github.com/jonas/tig/blob/master/README.adoc"
  repository: "https://github.com/jonas/tig"
license:
  spdx: "GPL-2.0-only"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "GPL-2.0-only-licensed open-source software."
  status: "verified"
platforms: ["linux", "macos"]
languages: ["C"]
software_status:
  state: "active"
  note: "Long-lived curses Git browser by Jonas Fonseca; mature and stable, with a slower release cadence than Rust TUIs."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.6.1"
  tracked_majors:
    - major: "2"
      status: "current"
      released_at: null
fit:
  use_when:
    - {statement: "You want a fast read-only browser for Git history, blame, and refs without learning a staging-oriented TUI.", evidence_ids: ["ev-002"]}
    - {statement: "You inspect other people's repositories and want `git blame`/log views that page well in a terminal.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You want a full staging and commit workflow UI; lazygit or gitui cover staging, tig is primarily for browsing.", evidence_ids: ["ev-002"]}
    - {statement: "You need Windows support natively; tig targets Unix-like systems with ncurses.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Excellent read-only history and blame browsing in a tiny C binary, traded against a narrower write-oriented feature set than lazygit/gitui.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:lazygit", relation: "alternative_to", conditions: "Both are Git TUIs; tig focuses on browsing history/blame, lazygit focuses on staging and everyday write operations.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:git", relation: "works_with", conditions: "tig is a front-end over the git plumbing commands (log, blame, show) and respects repository configuration.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:gitui", relation: "alternative_to", conditions: "Both are terminal Git interfaces; tig focuses on browsing history and blame while gitui focuses on staging and everyday write operations.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process"]
  trust_notes: "tig is read-only by default and does not run repository hooks, but it displays file contents from untrusted trees; treat rendered output as data, not instructions."
evidence:
  - {id: "ev-001", claim: "The official jonas/tig repository publishes tig under the GNU General Public License version 2 terms.", source_url: "https://github.com/jonas/tig", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The tig project site presents tig as a text-mode interface for browsing Git repositories, with history, blame, and stash views.", source_url: "https://jonas.github.io/tig/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 2.6.1 confirmed via Official tig GitHub releases: 'tig-2.6.1' marked Latest (tag tig-2.6.1). (accessed 2026-12-12).", "source_url": "https://github.com/jonas/tig/releases", "source_tier": "tier1_official_primary", "version_scope": "2.6.1", "observed_at": "2026-12-12"}
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one."
  - "tig's man page is the canonical keybinding reference; bindings differ from lazygit/gitui, so do not muscle-memory across tools."
spec:
  interface: "tui"
  install_methods: ["apt", "dnf", "homebrew", "source_build"]
  primary_workflows: ["history_browsing", "blame_inspection", "ref_and_stash_viewing", "diff_review"]
  config_files: ["~/.tigrc"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# tig

## Overview
tig is a text-mode interface for Git repositories: a curses browser over history, blame, refs, stashes, and diffs that pages exactly like `less` but knows Git objects. It is primarily read-only inspection — superb for following a file's history or reviewing a commit in a terminal — while staging-heavy TUIs such as lazygit and gitui handle the write side of daily Git work.

## When to use
- You want a fast read-only browser for Git history, blame, and refs without learning a staging-oriented TUI.
- You inspect other people's repositories and want `git blame`/log views that page well in a terminal.

## When to avoid
- You want a full staging and commit workflow UI; lazygit or gitui cover staging, tig is primarily for browsing.
- You need Windows support natively; tig targets Unix-like systems with ncurses.

## Installation and setup
Install tig with the package manager for your platform:
```bash
brew install tig
tig --version
```

## Configuration and usage
Options and keybindings live in `~/.tigrc`; the core views are `tig`, `tig blame <file>`, and `tig status`:
```bash
cd ~/project && tig blame README.md
# q quits; ? shows keybindings in any tig view
```

## Limitations and trade-offs
- Read-first tool: committing, staging, and branching are minimal compared with lazygit or gitui.
- Unix-only in practice (ncurses); Windows users need WSL or another TUI.
- Single-maintainer release cadence is slow; distro packages may lag upstream tig noticeably.

## Security and trust
- tig does not execute repository hooks for browsing, but pager/keybinding config in `~/.tigrc` is shell-adjacent config: review copied rc files.
- Blame and log output from untrusted repos is display data; never pipe it into a shell or eval it.

## Version notes
- Exact latest stable release was not pinned for this record; check jonas.github.io/tig or GitHub releases for the current release.
- tig is GPL-2.0-only licensed; it requires Git and ncurses on Unix-like platforms.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | tig repository and licence | github.com | 2026-12-11 |
| `ev-002` | Official tig documentation | jonas.github.io | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one. tig's man page is the canonical keybinding reference; bindings differ from lazygit/gitui, so do not muscle-memory across tools.
