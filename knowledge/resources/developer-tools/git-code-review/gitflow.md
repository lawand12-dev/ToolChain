---
schema_version: "2.0.0"
id: "tech:gitflow"
record_revision: 2
kind: "developer_tool"
name: "git-flow"
aliases: ["gitflow AVH", "git-flow AVH edition"]
summary: "Git extension implementing the Gitflow branching model with feature, release, and hotfix workflows as git flow subcommands over a local repository graph."
primary_category: "developer-tools"
subcategory: "git-code-review"
tags: ["git", "cli-first", "terminal", "local-first", "open-source"]
maintainer:
  name: "Peter van der Does"
  type: "individual"
  url: "https://petervanderdoes.github.io/gitflow-avh/"
external_ids:
  github_repo: "petervanderdoes/gitflow-avh"
links:
  official_site: "https://petervanderdoes.github.io/gitflow-avh/"
  documentation: "https://github.com/petervanderdoes/gitflow-avh/blob/HEAD/README.md"
  repository: "https://github.com/petervanderdoes/gitflow-avh"
license:
  spdx: "BSD-2-Clause"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Open-source AVH fork with layered licence files; no single SPDX identifier covers the whole extension."
  status: "unknown"
platforms: ["linux", "macos", "windows"]
languages: ["Shell"]
software_status:
  state: "active"
  note: "Maintained AVH fork of the original git-flow scripts, implementing the Gitflow branching model as git subcommands."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.12.3"
  tracked_majors:
    - major: '1'
      status: current
      released_at: "2016-08-13"
fit:
  use_when:
    - {statement: "Your team releases on a schedule and wants named feature, release, and hotfix branches enforced by git flow commands.", evidence_ids: ["ev-002"]}
    - {statement: "You want the long-lived main and develop branch model scripted instead of hand-rolling branch creation and tagging.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You ship continuously from trunk; Gitflow's develop and release branches add process overhead as trunk-based tools show.", evidence_ids: ["ev-002"]}
    - {statement: "You need a TUI or GUI for Git operations; git-flow is a CLI extension layered on plain git commands.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Structured release branching with scripted lifecycle commands, traded against long-lived branches and process overhead for continuous delivery.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:git", relation: "works_with", conditions: "git-flow installs as git subcommands that operate on a local Git repository; Git is the required substrate for every workflow.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:bash", relation: "requires", conditions: "git-flow AVH Edition is implemented as shell scripts that install git flow subcommands.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:github-actions", relation: "works_with", conditions: "git-flow branch operations can be scripted in GitHub Actions workflows that manage a repository's branches.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process"]
  trust_notes: "git-flow scripts run with your Git credentials and can create, merge, and tag branches and remotes; review the installed scripts and confirm branch targets before finish and publish commands."
evidence:
  - {id: "ev-001", claim: "The official petervanderdoes/gitflow-avh repository publishes the AVH git-flow fork with a layered LICENSE file covering the fork, the original git-flow, and bundled shFlags.", source_url: "https://github.com/petervanderdoes/gitflow-avh", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official gitflow AVH site documents feature, release, and hotfix workflows built on main and develop branches.", source_url: "https://petervanderdoes.github.io/gitflow-avh/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official petervanderdoes/gitflow-avh release 1.12.3 confirms gitflow-avh version 1.12.3.", "source_url": "https://github.com/petervanderdoes/gitflow-avh/releases/tag/1.12.3", "source_tier": "tier1_official_primary", "version_scope": "1.12.3", "observed_at": "2026-12-15"}
  - {"id": "ev-004", "claim": "Official petervanderdoes/gitflow-avh LICENSE file includes BSD 2-Clause redistribution terms for the AVH edition changes.", "source_url": "https://raw.githubusercontent.com/petervanderdoes/gitflow-avh/HEAD/LICENSE", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-15"}
  - {"id": "ev-005", "claim": "Official pricing page states: License terms: git-flow (AVH Edition) is published under the FreeBSD License; no price stated. (accessed 2026-12-12).", "source_url": "https://github.com/petervanderdoes/gitflow-avh", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: "ev-006"
    claim: "Official petervanderdoes/gitflow-avh releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/petervanderdoes/gitflow-avh/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check the gitflow AVH site before citing one."
  - "Licence terms are layered across the AVH fork, original git-flow, and bundled shFlags; no single SPDX identifier is pinned here."
spec:
  interface: "cli"
  install_methods: ["source_build"]
  primary_workflows: ["feature_branch_workflow", "release_branch_management", "hotfix_branch_workflow", "gitflow_branch_lifecycle"]
  config_files: []
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# git-flow

## Overview
git-flow (the AVH edition) is a collection of Git extensions that implement the Gitflow branching model. It adds `git flow` subcommands for feature, release, and hotfix branches organised around the long-lived `main` and `develop` branches, handling branch creation, publishing, finishing, merging, and version tags. The AVH fork maintained by Peter van der Does supersedes the original git-flow scripts and is installed as shell scripts on `PATH`.

## When to use
- Your team releases on a schedule and wants named feature, release, and hotfix branches enforced by git flow commands.
- You want the long-lived main and develop branch model scripted instead of hand-rolling branch creation and tagging.

## When to avoid
- You ship continuously from trunk; Gitflow's develop and release branches add process overhead as trunk-based tools show.
- You need a TUI or GUI for Git operations; git-flow is a CLI extension layered on plain git commands.

## Installation and setup
Install git-flow from source with the documented make target:
```bash
git clone https://github.com/petervanderdoes/gitflow-avh.git
cd gitflow-avh && sudo make install
git flow version
```

## Configuration and usage
Initialise Gitflow once per repository, then drive branches through the lifecycle subcommands:
```bash
git flow init
git flow feature start my-feature
git flow feature finish my-feature
```

## Limitations and trade-offs
- The Gitflow model imposes long-lived develop and release branches, which suits scheduled releases but fights continuous delivery.
- Shell-script implementation means behaviour depends on your Git version and shell environment across platforms.
- Layered licence files (fork, original git-flow, bundled shFlags) complicate redistribution compared with a single-licence tool.

## Security and trust
- `git flow` publish and finish commands push, merge, and tag with your credentials; confirm remote and branch targets first.
- Installing from source runs make targets locally; install official releases and review scripts before using them on production repositories.

## Version notes
- Exact latest stable release was not pinned for this record; check petervanderdoes.github.io/gitflow-avh or GitHub releases.
- No single SPDX identifier is pinned here because the AVH fork carries layered licence terms for its components.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | git-flow AVH repository and layered licence | github.com | 2026-12-11 |
| `ev-002` | Official gitflow AVH site | petervanderdoes.github.io | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check the gitflow AVH site before citing one. Licence terms are layered across the AVH fork, original git-flow, and bundled shFlags; no single SPDX identifier is pinned here.
