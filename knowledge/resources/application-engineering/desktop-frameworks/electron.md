---
schema_version: 2.0.0
id: tech:electron
record_revision: 2
kind: framework
name: Electron
aliases:
  - Electron.js
summary: OpenJS Foundation framework for building cross-platform desktop apps with JavaScript, HTML, and CSS by bundling Chromium and Node.js.
primary_category: application-engineering
subcategory: desktop-frameworks
tags:
  - open-source
  - desktop
  - typescript
  - javascript
  - local-first
maintainer:
  name: OpenJS Foundation
  type: foundation
  url: https://www.electronjs.org
external_ids:
  context7_id: /electron/electron
  github_repo: electron/electron
  npm_package: electron
  purl: pkg:npm/electron
links:
  official_site: https://www.electronjs.org
  documentation: https://www.electronjs.org/docs/latest
  repository: https://github.com/electron/electron
  changelog: https://github.com/electron/electron/releases
  pricing: null
  security_advisories: https://github.com/electron/electron/security/advisories
license:
  spdx: MIT
  status: verified
  evidence_ids:
    - ev-001
pricing:
  model: open_source_free
  summary: MIT-licensed open-source desktop runtime.
  status: verified
  evidence_ids:
    - ev-001
platforms:
  - linux
  - macos
  - windows
languages:
  - TypeScript
  - JavaScript
software_status:
  state: active
  replaced_by: null
  note: Ships rapid Chromium-aligned major releases every 8 weeks with 3 active supported branches.
verification:
  status: verified
  last_verified_at: '2026-12-12'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 45.5.0
  tracked_majors: [{"major": "43", "status": "supported", "released_at": "2026-06-30"}, {"major": "44", "status": "supported", "released_at": "2026-08-25"}, {"major": "45", "status": "current", "released_at": "2026-10-21"}]
  lts: null
fit:
  use_when:
    - statement: You need guaranteed identical Chromium rendering, full Node.js native module access, and mature enterprise desktop packaging.
      evidence_ids:
        - ev-002
    - statement: Your team writes exclusively in TypeScript/JavaScript and wants access to Chrome DevTools and WebGPU/WebCodecs consistently across OSes.
      evidence_ids:
        - ev-002
  avoid_when:
    - statement: You need sub-10 MB installers or minimal idle memory footprint (use Tauri).
      evidence_ids:
        - ev-002
  tradeoffs:
    - statement: Bundling Chromium and Node.js makes every installer ~80-150 MB and increases baseline RAM consumption.
      evidence_ids:
        - ev-002
relationships:
  - target_id: tech:tauri
    relation: alternative_to
    source_version_range: null
    target_version_range: null
    conditions: Tauri ships smaller binaries using OS WebViews and Rust; Electron bundles Chromium for uniform rendering.
    status: verified
    evidence_ids:
      - ev-002
  - target_id: tech:react
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: Electron desktop UIs are commonly built with React in the renderer process.
    status: verified
    evidence_ids:
      - ev-002
  - target_id: tech:vite
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: Vite dev servers and electron-vite tooling provide fast Electron development reloads.
    status: verified
    evidence_ids:
      - ev-002
  - target_id: tech:types-node
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security:
  execution_model: local_code
  osv_ecosystem: npm
  openssf_scorecard: 6.9
  permissions_required:
    - filesystem_read
    - filesystem_write
    - network_access
  trust_notes: "Always enable contextIsolation: true, sandbox: true, nodeIntegration: false, and Electron Fuses in production builds."
evidence:
  - id: ev-001
    claim: Electron is MIT licensed with release v45.5.0 verified on GitHub.
    source_url: https://github.com/electron/electron/releases
    source_tier: tier1_official_primary
    version_scope: 45.5.0
    observed_at: 2026-12-01
  - id: ev-002
    claim: Official Electron documentation covers multi-process Chromium + Node.js architecture, IPC, and security checklist.
    source_url: https://www.electronjs.org/docs/latest
    source_tier: tier1_official_primary
    version_scope: 45.x
    observed_at: 2026-12-01
  - id: ev-003
    claim: Official site for Electron describes the product, its features, and intended use.
    source_url: https://www.electronjs.org
    source_tier: tier1_official_primary
    version_scope: 45.x
    observed_at: 2026-12-11
  - id: ev-004
    claim: Official repository for Electron contains source code, README, and project documentation.
    source_url: https://github.com/electron/electron
    source_tier: tier1_official_primary
    version_scope: 45.x
    observed_at: 2026-12-11
  - id: ev-005
    claim: "Tracked majors (43, 44, 45) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://www.electronjs.org/docs/latest/tutorial/electron-timelines
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-006
    claim: "Tracked majors (43, 44, 45) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://www.electronjs.org/docs/latest/tutorial/electron-timelines
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:types-node for tech:electron: npm registry dependencies of electron@45.7.0: @types/node ^24.9.0 (source: https://registry.npmjs.org/electron).'
    source_url: https://registry.npmjs.org/electron
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - Code-signing and notarization costs depend on Apple Developer and Windows EV certificate providers.
spec:
  domain: cross-platform desktop
  primary_languages:
    - TypeScript
    - JavaScript
  rendering_or_execution_model: Bundled Chromium renderer processes + Node.js main process
  install_command: npm install -D electron
  routing_model: frontend-framework defined
  deployment_targets:
    - macos
    - windows
    - linux
  built_in_capabilities:
    - ipc
    - auto-updater
    - native-menus
    - crash-reporter
  starter_cli: npm init electron-app@latest
---

# Electron

## Overview
Electron is an MIT-licensed desktop application framework maintained under the OpenJS Foundation that combines Chromium and Node.js into a single runtime. It powers large-scale desktop tools like VS Code, Slack, and Figma's desktop shell.

## When to use
- Complex desktop applications requiring identical Chromium behavior across macOS, Windows, and Linux.
- Teams relying on native Node.js modules, mature auto-update tooling (Electron Forge), and Chrome DevTools debugging.

## When to avoid
- Lightweight tray utilities or local tools where ~100 MB bundles and Chromium memory overhead are unacceptable (consider Tauri).

## Installation and setup
```bash
npm init electron-app@latest my-desktop-app -- --template=vite-typescript
```

## Configuration and usage
```ts
const win = new BrowserWindow({
  width: 1200,
  height: 800,
  webPreferences: {
    contextIsolation: true,
    sandbox: true,
    nodeIntegration: false,
    preload: path.join(__dirname, "preload.js"),
  },
});
```

## Limitations and trade-offs
- Ships full Chromium + Node.js per application, resulting in large download sizes and higher memory usage.
- Requires staying current with Electron major releases every 8 weeks to receive Chromium security fixes.

## Security and trust
- Follow the official Electron Security Checklist: enforce `contextIsolation: true`, `sandbox: true`, `nodeIntegration: false`, strict CSP, and `@electron/fuses` on packaged binaries.

## Version notes
- `v45.5.0` (verified 2026-12-01): active release branch aligned with current Chromium security updates.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MIT license and `v45.5.0` release | GitHub Releases | 2026-12-01 |
| `ev-002` | Multi-process architecture and security checklist | Official Electron docs | 2026-12-01 |
| `ev-003` | Official site | Official site | 2026-12-11 |
| `ev-004` | Official repository | GitHub repository | 2026-12-11 |

**Unknowns:** Code-signing and notarization costs depend on Apple Developer and Windows EV certificate providers.
