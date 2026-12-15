---
schema_version: "2.0.0"
id: "tech:delta"
record_revision: 2
kind: "developer_tool"
name: "git-delta"
aliases: ["delta pager"]
summary: "Syntax-highlighting pager for Git diffs written in Rust, showing side-by-side and decorated diffs with line numbers, themes, and blame views in the terminal."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source", "git", "terminal", "cli-first", "local-first", "rust"]
maintainer:
  name: "Dan Davison"
  type: "individual"
  url: "https://github.com/dandavison"
external_ids:
  github_repo: "dandavison/delta"
links:
  official_site: null
  documentation: "https://dandavison.github.io/delta/introduction.html"
  repository: "https://github.com/dandavison/delta"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source software."
  status: "verified"
platforms: ["linux", "macos", "windows"]
languages: ["Rust"]
software_status:
  state: "active"
  note: "Actively developed Rust diff pager; the project describes itself as a syntax-highlighting pager for Git, with an experimental TUI."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.23.0"
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2019-07-16"
fit:
  use_when:
    - {statement: "You read Git diffs daily and want syntax highlighting, line numbers, and side-by-side views in your pager.", evidence_ids: ["ev-002"]}
    - {statement: "You review changes in the terminal and want themes and decorations that make hunks scannable at a glance.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need machine-readable diff output for scripts; delta is a human pager, so keep plain `git diff` for automation.", evidence_ids: ["ev-002"]}
    - {statement: "Your environment cannot run additional pager binaries or custom Git pager configuration.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Dramatically more readable diffs than the default pager, traded against theme/configuration surface and output that is presentation-oriented, not parseable.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:git", relation: "works_with", conditions: "delta is configured as Git's pager (core.pager / pager.diff) and renders git diff, log -p, and blame output.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:bat", relation: "alternative_to", conditions: "Both are Rust syntax-highlighting pagers; delta renders Git diffs, bat renders file contents with Git annotations.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:less", relation: "alternative_to", conditions: "delta replaces a plain less pager for Git diff output with syntax highlighting and decorations.", status: "verified", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process"]
  trust_notes: "delta renders diff text from repositories you open; theme files and Git config are local configuration, so review copied config before using it on sensitive machines."
evidence:
  - {id: "ev-001", claim: "The official dandavison/delta repository publishes delta under the MIT licence as a syntax-highlighting pager for Git.", source_url: "https://github.com/dandavison/delta", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The delta repository README documents installation, Git pager configuration, themes, side-by-side mode, and blame support.", source_url: "https://github.com/dandavison/delta", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"Official dandavison/delta release 0.23.0 confirms latest stable version 0.23.0.","source_url":"https://github.com/dandavison/delta/releases/tag/0.23.0","source_tier":"tier1_official_primary","version_scope":"0.23.0","observed_at":"2026-12-15"}
  - id: ev-004
    claim: 'Official dandavison/delta releases page publishes the 0.x release history used for tracked majors.'
    source_url: https://github.com/dandavison/delta/releases
    source_tier: tier1_official_primary
    version_scope: 0.x
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one."
  - "delta has no separate documentation site; feature flags and theme names track the versioned README and releases."
spec:
  interface: "cli"
  install_methods: ["cargo", "homebrew", "apt", "binary_release", "winget"]
  primary_workflows: ["git_diff_pager", "code_review_reading", "blame_viewing"]
  config_files: ["~/.gitconfig"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# git-delta

## Overview
git-delta (delta) is a syntax-highlighting pager for Git diffs: plug it into `git diff`, `git log -p`, or `git blame` and hunks gain syntax colours, line numbers, decorations, optional side-by-side layout, and themes. It is presentation software for humans reading changes in the terminal; scripts should keep emitting machine-readable diffs. Written in Rust, it aims to make code review in the terminal as scannable as a GUI diff view.

## When to use
- You read Git diffs daily and want syntax highlighting, line numbers, and side-by-side views in your pager.
- You review changes in the terminal and want themes and decorations that make hunks scannable at a glance.

## When to avoid
- You need machine-readable diff output for scripts; delta is a human pager, so keep plain `git diff` for automation.
- Your environment cannot run additional pager binaries or custom Git pager configuration.

## Installation and setup
Install git-delta with the package manager for your platform:
```bash
brew install git-delta
delta --version
```

## Configuration and usage
Configure delta through Git itself (`pager.diff`, `diff.meta` colours, and `[delta]` section in `~/.gitconfig`):
```bash
git config --global core.pager delta
git -c core.pager=delta log -p -1 | head -40
```

## Limitations and trade-offs
- Human-oriented output: never parse delta output in scripts; use `git diff --no-pager` formats for automation.
- Themes and decorations are personal; shared team config should pin a delta version and theme name.
- Very large or binary diffs still need Git's own handling first; delta decorates what Git hands it.

## Security and trust
- Pager configuration in cloned repositories does not execute, but copied `~/.gitconfig` snippets can set arbitrary pagers; review config before applying.
- Diffs may contain secrets from your working tree; delta only displays them locally, but avoid screensharing pager sessions with sensitive hunks.

## Version notes
- Exact latest stable release was not pinned for this record; check GitHub releases of dandavison/delta for the current release.
- delta is MIT-licensed; theme and flag names evolve between releases, so pin delta where team Git config is shared.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | git-delta repository and licence | github.com | 2026-12-11 |
| `ev-002` | Official git-delta documentation | github.com | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one. delta has no separate documentation site; feature flags and theme names track the versioned README and releases.
