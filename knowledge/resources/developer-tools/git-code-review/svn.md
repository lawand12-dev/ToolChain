---
schema_version: "2.0.0"
id: "tech:svn"
record_revision: 2
kind: "developer_tool"
name: "Apache Subversion (SVN)"
aliases: ["SVN", "Subversion"]
summary: "Centralised version control system from the Apache Software Foundation with a single-server repository model, directory versioning, and mature tooling for legacy repositories."
primary_category: "developer-tools"
subcategory: "git-code-review"
tags: ["open-source", "git", "cli-first", "local-first", "extensible"]
maintainer:
  name: "Apache Software Foundation"
  type: "foundation"
  url: "https://subversion.apache.org"
links:
  official_site: "https://subversion.apache.org/"
  documentation: "https://svnbook.red-bean.com/"
  repository: "https://svn.apache.org/repos/asf/subversion"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 licensed open-source version control system."
  status: "verified"
platforms: ["linux", "macos", "windows"]
languages: ["C"]
software_status:
  state: "active"
  note: "Mature centralised VCS; new projects default to Git, but SVN remains common in legacy and some enterprise/game/binary repos."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.15.0"
  tracked_majors: [{"major": "1", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You maintain SVN repositories, migrate from SVN, or integrate tools that still expect svn working copies.", evidence_ids: ["ev-002"]}
    - {statement: "You need sparse checkouts and centralised access control for very large trees with binary assets.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You are starting a new project; Git's distributed model and hosting ecosystem are the default.", evidence_ids: ["ev-002"]}
    - {statement: "You need offline distributed branching, PR hosting, or modern CI integrations built around Git.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Proven centralised model with sparse checkouts for huge trees, traded against no offline distributed history like Git.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:git", relation: "alternative_to", conditions: "Both are version control systems; SVN is centralised with a single server repository, Git is distributed with full local history.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:mercurial", relation: "alternative_to", conditions: "Both are established VCS options; SVN is centralised, Mercurial is a distributed changeset-based DVCS.", status: "verified", evidence_ids: ["ev-002"]}
  - target_id: "tech:perforce"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Subversion and Perforce Helix Core are both centralised version control systems; Subversion is Apache-licensed open source while Perforce is proprietary."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  permissions_required: ["workspace_filesystem", "network_remote_access"]
  trust_notes: "SVN hooks and externals definition files in repositories can trigger behaviour on update; review repository config and externals before updating untrusted trees."
evidence:
  - {id: "ev-001", claim: "The Apache Subversion project site presents Subversion as Apache-2.0 licensed open-source software from the Apache Software Foundation.", source_url: "https://subversion.apache.org/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official SVN Book documentation covers branching, sparse checkouts, repository administration, and migration workflows.", source_url: "https://svnbook.red-bean.com/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 1.15.0 confirmed via Official Apache Subversion download page: 'The latest and recommended release of Apache Subversion is: 1.15.0' (Recommended Release Apache Subversion 1.15.0). (accessed 2026-12-12).", "source_url": "https://subversion.apache.org/download.cgi", "source_tier": "tier1_official_primary", "version_scope": "1.15.0", "observed_at": "2026-12-12"}
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; distro packages move independently."
  - "Hosting and enterprise SVN server terms vary by vendor and were not verified for this record."
spec:
  interface: "cli"
  install_methods: ["apt", "dnf", "homebrew", "winget"]
  primary_workflows: ["version_control", "centralised_repository", "sparse_checkouts", "branching_and_merging"]
  config_files: ["~/.subversion/config", "~/.subversion/servers"]
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: false
---

# Apache Subversion (SVN)

## Overview
Apache Subversion (SVN) is a centralised version control system from the Apache Software Foundation: one repository on a server holds the versioned tree, and working copies checkout subsets of it. It versions directories, supports sparse checkouts for huge trees, and remains entrenched in legacy enterprise, game-asset, and vendor repositories even as new projects choose Git.

## When to use
- You maintain SVN repositories, migrate from SVN, or integrate tools that still expect svn working copies.
- You need sparse checkouts and centralised access control for very large trees with binary assets.

## When to avoid
- You are starting a new project; Git's distributed model and hosting ecosystem are the default.
- You need offline distributed branching, PR hosting, or modern CI integrations built around Git.

## Installation and setup
Install Subversion from your package manager:
```bash
sudo apt install subversion
svn --version
```

## Configuration and usage
The everyday loop is checkout, edit, update, commit — against a central repository:
```bash
svn checkout https://svn.example.com/repos/app/trunk app
cd app && svn update
svn commit -m "describe change"
```

## Limitations and trade-offs
- Every commit needs the server; there is no offline equivalent of Git's local commits and branches.
- Branching copies the tree conceptually cheap but workflow-wise heavier than Git branches.
- Modern hosting, PR review, and hiring tooling assume Git; SVN is now a maintenance/migration choice.

## Security and trust
- Repository hooks run server-side; client-side `svn:externals` can pull unexpected trees on update — review them in untrusted repos.
- Use SSH/HTTPS with certificate checking for repository access; credentials may be cached in `~/.subversion/auth`.

## Version notes
- Exact latest stable release was not pinned for this record; check subversion.apache.org for the current release.
- Subversion is Apache-2.0 licensed per the Apache Software Foundation project terms.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Apache Subversion site and licence | subversion.apache.org | 2026-12-11 |
| `ev-002` | Official SVN Book documentation | svnbook.red-bean.com | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; distro packages move independently. Hosting and enterprise SVN server terms vary by vendor and were not verified for this record.
