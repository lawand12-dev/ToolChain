---
schema_version: "2.0.0"
id: "resource:electron-forge"
record_revision: 2
kind: "engineering_resource"
name: "Electron Forge"
aliases: ["electron-forge", "@electron-forge/cli"]
summary: "Electron Forge is the official Electron toolkit for scaffolding, building, and publishing cross-platform desktop applications from a starter template."
primary_category: "engineering-resources"
subcategory: "starter-templates"
tags: ["starter-template", "desktop", "cli-first", "typescript", "javascript", "cross-platform"]
maintainer:
  name: "Electron contributors"
  type: "community"
  url: "https://github.com/electron"
external_ids:
  github_repo: "electron/forge"
links:
  official_site: "https://www.electronforge.io/"
  documentation: https://electronforge.io
  repository: "https://github.com/electron/forge"
  changelog: "https://github.com/electron/forge/releases"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source Electron Forge toolkit and templates."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "active"
  note: "Official tool for building and publishing Electron applications, with starter templates and packaging/publishing makers."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "8.0.1"
  tracked_majors:
    - major: '3'
      status: eol
      released_at: '2017-05-17'
    - major: '6'
      status: eol
      released_at: '2022-11-02'
      snapshot_path: "knowledge/versions/resource-electron-forge/6.md"
      migration_url: "https://api.github.com/repos/electron/forge/releases?per_page=100&page=1"
    - major: '7'
      status: unknown
      released_at: '2023-11-15'
    - major: '8'
      status: current
      released_at: '2026-09-29'
fit:
  use_when:
    - {statement: "You start a new Electron desktop app and want an official starter template already wired for packaging and publishing.", evidence_ids: ["ev-002"]}
    - {statement: "You need to build and publish distributable Electron apps for macOS, Windows, and Linux from one project.", evidence_ids: ["ev-001"]}
  avoid_when:
    - {statement: "You need a plain Vite web app; Electron Forge templates are for desktop apps with main/preload/renderer processes.", evidence_ids: ["ev-002"]}
    - {statement: "You chose a native shell such as Tauri; Forge still ships the Electron/Chromium runtime and its size profile.", evidence_ids: ["ev-001"]}
  tradeoffs:
    - {statement: "Scaffolding plus build/publish pipeline in one official toolkit, traded against owning generated template configuration and Electron bundle size.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:electron", relation: "requires", conditions: "Electron Forge scaffolds and builds Electron applications for desktop platforms.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "resource:electron-vite", relation: "alternative_to", conditions: "electron-vite is a Vite plugin with its own Electron templates; Electron Forge is the Electron project's official scaffolding/build/publish toolkit.", status: "verified", evidence_ids: ["ev-002"]}
  - target_id: "tech:electron-builder"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Electron Forge scaffolds, builds, and publishes Electron apps, while electron-builder focuses on packaging and distributing Electron applications."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_write", "outbound_network"]
  trust_notes: "Scaffolding installs template dependencies and packaging may use code-signing credentials; keep signing secrets in CI/environment stores, never in the repo, and review generated config."
evidence:
  - {id: "ev-001", claim: "The official electron/forge repository publishes the MIT-licensed complete tool for building and publishing Electron applications.", source_url: "https://github.com/electron/forge", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official Electron Forge website presents Forge starter templates and the workflow for creating, building, and publishing Electron apps.", source_url: "https://www.electronforge.io/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official electron/forge release v8.0.1 confirms latest stable version 8.0.1.", source_url: "https://github.com/electron/forge/releases/tag/v8.0.1", source_tier: "tier1_official_primary", version_scope: "8.0.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official electron/forge releases page publishes the 8.x release history used for tracked majors."
    source_url: "https://github.com/electron/forge/releases"
    source_tier: "tier1_official_primary"
    version_scope: "8.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official electron/forge LICENSE file states Electron Forge is distributed under the MIT License."
    source_url: "https://github.com/electron/forge/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official electron/forge README.md presents the Electron Forge project."
    source_url: "https://github.com/electron/forge/blob/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable release number was not pinned for this record; pin the Forge and template versions used to scaffold each project."
  - "Exact starter template and maker/publisher list varies by Forge version; confirm against the docs for your pinned version."
spec:
  resource_subtype: "starter_template"
  format: "CLI scaffolding and build/publish toolkit (npx create-electron-app) generating Electron starter templates"
  intended_audience: "Desktop app developers, Electron engineers, release engineers"
  standard_body: "Electron contributors"
---

# Electron Forge
## Overview
Electron Forge is the official toolkit for building and publishing Electron applications. It scaffolds a new Electron app from a starter template, then provides the build, packaging, and publishing pipeline (makers/publishers for installers and updates) so a project can ship cross-platform desktop releases instead of hand-rolling Electron packaging alone.

## When to use
- You start a new Electron desktop app and want an official starter template already wired for packaging and publishing.
- You need to build and publish distributable Electron apps for macOS, Windows, and Linux from one project.

## When to avoid
- You need a plain Vite web app; Electron Forge templates are for desktop apps with main/preload/renderer processes.
- You chose a native shell such as Tauri; Forge still ships the Electron/Chromium runtime and its size profile.

## Installation and setup
Scaffold a project with the official init command, or add Forge to an existing Electron app per the docs:

```bash
npx create-electron-app@latest my-electron-app
cd my-electron-app
npm install
```

Answer the template prompts for your pinned Forge version, then confirm the generated scripts in `package.json`.

## Configuration and usage
Run the app in development and produce packaged installers with the generated Forge scripts:

```bash
npm start
npm run package
npm run make
```

Configure makers, publishers, and code-signing in the generated Forge configuration for your target operating systems; keep renderer code free of Node APIs and expose narrow preload APIs.

## Limitations and trade-offs
- Electron bundles Chromium and Node, so installers are large compared with native shells.
- Generated template/configuration code is yours to maintain; Forge upgrades do not rewrite starter projects automatically.
- Packaging/signing/publishing varies per OS and maker, so release configuration needs platform-specific testing.

## Security and trust
- Never enable unrestricted Node integration in the renderer; keep the preload bridge narrow and typed from day one.
- Store code-signing certificates/passwords and update-publish tokens in CI secret stores, never in the repository.
- Review template dependencies and lockfiles before building distributable installers.

## Version notes
- No numbered latest_stable release is recorded; pin the Forge, template, and Electron versions you scaffolded/packaged with.
- Tooling and templates in the official repository are MIT-licensed.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Electron Forge repository and MIT licence | github.com | 2026-12-11 |
| `ev-002` | Official Electron Forge website and starter workflow | electronforge.io | 2026-12-11 |

**Unknowns:** Latest stable release number was not pinned for this record; pin the Forge and template versions used to scaffold each project. Exact starter template and maker/publisher list varies by Forge version; confirm against the docs for your pinned version.
