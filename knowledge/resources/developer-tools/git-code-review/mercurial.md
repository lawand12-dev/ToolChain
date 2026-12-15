---
schema_version: "2.0.0"
id: "tech:mercurial"
record_revision: 2
kind: "developer_tool"
name: "Mercurial"
aliases: ["hg", "mercurial scm"]
summary: "Distributed version control system with a simple changeset model, fast history operations, and a Python implementation used by large monorepo tools."
primary_category: "developer-tools"
subcategory: "git-code-review"
tags: ["open-source", "git", "cli-first", "extensible", "local-first"]
maintainer:
  name: "Mercurial contributors"
  type: "community"
  url: "https://wiki.mercurial-scm.org"
links:
  official_site: "https://www.mercurial-scm.org/"
  documentation: "https://wiki.mercurial-scm.org/"
  repository: "https://www.mercurial-scm.org/repo/hg"
license:
  spdx: "GPL-2.0-or-later"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "GPL-2.0-or-later licensed open-source version control system."
  status: "verified"
platforms: ["linux", "macos", "windows"]
languages: ["Python"]
software_status:
  state: "active"
  note: "Mature DVCS whose changeset and extension model underpins successors such as Sapling; Git remains the wider ecosystem default."
verification:
  status: "verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: 7.2.6
  tracked_majors:
    - major: "7"
      status: "current"
      released_at: null
fit:
  use_when:
    - {statement: "You maintain or study Mercurial-history repositories, migrations, or tools built on the hg changeset model.", evidence_ids: ["ev-002"]}
    - {statement: "You need fast local history, bookmarks, and phase-aware publishing in a scriptable DVCS.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your team and hosting (PRs, CI, hiring) standardise on Git; choose Git for ecosystem reasons.", evidence_ids: ["ev-002"]}
    - {statement: "You need GitHub/GitLab hosted workflows that assume Git remotes.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Simple, fast changeset history and extensibility, traded against a much smaller hosting and tooling ecosystem than Git.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:git", relation: "alternative_to", conditions: "Both are distributed version control systems; Mercurial uses a changeset model, Git is the wider hosted ecosystem default.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:sapling", relation: "alternative_to", conditions: "Sapling evolved from Mercurial for large monorepos; Mercurial remains the upstream changeset-based DVCS.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:svn", relation: "alternative_to", conditions: "Subversion is a centralized version-control alternative for teams that do not need distributed commits or offline history.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  permissions_required: ["workspace_filesystem", "network_remote_access"]
  trust_notes: "Mercurial extensions and hooks run with user privileges; only enable extensions from trusted sources and review `.hg` config in clones."
evidence:
  - {id: "ev-001", claim: "The official Mercurial site presents Mercurial as free software distributed under GPLv2-or-later terms by the project.", source_url: "https://www.mercurial-scm.org/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official Mercurial wiki documents commands, bookmarks, phases, extensions, and repository workflows for hg.", source_url: "https://wiki.mercurial-scm.org/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official Mercurial homepage lists Mercurial 7.2.6 as the current release distribution."
    source_url: "https://www.mercurial-scm.org/"
    source_tier: "tier1_official_primary"
    version_scope: "7.2.6"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; distro packages move independently."
  - "Upstream Mercurial development pace varies; check the wiki for current maintainer guidance before standardising."
spec:
  interface: "cli"
  install_methods: ["apt", "dnf", "homebrew", "winget", "pip"]
  primary_workflows: ["version_control", "changeset_history", "branching_and_bookmarks", "extension_hooks"]
  config_files: ["~/.hgrc", ".hg/hgrc"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Mercurial

## Overview
Mercurial (hg) is a distributed version control system built around a simple model: every repository contains the full changeset history, bookmarks name interesting changesets, and phases track whether changes are draft or published. It is implemented in Python with performance-critical paths optimised, and its extension API influenced a generation of VCS tooling.

## When to use
- You maintain or study Mercurial-history repositories, migrations, or tools built on the hg changeset model.
- You need fast local history, bookmarks, and phase-aware publishing in a scriptable DVCS.

## When to avoid
- Your team and hosting (PRs, CI, hiring) standardise on Git; choose Git for ecosystem reasons.
- You need GitHub/GitLab hosted workflows that assume Git remotes.

## Installation and setup
Install Mercurial from your package manager:
```bash
sudo apt install mercurial
hg --version
```

## Configuration and usage
Identity is set in `~/.hgrc`; a minimal personal config:
```bash
# ~/.hgrc
[ui]
username = Ada Lovelace <ada@example.com>
# then: hg init demo && cd demo && hg commit -m start
```

## Limitations and trade-offs
- Hosting, PR tooling, and hiring all assume Git today; Mercurial is the choice for hg-native or legacy repos.
- Extensions can change core behaviour; pin extension versions per team.
- Some concepts (phases, bookmarks) need explanation to Git-trained contributors.

## Security and trust
- Hooks and extensions in `.hg/hgrc` run on clone operations; review config in untrusted repositories.
- Verify remotes over SSH/HTTPS as usual; hg transfers history to whatever endpoint you configure.

## Version notes
- Exact latest stable release was not pinned for this record; check mercurial-scm.org for the current release.
- Mercurial is GPL-2.0-or-later licensed per the project's licence terms.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Mercurial site and licence terms | mercurial-scm.org | 2026-12-11 |
| `ev-002` | Official Mercurial wiki | wiki.mercurial-scm.org | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; distro packages move independently. Upstream Mercurial development pace varies; check the wiki for current maintainer guidance before standardising.
