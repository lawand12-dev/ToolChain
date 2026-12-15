---
schema_version: "2.0.0"
id: "resource:create-tauri-app"
record_revision: 2
kind: "engineering_resource"
name: "create-tauri-app"
aliases: ["create tauri app", "tauri scaffolding"]
summary: "Official Tauri CLI scaffolding tool that creates new Tauri desktop and mobile application projects with a chosen frontend stack."
primary_category: "engineering-resources"
subcategory: "starter-templates"
tags: ["starter-template", "desktop", "rust", "typescript", "javascript", "cli-first", "cross-platform"]
maintainer:
  name: "Tauri contributors"
  type: "community"
  url: "https://github.com/tauri-apps"
external_ids:
  github_repo: "tauri-apps/create-tauri-app"
links:
  official_site: null
  documentation: "https://v2.tauri.app/start/create-project/"
  repository: "https://github.com/tauri-apps/create-tauri-app"
  changelog: "https://github.com/tauri-apps/create-tauri-app/releases"
license:
  spdx: "Apache-2.0"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Public scaffolding tool from the Tauri project; exact licence expression was not pinned for this record."
  status: "unknown"
platforms: ["linux", "macos", "windows"]
languages: ["Rust", "TypeScript", "JavaScript"]
software_status:
  state: "active"
  note: "Official project generator for Tauri v2 applications across desktop and mobile targets."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: 4.8.1
  tracked_majors:
    - major: "4"
      status: "current"
      released_at: null
fit:
  use_when:
    - {statement: "You start a Tauri desktop or mobile app and want the official Rust backend plus frontend template scaffolded for you.", evidence_ids: ["ev-002"]}
    - {statement: "You compare Tauri frontend options (React, Vue, Svelte, vanilla) from the generator's template choices.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a web-only app with no native shell; a Vite or Next.js starter avoids the Rust toolchain entirely.", evidence_ids: ["ev-002"]}
    - {statement: "You must reproduce an existing project layout exactly; generated structure follows current templates, not your repo.", evidence_ids: ["ev-001"]}
  tradeoffs:
    - {statement: "One command produces a working Tauri v2 skeleton, traded against owning generated Rust and frontend code from that point on.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:tauri", relation: "requires", conditions: "create-tauri-app scaffolds applications for the Tauri framework and its Rust core.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:rust", relation: "works_with", conditions: "Generated projects include a Rust backend compiled by Cargo and the Rust toolchain.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:electron", relation: "alternative_to", conditions: "create-tauri-app scaffolds Tauri applications while Electron scaffolds applications on Chromium and Node.js.", status: "conditional", evidence_ids: ["ev-001"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_write"]
  trust_notes: "Scaffolding writes a new project tree locally; review generated code and dependencies before running it with elevated privileges."
evidence:
  - {id: "ev-001", claim: "The official tauri-apps/create-tauri-app repository publishes the Tauri project scaffolding CLI and its templates.", source_url: "https://github.com/tauri-apps/create-tauri-app", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Tauri documentation describes creating a project with create-tauri-app and choosing a frontend stack.", source_url: "https://v2.tauri.app/start/create-project/", source_tier: "tier1_official_primary", version_scope: "Tauri v2 docs", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"Official tauri-apps/create-tauri-app LICENSE_APACHE-2.0 file states Apache License 2.0 terms for the scaffolding tool.","source_url":"https://raw.githubusercontent.com/tauri-apps/create-tauri-app/dev/LICENSE_APACHE-2.0","source_tier":"tier1_official_primary","version_scope":null,"observed_at":"2026-12-15"}
  - {"id": "ev-004", "claim": "Official pricing page states: Official repository shows Apache-2.0 and MIT licenses found (MIT or MIT/Apache 2.0 where applicable), per official repo page. (accessed 2026-12-12).", "source_url": "https://github.com/tauri-apps/create-tauri-app", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: "ev-005"
    claim: "Official tauri-apps/create-tauri-app release create-tauri-app-v4.8.1 confirms latest stable version 4.8.1."
    source_url: "https://github.com/tauri-apps/create-tauri-app/releases/tag/create-tauri-app-v4.8.1"
    source_tier: "tier1_official_primary"
    version_scope: "4.8.1"
    observed_at: "2026-12-15"
unknowns:
  - "Exact licence expression for the generator and generated templates was not pinned for this record on 2026-12-11; confirm in the repository LICENSE files."
  - "Latest stable release number and template option list were not pinned for this record; check the generator help for your version."
spec:
  resource_subtype: "starter_template"
  format: "Interactive CLI scaffolding generator (npm/cargo) producing Tauri v2 project templates"
  intended_audience: "Desktop and mobile app developers, Rust/TypeScript engineers"
  standard_body: "Tauri contributors"
---

# create-tauri-app
## Overview
create-tauri-app is the official scaffolding CLI for Tauri, the framework for building desktop and mobile applications with a Rust backend and a webview frontend. Running it interactively asks for a project name, package manager, and frontend framework (React, Vue, Svelte, or vanilla TypeScript/JavaScript), then writes a ready-to-run Tauri v2 project with the Rust core, frontend tooling, and platform configuration in place.

## When to use
- You start a Tauri desktop or mobile app and want the official Rust backend plus frontend template scaffolded for you.
- You compare Tauri frontend options (React, Vue, Svelte, vanilla) from the generator's template choices.

## When to avoid
- You need a web-only app with no native shell; a Vite or Next.js starter avoids the Rust toolchain entirely.
- You must reproduce an existing project layout exactly; generated structure follows current templates, not your repo.

## Installation and setup
No installation is needed; scaffold with the npm package (or the Cargo equivalent) per the official docs:

```bash
npm create tauri-app@latest
# answer the prompts: project name, package manager, frontend framework
```

## Configuration and usage
After scaffolding, install dependencies and run the dev command printed by the generator, which starts the Vite frontend and the Rust backend together:

```bash
cd <your-app>
npm install
npm run tauri dev
```

Confirm the exact dev/build commands in the generated `package.json` and `src-tauri/tauri.conf.json` for your pinned template version.

## Limitations and trade-offs
- Generated code is yours to maintain; later template improvements are not applied automatically.
- The Rust toolchain is mandatory even for frontend-heavy apps, which affects CI setup and build times.
- Template choices made at scaffold time (bundler, framework) are costly to reverse without manual migration.

## Security and trust
- Review generated dependencies and lockfiles before first run; scaffolding executes package-manager installs locally.
- Keep Tauri capabilities and permissions in `src-tauri` narrow; the default template is a starting point, not a hardened policy.

## Version notes
- No numbered latest_stable release is recorded; pin the generator version you scaffolded with in your project docs.
- Licence expression was not pinned in this record; verify in the repository LICENSE files before redistributing templates.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official create-tauri-app repository | github.com | 2026-12-11 |
| `ev-002` | Official Tauri create-project documentation | v2.tauri.app | 2026-12-11 |

**Unknowns:** Exact licence expression for the generator and generated templates was not pinned for this record on 2026-12-11; confirm in the repository LICENSE files. Latest stable release number and template option list were not pinned for this record; check the generator help for your version.
