---
schema_version: "2.0.0"
id: "tech:codeedit"
record_revision: 2
kind: "developer_tool"
name: "CodeEdit"
aliases: ["CodeEdit for macOS"]
summary: "Native open-source code editor written entirely for macOS, offering syntax highlighting, completion, git integration, terminal, and extensions without Electron."
primary_category: "developer-tools"
subcategory: "ides-editors"
tags: ["open-source", "editor", "desktop", "extensible", "local-first", "git"]
maintainer:
  name: "CodeEdit contributors"
  type: "community"
  url: "https://www.codeedit.app/"
external_ids:
  github_repo: "CodeEditApp/CodeEdit"
links:
  official_site: "https://www.codeedit.app/"
  documentation: "https://github.com/CodeEditApp/CodeEdit/blob/HEAD/README.md"
  repository: "https://github.com/CodeEditApp/CodeEdit"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source software."
  status: "verified"
platforms: ["macos"]
languages: ["Swift"]
software_status:
  state: "active"
  replaced_by: null
  note: "Community-built native macOS editor positioned to supplement Xcode for projects not intended for Apple platforms, rather than replace it."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.3.6"
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2024-03-18"
fit:
  use_when:
    - {statement: "You develop on macOS and want a fast native editor that avoids the Electron footprint of cross-platform editors.", evidence_ids: ["ev-002"]}
    - {statement: "You want syntax highlighting, completion, snippets, terminal, task running, git, and extensions in a Mac-native app.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You work across Windows, Linux, and macOS with one editor setup; CodeEdit is macOS-only, so use VS Code instead.", evidence_ids: ["ev-002"]}
    - {statement: "You need a mature, battle-tested IDE for large Apple-platform projects; Xcode remains the platform-native choice.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Native macOS performance and feel for any language, traded against a single-platform scope and a smaller extension ecosystem than VS Code.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:xcode", relation: "alternative_to", conditions: "CodeEdit explicitly supplements rather than replaces Xcode; it suits non-Apple-platform projects where a lighter native editor fits.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:vscode", relation: "alternative_to", conditions: "Both are extensible code editors; CodeEdit is native Swift for macOS only, VS Code is Electron-based and cross-platform with a larger marketplace.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:electron", relation: "alternative_to", conditions: "CodeEdit avoids the Electron footprint of cross-platform editors as a native macOS app.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process"]
  trust_notes: "CodeEdit extensions and task runners execute locally with your privileges; install only extensions you trust and review workspace tasks before running them."
evidence:
  - {id: "ev-001", claim: "The official CodeEditApp/CodeEdit repository describes a community-built code editor written entirely for macOS, licensed under the MIT licence.", source_url: "https://github.com/CodeEditApp/CodeEdit", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official CodeEdit site describes a lightweight, natively built, open-source macOS code editor that supplements Xcode for non-Apple-platform projects.", source_url: "https://www.codeedit.app/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official CodeEditApp/CodeEdit release v0.3.6 publishes CodeEdit version 0.3.6.", "source_url": "https://github.com/CodeEditApp/CodeEdit/releases/tag/v0.3.6", "source_tier": "tier1_official_primary", "version_scope": "0.3.6", "observed_at": "2026-12-15"}
  - id: "ev-004"
    claim: "Official CodeEditApp/CodeEdit releases page publishes the CodeEdit release history used for tracked majors."
    source_url: "https://github.com/CodeEditApp/CodeEdit/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check the official site before citing one."
  - "Extension and language-tooling maturity trails VS Code; test required extensions on your macOS version before team standardisation."
spec:
  interface: "gui"
  install_methods: ["installer"]
  primary_workflows: ["code_editing", "git_integration", "task_running", "extension_customisation"]
  config_files: []
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: null
---

# CodeEdit

## Overview
CodeEdit is a code editor built by the community, written entirely and unapologetically for macOS in Swift. It provides syntax highlighting, code completion, project find and replace, snippets, an integrated terminal, task running, debugging hooks, git integration, code review, and extensions, aiming at Xcode-like native performance without Electron. The project states it is not meant to replace Xcode, but to supplement it for projects not intended for Apple platforms.

## When to use
- You develop on macOS and want a fast native editor that avoids the Electron footprint of cross-platform editors.
- You want syntax highlighting, completion, snippets, terminal, task running, git, and extensions in a Mac-native app.

## When to avoid
- You work across Windows, Linux, and macOS with one editor setup; CodeEdit is macOS-only, so use VS Code instead.
- You need a mature, battle-tested IDE for large Apple-platform projects; Xcode remains the platform-native choice.

## Installation and setup
Download the macOS build from codeedit.app, then verify it launches:
```bash
# macOS: install the CodeEdit build from codeedit.app, then:
open -a CodeEdit && echo launched
```

## Configuration and usage
Settings and extensions are managed in the app; open a project folder and confirm git detection before enabling tasks:
```bash
git -C ~/code/my-project status --short
open -a CodeEdit ~/code/my-project
```

## Limitations and trade-offs
- macOS-only by design; no Windows or Linux builds for cross-platform teams.
- Extension ecosystem is far smaller than the VS Code marketplace, and some languages rely on external tooling.
- Native-editor polish depends on keeping pace with macOS and Swift toolchain changes.

## Security and trust
- Extensions and workspace tasks run with your macOS user privileges; review them before opening untrusted projects.
- Keep the editor updated from official releases; third-party extension sources should be vetted like any plugin.

## Version notes
- Exact latest stable release was not pinned for this record; check the official site or repository releases.
- CodeEdit is MIT-licensed; the official site lists the current macOS release at download time.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | The official CodeEditApp/CodeEdit repository describes a community-built code editor writt | github.com | 2026-12-11 |
| `ev-002` | The official CodeEdit site describes a lightweight, natively built, open-source macOS code | www.codeedit.app | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check the official site before citing one. Extension and language-tooling maturity trails VS Code; test required extensions on your macOS version before team standardisation.
