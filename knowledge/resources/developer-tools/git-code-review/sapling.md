---
schema_version: "2.0.0"
id: "tech:sapling"
record_revision: 2
kind: "developer_tool"
name: "Sapling"
aliases: ["sl", "sapling-scm", "eden scm"]
summary: "Meta's scalable version-control client (command `sl`) with commit-cloud sync, fast large-repo operations, and Git-repository compatibility."
primary_category: "developer-tools"
subcategory: "git-code-review"
tags: ["git", "cli-first", "terminal", "local-first"]
maintainer:
  name: "Meta (Sapling team)"
  type: "company"
  url: "https://sapling-scm.com"
links:
  official_site: "https://sapling-scm.com"
  documentation: "https://sapling-scm.com/getting-started"
  repository: "https://github.com/facebook/sapling"
license:
  spdx: "MIT"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Open-source project from Meta; the exact licence expression for all components was not verified for this record."
  status: "unknown"
platforms: ["linux", "macos", "windows"]
languages: ["Rust", "Python"]
software_status:
  state: "active"
  note: "Mercurial-compatible client evolved at Meta; `sl` works on Sapling-native and Git-backed repositories with commit cloud."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.2.20261103-145137+6282ac56"
  tracked_majors:
    - major: "0"
      status: "current"
      released_at: null
fit:
  use_when:
    - {statement: "You work in very large monorepos and need lazy fetching, fast status, and commit-cloud backup of draft commits.", evidence_ids: ["ev-002"]}
    - {statement: "You want a modernised Mercurial workflow (`sl`) including Git-backed repositories via its git backend.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your team is standardised on plain Git tooling, hooks, and forge flows with no large-repo pain to solve.", evidence_ids: ["ev-002"]}
    - {statement: "You need the broadest third-party Git GUI/CI ecosystem rather than Sapling/Eden integrations.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Large-repository speed and draft-commit cloud backup, traded against a smaller ecosystem than mainstream Git tooling.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:git", relation: "alternative_to", conditions: "Sapling can operate on Git-backed repositories and offers a Git-compatible workflow steered by Meta for large monorepos; Git remains the universal default.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:jujutsu", relation: "alternative_to", conditions: "Both are modern VCS clients with simpler revision workflows over Git/Mercurial-style storage; Sapling targets very large hosted monorepos.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:mercurial", relation: "alternative_to", conditions: "Sapling evolved from Mercurial and retains Mercurial-compatible workflows in large repositories.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  permissions_required: ["workspace_filesystem", "outbound_network", "commit_cloud_sync"]
  trust_notes: "Sapling syncs draft commits when commit cloud is enabled; check `sl cloud` settings and never sync proprietary repos to unapproved services."
evidence:
  - {id: "ev-001", claim: "Meta's official Sapling site (sapling-scm.com) describes Sapling as a scalable version-control system and links its documentation and source.", source_url: "https://sapling-scm.com", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Sapling documentation covers installation, basic `sl` workflows, commit cloud, and Git-backed repositories.", source_url: "https://sapling-scm.com/getting-started", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 0.2.20261103-145137+6282ac56 confirmed via Official Sapling GitHub releases (facebook/sapling redirects to meta/sapling): '0.2.20261103-145137+6282ac56 Latest'. See caveats (continuous-build version). (accessed 2026-12-12).", "source_url": "https://github.com/meta/sapling/releases", "source_tier": "tier1_official_primary", "version_scope": "0.2.20261103-145137+6282ac56", "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "Official pricing page states: Meta Sapling main project is GPL-2.0 licensed per official repository (website/ISL MIT); free to use, with some library subprojects under different licences. (accessed 2026-12-12).", "source_url": "https://github.com/facebook/sapling", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-005", "claim": "Official LICENSE file in the meta/sapling repository contains the GNU General Public License Version 2 text.", "source_url": "https://raw.githubusercontent.com/meta/sapling/main/LICENSE", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-15"}
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11."
  - "Licence expression was left unknown and unpinned in this record because the component mix was not verified on 2026-12-11; confirm in the official repository LICENSE before redistributing."
  - "fbcode/Eden-specific enterprise deployment details were not verified against public documentation."
spec:
  interface: "cli"
  install_methods: ["installer", "homebrew", "linux_package", "windows_installer"]
  primary_workflows: ["version_control", "large_repo_fetch", "commit_cloud_sync", "stacked_changes"]
  config_files: ["~/.config/sapling/sapling.conf"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Sapling

## Overview

Sapling is Meta's version-control client (command `sl`), evolved from Mercurial for very large monorepos. It provides lazy repository fetching, fast working-copy operations, stacked/draft commits, and Commit Cloud backup of drafts. Sapling also supports Git-backed repositories, letting teams adopt its workflow while sharing history with Git tooling.

## When to use

- You work in very large monorepos and need lazy fetching, fast status, and commit-cloud backup of draft commits.
- You want a modernised Mercurial workflow (`sl`) including Git-backed repositories via its git backend.

## When to avoid

- Your team is standardised on plain Git tooling, hooks, and forge flows with no large-repo pain to solve.
- You need the broadest third-party Git GUI/CI ecosystem rather than Sapling/Eden integrations.

## Installation and setup

Install Sapling with the official installer for your platform from sapling-scm.com (macOS/Linux/Windows downloads):

```bash
# after installing via the official platform installer:
sl --version
```

## Configuration and usage

Basic Sapling flow mirrors Git concepts with `sl` verbs:

```bash
sl clone https://github.com/facebook/sapling sapling-src
cd sapling-src
sl status
sl commit -m "example change"
```

Run `sl help` for the full command list, and `sl cloud sync` to back up draft commits when Commit Cloud is configured.

## Limitations and trade-offs

- Ecosystem is smaller than Git's: fewer GUIs, forge integrations, and third-party tools.
- Commit Cloud syncs draft history to a service; enterprise policies decide whether that is acceptable.
- Mercurial heritage shows in some verbs and extension points that differ from Git-first teams' habits.

## Security and trust

- Enable Commit Cloud only for repositories approved for that service; drafts may contain unpublished code.
- Sapling extensions and hooks execute locally; audit shared configs in large organisations like any VCS tooling.

## Version notes

- Exact latest stable release was not pinned for this record; check sapling-scm.com downloads for your platform.
- Licence and component terms were not pinned to a single SPDX expression in this record.

## Sources and unknowns

| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Sapling project site | sapling-scm.com | 2026-12-11 |
| `ev-002` | Official Sapling getting-started docs | sapling-scm.com | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11. Licence expression was left unknown and unpinned in this record because the component mix was not verified on 2026-12-11; confirm in the official repository LICENSE before redistributing. fbcode/Eden-specific enterprise deployment details were not verified against public documentation.
