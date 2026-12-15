---
schema_version: "2.0.0"
id: "resource:electron-vite"
record_revision: 2
kind: "engineering_resource"
name: "electron-vite template"
aliases: ["electron-vite", "@quick-start/electron"]
summary: "Electron-Vite provides Vite integration and starter templates for building Electron desktop apps with Vue, React, or vanilla frontends."
primary_category: "engineering-resources"
subcategory: "starter-templates"
tags: ["starter-template", "desktop", "vite", "typescript", "javascript", "vue", "react"]
maintainer:
  name: "Electron-Vite contributors"
  type: "community"
  url: "https://github.com/electron-vite"
external_ids:
  github_repo: "electron-vite/electron-vite"
links:
  official_site: "https://electron-vite.github.io/"
  documentation: "https://electron-vite.github.io/guide/templates.html"
  repository: "https://github.com/electron-vite/electron-vite"
  changelog: "https://github.com/electron-vite/electron-vite/releases"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source Electron-Vite tooling and templates."
  status: "verified"
platforms: ["linux", "macos", "windows"]
languages: ["TypeScript", "JavaScript", "Vue"]
software_status:
  state: "active"
  note: "Recommended Vite-based Electron tooling with out-of-the-box templates for Vue, React, and vanilla stacks."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: 6.0.0
  tracked_majors: [{major: "6", status: "current", released_at: null}]
fit:
  use_when:
    - {statement: "You build an Electron app and want Vite dev/build integration with main, preload, and renderer processes pre-wired.", evidence_ids: ["ev-002"]}
    - {statement: "You want a maintained Vue, React, or vanilla Electron starter instead of hand-wiring webpack-style configs.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You chose Tauri or a native shell; Electron templates still ship a Chromium runtime and its size profile.", evidence_ids: ["ev-002"]}
    - {statement: "You need a plain Vite web app; the Electron main/preload scaffolding is unnecessary overhead.", evidence_ids: ["ev-001"]}
  tradeoffs:
    - {statement: "Fast Vite iteration inside Electron with sensible templates, traded against Electron bundle size and process-model complexity.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:electron", relation: "requires", conditions: "electron-vite templates scaffold Electron applications with main, preload, and renderer processes.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:vite", relation: "requires", conditions: "electron-vite builds on Vite for development serving and production bundling of the renderer.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:react", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "Electron-Vite templates include React variants alongside Vue and vanilla starters.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_write"]
  trust_notes: "Generated Electron apps run local Node code in the main process; keep nodeIntegration off and isolate preload APIs from day one."
evidence:
  - {id: "ev-001", claim: "The official electron-vite/electron-vite repository publishes the Electron-Vite Vite plugin and related tooling under the MIT licence.", source_url: "https://github.com/electron-vite/electron-vite", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Electron-Vite templates documentation describes out-of-the-box templates that can be cloned locally for a quick start, including Vue and React variants.", source_url: "https://electron-vite.github.io/guide/templates.html", source_tier: "tier1_official_primary", version_scope: "current docs", observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official alex8088/electron-vite release v6.0.0 confirms electron-vite version 6.0.0."
    source_url: "https://github.com/alex8088/electron-vite/releases/tag/v6.0.0"
    source_tier: "tier1_official_primary"
    version_scope: "6.0.0"
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable release number and exact template list were not pinned for this record on 2026-12-11; confirm against the templates page for your version."
spec:
  resource_subtype: "starter_template"
  format: "Vite plugin and starter templates (Vue/React/vanilla) for Electron main, preload, and renderer processes"
  intended_audience: "Desktop app developers, Electron and Vite engineers"
  standard_body: "Electron-Vite contributors"
---

# electron-vite template
## Overview
electron-vite turns a Vite app into an Electron app. It provides a Vite plugin that wires the Electron main process, preload script, and renderer together with fast HMR, plus out-of-the-box starter templates for Vue, React, and vanilla TypeScript/JavaScript. The templates page documents cloning a template locally for a quick start rather than hand-configuring three separate Vite builds.

## When to use
- You build an Electron app and want Vite dev/build integration with main, preload, and renderer processes pre-wired.
- You want a maintained Vue, React, or vanilla Electron starter instead of hand-wiring webpack-style configs.

## When to avoid
- You chose Tauri or a native shell; Electron templates still ship a Chromium runtime and its size profile.
- You need a plain Vite web app; the Electron main/preload scaffolding is unnecessary overhead.

## Installation and setup
Scaffold a project with the official quick-start generator, or clone a template from the templates page:

```bash
npm create @quick-start/electron@latest
# choose your framework (vue / react / vanilla) when prompted
```

## Configuration and usage
Install dependencies and run the dev script from the generated `package.json`; electron-vite starts Vite for the renderer and launches Electron with the main-process build:

```bash
cd <your-app>
npm install
npm run dev
```

Keep renderer code free of Node APIs and expose only narrow, typed APIs through the preload script; that boundary is the template's core security convention.

## Limitations and trade-offs
- Electron ships Chromium and Node, so installers are large compared with Tauri or native shells.
- Three-process wiring (main/preload/renderer) is more moving parts to debug than a single-process web app.
- Generated templates diverge from upstream quickly; pin versions and budget manual upgrades.

## Security and trust
- Never enable `nodeIntegration` in the renderer or expose raw `ipcRenderer`/`fs` to web content.
- Review template dependencies and lockfiles before building distributable installers.

## Version notes
- No numbered latest_stable release is recorded; pin the electron-vite and template versions you scaffolded with.
- Tooling and templates in the official repository are MIT-licensed.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official electron-vite repository and MIT licence | github.com | 2026-12-11 |
| `ev-002` | Official electron-vite templates documentation | electron-vite.github.io | 2026-12-11 |

**Unknowns:** Latest stable release number and exact template list were not pinned for this record on 2026-12-11; confirm against the templates page for your version.
