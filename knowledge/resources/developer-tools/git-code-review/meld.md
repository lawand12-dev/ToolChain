---
schema_version: "2.0.0"
id: "tech:meld"
record_revision: 2
kind: "developer_tool"
name: "Meld"
aliases: ["Meld diff merge tool"]
summary: "Visual diff and merge tool for comparing files, directories, and version-controlled projects with two- and three-way comparison and conflict handling."
primary_category: "developer-tools"
subcategory: "git-code-review"
tags: ["open-source", "git", "desktop", "local-first", "gpl", "code-review"]
maintainer:
  name: "Meld contributors"
  type: "community"
  url: "https://meldmerge.org/"
external_ids:
  github_repo: "GNOME/meld"
links:
  official_site: "https://meldmerge.org/"
  documentation: "https://meldmerge.org/help/introduction.html"
  repository: "https://gitlab.gnome.org/GNOME/meld"
  changelog: "https://gitlab.gnome.org/GNOME/meld/-/releases"
license:
  spdx: "GPL-2.0-or-later"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "GPL-2.0-or-later open-source software, except as noted on the official site."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "windows"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Canonical development is on GNOME GitLab; the GitHub repository is a read-only mirror."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.24.1"
  tracked_majors: [{"major": "3", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You need to compare files or directories side by side and resolve differences, including three-way merges with a base version.", evidence_ids: ["ev-001"]}
    - {statement: "You review changes from a version-controlled project and want a GUI diff or merge tool integrated with tools such as git mergetool.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a terminal, scriptable diff pager for a TTY or CI workflow; a GUI comparison window does not fit that surface.", evidence_ids: ["ev-001"]}
    - {statement: "You require officially supported macOS builds; the official site says macOS support is not yet official and points to semi-official builds.", evidence_ids: ["ev-001"]}
  tradeoffs:
    - {statement: "Clear two- and three-way visual comparison and merge handling, traded against a desktop GUI instead of a terminal-native workflow.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:git", relation: "works_with", conditions: "Meld supports Git among other version-control systems and integrates with tools such as git mergetool for merge review.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:delta", relation: "alternative_to", conditions: "Both present differences between revisions; Meld is a GUI file, folder, and three-way merge tool, delta is a terminal diff pager.", status: "verified", evidence_ids: ["ev-001"]}
  - {target_id: "tech:gitui", relation: "alternative_to", conditions: "Both support reviewing Git changes; Meld is a mouse-driven GUI for file and merge comparison, gitui is a keyboard-driven terminal UI for Git.", status: "verified", evidence_ids: ["ev-001", "ev-002"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process"]
  trust_notes: "Meld edits and merges local files and can invoke version-control operations with your credentials; confirm the target repository and files before committing merged results."
evidence:
  - {id: "ev-001", claim: "The official Meld site presents Meld as a visual diff and merge tool for files, directories, and version-controlled projects, and lists its licence as GPLv2 or later.", source_url: "https://meldmerge.org/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official Meld help introduction describes Meld as a tool for comparing files and directories and resolving differences between them, including changes from version control.", source_url: "https://meldmerge.org/help/introduction.html", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 3.24.1 confirmed via GNOME GitLab releases page top entry: meld 3.24.1, released 2026-10-05 (via Context scrape; GitLab blocks curl). (accessed 2026-12-12).", "source_url": "https://gitlab.gnome.org/GNOME/meld/-/releases/3.24.1", "source_tier": "tier1_official_primary", "version_scope": "3.24.1", "observed_at": "2026-12-12"}
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check meldmerge.org or GNOME GitLab releases before citing one."
  - "macOS build status was not pinned here; the official site describes macOS support as not yet official, with semi-official builds available separately."
spec:
  interface: "gui"
  install_methods: ["installer", "flatpak", "source_build"]
  primary_workflows: ["file_comparison", "directory_comparison", "three_way_merge", "version_control_diff_review"]
  config_files: []
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# Meld

## Overview
Meld is a visual diff and merge tool for comparing files, directories, and version-controlled projects. It provides two- and three-way comparison of files and directories, live updates while editing, navigation between change blocks, simple filtering of irrelevant differences, and three-way merge assistance with conflict handling and a base-version display. It also integrates with version-control tooling such as `git mergetool`.

## When to use
- You need to compare files or directories side by side and resolve differences, including three-way merges with a base version.
- You review changes from a version-controlled project and want a GUI diff or merge tool integrated with tools such as git mergetool.

## When to avoid
- You need a terminal, scriptable diff pager for a TTY or CI workflow; a GUI comparison window does not fit that surface.
- You require officially supported macOS builds; the official site says macOS support is not yet official and points to semi-official builds.

## Installation and setup
Install the package for your distribution, the Flathub build, or the Windows installer from meldmerge.org:
```bash
flatpak install flathub org.gnome.meld 2>/dev/null || true
meld --help | head -20
```

## Configuration and usage
Compare files, directories, or a version-controlled working tree from the GUI, or launch Meld as a merge tool:
```bash
meld ~/project-a ~/project-b
git config merge.tool meld
git mergetool
```

## Limitations and trade-offs
- Desktop GUI workflow: not a pager or scriptable diff engine for terminals, pipelines, or CI.
- macOS is not yet officially supported by the project; semi-official builds may lag the Linux and Windows releases.
- Large binary or generated trees are better handled by filtering or ignoring paths than by opening folder comparisons wholesale.

## Security and trust
- Meld writes merged files in place; inspect the result and working-tree status before committing.
- Version-control actions run with your local credentials and hooks; confirm the repository before pushing from Meld.
- Treat files opened from untrusted projects as untrusted content, especially when previewing or executing helpers.

## Version notes
- Exact latest stable release was not pinned for this record; check meldmerge.org or GNOME GitLab releases for the current release.
- Meld is listed on the official site under GPLv2 or later, except as noted there.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Official site: visual diff/merge tool and GPLv2-or-later licence | meldmerge.org | 2026-12-11 |
| `ev-002` | Help introduction: comparing and resolving differences, including version-control changes | meldmerge.org | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check meldmerge.org or GNOME GitLab releases before citing one. macOS build status was not pinned here; the official site describes macOS support as not yet official, with semi-official builds available separately.
