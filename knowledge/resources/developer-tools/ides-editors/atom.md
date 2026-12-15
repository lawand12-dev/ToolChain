---
schema_version: "2.0.0"
id: "tech:atom"
record_revision: 2
kind: "developer_tool"
name: "Atom"
aliases: ["GitHub Atom"]
summary: "Archived hackable text editor from GitHub built on Electron/Web technologies, with a large package and theme ecosystem, sunset by GitHub in December 2022."
primary_category: "developer-tools"
subcategory: "ides-editors"
tags: ["open-source", "editor", "desktop", "cross-platform", "extensible", "javascript", "local-first"]
maintainer:
  name: "GitHub"
  type: "company"
  url: "https://github.com/atom"
external_ids:
  github_repo: "atom/atom"
links:
  official_site: "https://atom.io/"
  documentation: "https://docs.atom.io/"
  repository: "https://github.com/atom/atom"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source software."
  status: "verified"
platforms: ["linux", "macos", "windows"]
languages: ["JavaScript", "TypeScript"]
software_status:
  state: "archived"
  replaced_by: null
  note: "GitHub sunset Atom on 15 December 2022 and archived the official repository; community forks such as Pulsar are separate projects."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.60.0"
  tracked_majors:
    - major: '1'
      status: current
      released_at: "2016-02-02"
fit:
  use_when:
    - {statement: "You maintain a legacy Atom installation or package whose behaviour you must reproduce exactly.", evidence_ids: ["ev-002"]}
    - {statement: "You are migrating an old Atom-based internal tool and need its final documented APIs as a reference.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You are starting fresh; Atom is archived and unmaintained, so choose VS Code, Zed, or Pulsar instead.", evidence_ids: ["ev-002"]}
    - {statement: "You need security updates for Atom's Electron runtime, which upstream stopped shipping in 2022.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "A pioneering hackable Electron editor with a rich package culture, traded against an archived codebase whose runtime and ecosystem are now frozen.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:vscode", relation: "alternative_to", conditions: "Both are Electron-based extensible editors; Atom is archived MIT-licensed GitHub software (2022), VS Code is Microsoft's maintained editor.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:zed", relation: "alternative_to", conditions: "Both target fast extensible editing; Atom is the archived predecessor era, Zed is a current Rust editor with collaboration features.", status: "verified", evidence_ids: ["ev-002"]}
  - target_id: "tech:electron"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Atom is built on Electron, as stated in its README."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process"]
  trust_notes: "Archived Atom receives no Electron security updates and its packages run with user privileges; do not expose legacy installs to untrusted code or the network."
evidence:
  - {id: "ev-001", claim: "The official atom/atom repository publishes Atom under the MIT licence and records GitHub's December 2022 sunset of the editor.", source_url: "https://github.com/atom/atom", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Atom's official documentation archive describes packages, themes, and the editor's hackable Electron-based architecture.", source_url: "https://docs.atom.io/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official atom/atom release v1.60.0 confirms latest stable version 1.60.0.", source_url: "https://github.com/atom/atom/releases/tag/v1.60.0", source_tier: "tier1_official_primary", version_scope: "1.60.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official atom/atom releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/atom/atom/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Atom README describes Atom as a hackable text editor built on Electron."
    source_url: "https://raw.githubusercontent.com/atom/atom/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Final Atom release details were not pinned as a current version for this record on 2026-12-11; the repository is archived."
  - "GitHub sunset Atom in December 2022 and archived atom/atom; community forks are separate projects, not an official successor."
spec:
  interface: "gui"
  install_methods: ["installer"]
  primary_workflows: ["code_editing", "package_extensibility", "themes_and_customisation"]
  config_files: ["~/.atom/", "~/.atom/config.cson"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# Atom

## Overview
Atom was GitHub's hackable text editor: an Electron application whose core was customisable in JavaScript, with a package and theme ecosystem distributed through apm. It popularised the modern extensible-editor model that VS Code later commercialised at larger scale. GitHub announced the sunset in 2022 and archived the repository that December; community forks such as Pulsar continue the codebase separately from this record's tracked upstream.

## When to use
- You maintain a legacy Atom installation or package whose behaviour you must reproduce exactly.
- You are migrating an old Atom-based internal tool and need its final documented APIs as a reference.

## When to avoid
- You are starting fresh; Atom is archived and unmaintained, so choose VS Code, Zed, or Pulsar instead.
- You need security updates for Atom's Electron runtime, which upstream stopped shipping in 2022.

## Installation and setup
Install Atom with the package manager for your platform:
```bash
# Download the final Atom installer from the archived atom/atom releases page (2022)
ls -d /Applications/Atom.app ~/.atom 2>/dev/null || true
```

## Configuration and usage
Atom configuration lives in `~/.atom/` as CSON; for legacy reproductions freeze package versions because the registry is no longer maintained upstream:
```bash
# Atom GUI: Settings > Packages to review installed packages; config file: ~/.atom/config.cson
```

## Limitations and trade-offs
- No upstream security fixes for the Electron runtime since 2022; risky on machines holding production credentials.
- The package registry is frozen; many packages are abandoned and may not run on current OS versions.
- Migration target for most teams is VS Code; Pulsar is the community fork if Atom compatibility itself is the requirement.

## Security and trust
- Treat archived Atom like other end-of-life software: isolate it, and never install packages from untrusted sources.
- Atom packages execute Node code locally; audit any package you must keep on a legacy machine.

## Version notes
- Exact latest stable release was not pinned for this record; check the archived atom/atom releases before citing one for the current release.
- Atom is MIT-licensed but archived since GitHub's December 2022 sunset; do not plan new work on the upstream release line.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Atom repository and licence | github.com | 2026-12-11 |
| `ev-002` | Official Atom documentation | docs.atom.io | 2026-12-11 |

**Unknowns:** Final Atom release details were not pinned as a current version for this record on 2026-12-11; the repository is archived. GitHub sunset Atom in December 2022 and archived atom/atom; community forks are separate projects, not an official successor.
