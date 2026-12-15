---
schema_version: "2.0.0"
id: "tech:git-extras"
record_revision: 2
kind: "developer_tool"
name: "git-extras"
aliases: ["git extras"]
summary: "Collection of small Git utilities adding commands such as git-effort, git-squash, git-changelog, and git-ignore for everyday repository workflows."
primary_category: "developer-tools"
subcategory: "git-code-review"
tags: ["git", "cli-first", "terminal", "open-source", "local-first", "testing"]
maintainer:
  name: "git-extras contributors"
  type: "community"
  url: "https://github.com/tj/git-extras"
external_ids:
  github_repo: "tj/git-extras"
links:
  official_site: null
  documentation: "https://tj.github.io/git-extras/"
  repository: "https://github.com/tj/git-extras"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source software."
  status: "verified"
platforms: ["linux", "macos", "windows"]
languages: ["Shell"]
software_status:
  state: "active"
  note: "Long-running community collection of Git subcommands, maintained as many small scripts rather than one monolithic tool."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "7.5.0"
  tracked_majors:
    - major: '2'
      status: eol
      released_at: '2014-09-20'
    - major: '3'
      status: eol
      released_at: '2015-04-27'
      snapshot_path: "knowledge/versions/tech-git-extras/3.md"
      migration_url: "https://api.github.com/repos/tj/git-extras/releases?per_page=100&page=1"
    - major: '4'
      status: eol
      released_at: '2015-12-29'
      snapshot_path: "knowledge/versions/tech-git-extras/4.md"
      migration_url: "https://api.github.com/repos/tj/git-extras/releases?per_page=100&page=1"
    - major: '5'
      status: eol
      released_at: '2019-08-16'
      snapshot_path: "knowledge/versions/tech-git-extras/5.md"
      migration_url: "https://api.github.com/repos/tj/git-extras/releases?per_page=100&page=1"
    - major: '6'
      status: unknown
      released_at: '2020-06-22'
    - major: '7'
      status: current
      released_at: '2023-04-24'
fit:
  use_when:
    - {statement: "You repeatedly run report and housekeeping Git tasks — effort stats, changelog drafts, squash, ignore scaffolding — and want small composable commands.", evidence_ids: ["ev-002"]}
    - {statement: "You prefer adding single-purpose git-* scripts to PATH over adopting a full Git GUI or TUI workflow.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need one consistent interface for everything; git-extras is dozens of independent commands with uneven flags.", evidence_ids: ["ev-002"]}
    - {statement: "You are on Windows without a Unix shell environment; several commands assume POSIX shell tooling.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Many small, scriptable Git utilities from one install, traded against uneven command surfaces and shell-environment assumptions.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:git", relation: "works_with", conditions: "Every git-extras command is a git-* extension script that operates on a local Git repository using Git plumbing.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:bash", relation: "requires", conditions: "git-extras commands are Bash scripts installed as git subcommands.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:github-actions", relation: "works_with", conditions: "git-extras commands can run in GitHub Actions workflows that operate on a checked-out repository.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process"]
  trust_notes: "git-extras installs many shell scripts onto PATH that run with your privileges; install from the official repository, and review commands such as squash and reset before running them on important branches."
evidence:
  - {id: "ev-001", claim: "The official tj/git-extras repository publishes git-extras under the MIT licence as a collection of Git utility commands.", source_url: "https://github.com/tj/git-extras", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The git-extras README documents its command set, including changelog, effort, squash, and ignore utilities.", source_url: "https://github.com/tj/git-extras#readme", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official tj/git-extras release 7.5.0 confirms git-extras version 7.5.0.", "source_url": "https://github.com/tj/git-extras/releases/tag/7.5.0", "source_tier": "tier1_official_primary", "version_scope": "7.5.0", "observed_at": "2026-12-15"}
  - id: "ev-004"
    claim: "Official tj/git-extras releases page publishes the 7.x release history used for tracked majors."
    source_url: "https://github.com/tj/git-extras/releases"
    source_tier: "tier1_official_primary"
    version_scope: "7.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official tj/git-extras releases page lists versioned git-extras releases."
    source_url: "https://github.com/tj/git-extras/releases"
    source_tier: "tier1_official_primary"
    version_scope: "7.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one."
  - "Individual commands vary in maturity and flags; check the installed command help before scripting them in CI."
spec:
  interface: "cli"
  install_methods: ["source_build", "homebrew", "apt"]
  primary_workflows: ["git_changelog_generation", "repository_effort_reporting", "interactive_squash_workflows", "git_ignore_scaffolding"]
  config_files: []
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# git-extras

## Overview
git-extras is a collection of small Git utilities originally started by TJ Holowaychuk and now maintained by contributors. Installing it puts dozens of focused `git-*` commands on your `PATH`, including `git effort` for hot-file statistics, `git changelog` for release-note drafts, `git squash` for interactive rebasing, `git ignore` for scaffolding ignore files, and `git summary` for repository overviews. Each command is a small script over standard Git plumbing, so the tools compose with existing aliases and CI shell steps.

## When to use
- You repeatedly run report and housekeeping Git tasks — effort stats, changelog drafts, squash, ignore scaffolding — and want small composable commands.
- You prefer adding single-purpose git-* scripts to PATH over adopting a full Git GUI or TUI workflow.

## When to avoid
- You need one consistent interface for everything; git-extras is dozens of independent commands with uneven flags.
- You are on Windows without a Unix shell environment; several commands assume POSIX shell tooling.

## Installation and setup
Install git-extras from source or your package manager:
```bash
git clone https://github.com/tj/git-extras.git && cd git-extras && sudo make install
git extras --version 2>/dev/null || git-effort --version 2>/dev/null || true
```

## Configuration and usage
There is no central config; each command is invoked like a native git subcommand and prints or performs one focused task:
```bash
git summary
git effort HEAD~20..HEAD
git changelog --tag 1.2.0 > CHANGELOG.local.md
```

## Limitations and trade-offs
- Uneven surface: dozens of independently evolved commands with differing flags, outputs, and maturity.
- Shell-centric implementation assumes a POSIX-ish environment on some platforms.
- Breadth without depth: complex histories and CI reporting still belong in dedicated analytics or plain Git plumbing.

## Security and trust
- The install places many executable scripts on `PATH`; keep updates sourced from the official repository.
- History-rewriting commands such as squash act on your branches directly; run them on feature branches and review previews first.

## Version notes
- Exact latest stable release was not pinned for this record; check GitHub releases of tj/git-extras for the current release.
- git-extras is MIT-licensed; individual scripts may invoke other system tools present on your machine.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | git-extras repository and MIT licence | github.com | 2026-12-11 |
| `ev-002` | Official git-extras README | github.com | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one. Individual commands vary in maturity and flags; check the installed command help before scripting them in CI.
