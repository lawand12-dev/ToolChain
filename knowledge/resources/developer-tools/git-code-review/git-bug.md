---
schema_version: "2.0.0"
id: "tech:git-bug"
record_revision: 2
kind: "developer_tool"
name: "git-bug"
aliases: ["git-bug distributed bug tracker"]
summary: "Distributed bug tracker embedded in a Git repository, storing issues and comments as Git objects that sync and merge with code without a hosted service."
primary_category: "developer-tools"
subcategory: "git-code-review"
tags: ["git", "cli-first", "terminal", "local-first", "open-source"]
maintainer:
  name: "git-bug contributors"
  type: "community"
  url: "https://git-bug.io/"
external_ids:
  github_repo: "git-bug/git-bug"
links:
  official_site: "https://git-bug.io/"
  documentation: "https://github.com/git-bug/git-bug/blob/HEAD/README.md"
  repository: "https://github.com/git-bug/git-bug"
license:
  spdx: "GPL-3.0"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Open-source project; no single SPDX identifier is pinned here."
  status: "unknown"
platforms: ["linux", "macos", "windows"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "CLI bug tracker that stores issues inside the Git repository itself, designed for offline, distributed workflows."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.12.0"
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2018-08-12"
fit:
  use_when:
    - {statement: "You want issues versioned with your code, available offline, and synced over ordinary git remotes instead of a vendor tracker.", evidence_ids: ["ev-002"]}
    - {statement: "You work in disconnected or self-hosted environments where a hosted issue tracker is unavailable or unwanted.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your team needs hosted web UX, permissions, and notifications out of the box; a conventional hosted tracker fits better.", evidence_ids: ["ev-002"]}
    - {statement: "You cannot adopt a Git-native issue format; git-bug issues live as Git objects managed through its CLI.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Issues travel, merge, and archive with the repository and work offline, traded against CLI-first UX and a niche Git-native data model.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:git", relation: "works_with", conditions: "git-bug stores issues as Git objects inside a repository and synchronises them over normal Git remotes; Git is the required substrate.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:notion", relation: "alternative_to", conditions: "Both can organise project work items; git-bug stores bugs as Git objects offline while Notion tracks work in hosted databases.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:openssh", relation: "works_with", conditions: "git-bug synchronises issue objects over ordinary Git remotes, commonly accessed over SSH.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process"]
  trust_notes: "git-bug operates on your repositories with your git credentials; review remotes before pushing issue refs and treat imported issue content as untrusted text."
evidence:
  - {id: "ev-001", claim: "The official git-bug/git-bug repository describes git-bug as a distributed bug tracker embedded in a Git repository.", source_url: "https://github.com/git-bug/git-bug", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official git-bug site documents storing issues and comments in Git so they can be used offline and synchronised with remotes.", source_url: "https://git-bug.io/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"Official git-bug/git-bug release v0.12.0 confirms latest stable version 0.12.0.","source_url":"https://github.com/git-bug/git-bug/releases/tag/v0.12.0","source_tier":"tier1_official_primary","version_scope":"0.12.0","observed_at":"2026-12-15"}
  - {"id": "ev-004", "claim": "Official pricing page states: License section: project released under GPLv3 or later (logo separately CC BY 4.0); no price stated. (accessed 2026-12-12).", "source_url": "https://github.com/git-bug/git-bug", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-005
    claim: 'Official git-bug/git-bug releases page publishes the 0.x release history used for tracked majors.'
    source_url: https://github.com/git-bug/git-bug/releases
    source_tier: tier1_official_primary
    version_scope: 0.x
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check the official site before citing one."
  - "No single SPDX identifier is pinned here; check the repository licence files before redistributing builds."
spec:
  interface: "cli"
  install_methods: ["binary_release", "source_build"]
  primary_workflows: ["distributed_issue_tracking", "offline_bug_management", "git_embedded_issues", "remote_issue_sync"]
  config_files: []
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# git-bug

## Overview
git-bug is a bug tracker embedded in a Git repository. Instead of a server database, issues, comments, and labels are stored as Git objects, so they inherit Git's offline operation, history, merging, and remoting. It exposes a command-line interface for creating and managing bugs and a bridge model for interacting with external trackers, suiting distributed and self-hosted workflows where code and issues should travel together.

## When to use
- You want issues versioned with your code, available offline, and synced over ordinary git remotes instead of a vendor tracker.
- You work in disconnected or self-hosted environments where a hosted issue tracker is unavailable or unwanted.

## When to avoid
- Your team needs hosted web UX, permissions, and notifications out of the box; a conventional hosted tracker fits better.
- You cannot adopt a Git-native issue format; git-bug issues live as Git objects managed through its CLI.

## Installation and setup
Download the release binary for your platform from git-bug.io, then check the CLI:
```bash
git bug --help | head -20
```

## Configuration and usage
Initialise git-bug inside a repository, then create an issue in the git-bug namespace:
```bash
git bug init 2>/dev/null || true
git bug add "Example issue" -m "Reproduce locally before triage"
```

## Limitations and trade-offs
- CLI-first experience; teams expecting hosted dashboards, fine-grained permissions, and notifications must add their own tooling.
- Issue data model is Git-native, which requires contributors to understand that issues are repository objects.
- External-tracker bridges and import behaviour need testing per migration; not every hosted workflow maps cleanly.

## Security and trust
- Issue operations push and pull Git refs with your credentials; confirm remotes before syncing.
- Imported or bridged issue content is untrusted text; avoid rendering it in unsafe contexts.

## Version notes
- Exact latest stable release was not pinned for this record; check the official site or repository releases.
- No single SPDX identifier is pinned here; check git-bug.io and the repository for current releases and licence terms.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | The official git-bug/git-bug repository describes git-bug as a distributed bug tracker emb | github.com | 2026-12-11 |
| `ev-002` | The official git-bug site documents storing issues and comments in Git so they can be used | git-bug.io | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check the official site before citing one. No single SPDX identifier is pinned here; check the repository licence files before redistributing builds.
