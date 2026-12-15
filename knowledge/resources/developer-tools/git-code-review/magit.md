---
schema_version: "2.0.0"
id: "tech:magit"
record_revision: 2
kind: "developer_tool"
name: "Magit"
aliases: ["magit emacs git"]
summary: "Git client inside Emacs that treats repositories as buffers for status, staging, branching, and history, the Emacs-native workflow many users adopt Emacs for."
primary_category: "developer-tools"
subcategory: "git-code-review"
tags: ["open-source", "git", "editor", "extensible", "local-first", "gpl"]
maintainer:
  name: "Magit contributors"
  type: "community"
  url: "https://magit.vc"
external_ids:
  github_repo: "magit/magit"
links:
  official_site: "https://magit.vc/"
  documentation: "https://magit.vc/manual/magit.html"
  repository: "https://github.com/magit/magit"
license:
  spdx: "GPL-3.0-or-later"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "GPL-3.0-or-later-licensed open-source software."
  status: "verified"
platforms: ["linux", "macos", "windows"]
languages: ["Emacs Lisp"]
software_status:
  state: "active"
  note: "Flagship Emacs package, actively maintained; requires Emacs 25+ era runtime and Git, typically installed via MELPA."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "4.7.2"
  tracked_majors:
    - major: '1'
      status: eol
      released_at: '2013-08-25'
    - major: '2'
      status: eol
      released_at: '2015-07-01'
      snapshot_path: "knowledge/versions/tech-magit/2.md"
      migration_url: "https://api.github.com/repos/magit/magit/releases?per_page=100&page=1"
    - major: '3'
      status: eol
      released_at: '2021-05-25'
      snapshot_path: "knowledge/versions/tech-magit/3.md"
      migration_url: "https://api.github.com/repos/magit/magit/releases?per_page=100&page=1"
    - major: '4'
      status: current
      released_at: '2024-08-09'
fit:
  use_when:
    - {statement: "You already live in Emacs and want Git operations as first-class buffers with transient menus and diffs.", evidence_ids: ["ev-002"]}
    - {statement: "You stage hunks, write commit messages, and browse history without leaving your editor.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You do not use Emacs; Magit is an Emacs package, not a standalone editor or terminal UI.", evidence_ids: ["ev-002"]}
    - {statement: "You need a batteries-included terminal TUI on machines without Emacs; choose lazygit or gitui there.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "The deepest Git workflow of any editor integration, traded against total dependence on Emacs and its configuration culture.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:emacs", relation: "works_with", conditions: "Magit is an Emacs package: it runs inside Emacs, uses its buffers and keybinding system, and shells out to Git.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:lazygit", relation: "alternative_to", conditions: "Both are keyboard-driven Git interfaces; Magit lives inside Emacs as buffers/menus, lazygit is a standalone terminal TUI.", status: "verified", evidence_ids: ["ev-002"]}
  - target_id: "tech:git"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Magit requires Git; it is a text-based user interface to Git inside Emacs per the official site."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process"]
  trust_notes: "Magit runs Git and repository hooks with your privileges from within Emacs; review hooks and Magit settings from untrusted configurations before committing in foreign clones."
evidence:
  - {id: "ev-001", claim: "The official magit/magit repository publishes Magit under the GNU General Public License version 3 or later terms.", source_url: "https://github.com/magit/magit", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The Magit manual at magit.vc documents status buffers, staging, branching, log browsing, and transient command menus.", source_url: "https://magit.vc/manual/magit.html", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official magit/magit release v4.7.2 confirms latest stable version 4.7.2.", source_url: "https://github.com/magit/magit/releases/tag/v4.7.2", source_tier: "tier1_official_primary", version_scope: "4.7.2", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official magit/magit releases page publishes the 4.x release history used for tracked majors."
    source_url: "https://github.com/magit/magit/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official magit/magit releases page lists 4.x releases with publication dates used for tracked majors."
    source_url: "https://github.com/magit/magit/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Magit site describes Magit as a Git Porcelain inside Emacs and a complete text-based user interface to Git."
    source_url: "https://magit.vc/"
    source_tier: "tier1_official_primary"
    version_scope: "current"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check magit.vc or GitHub releases before citing one."
  - "Magit depends on the user's Emacs version and package set (transient, dash, with-editor); pin the full package set for reproducible setups."
spec:
  interface: "tui"
  install_methods: ["emacs_package", "source_build"]
  primary_workflows: ["git_status_buffers", "hunk_staging", "branch_and_log_management", "commit_workflows"]
  config_files: ["~/.emacs.d/init.el", "~/.gitconfig"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: true
---

# Magit

## Overview
Magit is a Git client inside Emacs: the status buffer shows staged and unstaged changes as navigable text, `s` stages hunks, and transient menus drive branching, stashing, rebasing, and log browsing with single-key commands. It is widely considered the reference keyboard-driven Git interface and is the main reason many developers adopt Emacs. Magit is not a standalone program: it is an Emacs package that shells out to Git.

## When to use
- You already live in Emacs and want Git operations as first-class buffers with transient menus and diffs.
- You stage hunks, write commit messages, and browse history without leaving your editor.

## When to avoid
- You do not use Emacs; Magit is an Emacs package, not a standalone editor or terminal UI.
- You need a batteries-included terminal TUI on machines without Emacs; choose lazygit or gitui there.

## Installation and setup
Install Magit with the package manager for your platform:
```bash
# In Emacs: M-x package-install RET magit RET  (from MELPA), or add use-package Magit to init.el
emacs --version
```

## Configuration and usage
Customise Magit in your Emacs configuration (Emacs Lisp); the status buffer (`magit-status`) is the entry point to almost everything:
```bash
(use-package magit
  :bind ("C-x g" . magit-status))
# then: C-x g inside a repo, s to stage, c c to commit
```

## Limitations and trade-offs
- Emacs-only: teams split between Emacs and other editors cannot share this exact workflow.
- Configuration is Emacs Lisp across many interdependent packages; reproducible setups need version pinning.
- Operation discovery via transient menus is excellent but still a learning curve for Git newcomers.

## Security and trust
- Magit executes Git hooks and commands with your Emacs user's privileges; inspect hooks in untrusted clones before committing.
- Packages from MELPA are community code running in your editor; pin and audit updates like any supply chain.

## Version notes
- Exact latest stable release was not pinned for this record; check magit.vc changelog or GitHub releases for the current release.
- Magit is GPL-3.0-or-later licensed and requires a compatible Emacs plus Git; package versions move together via MELPA.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Magit repository and licence | github.com | 2026-12-11 |
| `ev-002` | Official Magit documentation | magit.vc | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check magit.vc or GitHub releases before citing one. Magit depends on the user's Emacs version and package set (transient, dash, with-editor); pin the full package set for reproducible setups.
