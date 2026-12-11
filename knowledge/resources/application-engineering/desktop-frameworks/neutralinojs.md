---
schema_version: 2.0.0
id: tech:neutralinojs
record_revision: 1
kind: framework
name: Neutralinojs
aliases:
- neutralino
- neu-cli
summary: Lightweight cross-platform desktop framework running web UIs in the OS-native webview (WebKitGTK/WKWebView/WebView2) with a small C++ runtime and IPC extensions.
primary_category: application-engineering
subcategory: desktop-frameworks
tags:
- open-source
- desktop
- javascript
- cli-first
- self-hosted
maintainer:
  name: Neutralinojs Contributors
  type: community
  url: https://neutralino.js.org
external_ids:
  github_repo: neutralinojs/neutralinojs
  npm_package: '@neutralinojs/neu'
  purl: pkg:npm/%40neutralinojs/neu@11.8.0
  context7_id: /neutralinojs/neutralinojs
links:
  official_site: https://neutralino.js.org
  documentation: https://neutralino.js.org/docs/
  repository: https://github.com/neutralinojs/neutralinojs
  changelog: https://github.com/neutralinojs/neutralinojs/releases
  security_advisories: https://github.com/neutralinojs/neutralinojs/security/advisories
license:
  spdx: MIT
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: Core MIT-licensed (bundled libraries carry their own notices, e.g. websocketpp BSD-3-Clause, mbedTLS Apache-2.0).
  status: verified
  evidence_ids:
  - ev-001
platforms:
- linux
- macos
- windows
languages:
- JavaScript
- TypeScript
- C++
software_status:
  state: active
  replaced_by: null
  note: 'Core v6.11.0 verified on GitHub (neutralinojs/neutralinojs) on 2026-12-11; neu CLI is versioned separately (@neutralinojs/neu 11.8.0 on npm). Raw LICENSE/README: core is MIT.'
verification:
  status: verified
  last_verified_at: '2026-12-11'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 6.11.0
  lts: null
  tracked_majors:
  - major: '6'
    status: current
    released_at: null
    eol_at: null
    snapshot_path: null
    migration_url: null
fit:
  use_when:
  - statement: You ship a lightweight desktop utility/internal tool where a few-MB binary and the OS webview are features, not bugs.
    evidence_ids:
    - ev-002
  - statement: Your UI is ordinary HTML/JS (any frontend framework) and your backend logic can live in extensions or child processes in any language.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: Pixel-identical rendering across OSes is a product requirement; use Electron's bundled Chromium instead of three native webviews.
    evidence_ids:
    - ev-002
  - statement: You need deep Node.js APIs inside the desktop shell or a large native plugin ecosystem; Electron/Tauri fit that shape better.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Radically smaller binaries and simpler builds, at the cost of webview-engine variance across OSes and a thinner plugin ecosystem than Electron.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:electron
  relation: alternative_to
  source_version_range: '>=6.0'
  target_version_range: null
  conditions: Electron bundles Chromium+Node (large binaries, consistent rendering); Neutralinojs uses the OS webview for a tiny footprint at the cost of cross-OS rendering variance.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:tauri
  relation: alternative_to
  source_version_range: '>=6.0'
  target_version_range: null
  conditions: Tauri uses the OS webview too but centers on a Rust backend/IPC; Neutralinojs centers on a language-agnostic C++ runtime with extension IPC.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:wails
  relation: alternative_to
  source_version_range: '>=6.0'
  target_version_range: null
  conditions: Wails binds Go backends to webviews; Neutralinojs keeps the backend optional (extensions/child processes in any language).
  status: verified
  evidence_ids:
  - ev-002
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
  - workspace_read_write
  - os_webview_process
  trust_notes: 'The webview UI is local code with access to Neutralino APIs/filesystem via the runtime: serve only bundled content, validate all IPC inputs, and never load remote pages in the app window.'
evidence:
- id: ev-001
  claim: Neutralinojs core v6.11.0 is published on GitHub (neutralinojs/neutralinojs); README/LICENSE state the core is MIT (GitHub API reports NOASSERTION due to bundled-library notices).
  source_url: https://github.com/neutralinojs/neutralinojs/releases
  source_tier: tier1_official_primary
  version_scope: 6.11.0
  observed_at: '2026-12-11'
- id: ev-002
  claim: 'Official README documents the neu CLI flow: install @neutralinojs/neu, `neu create`, `neu run`, `neu build`.'
  source_url: https://github.com/neutralinojs/neutralinojs/blob/main/README.md
  source_tier: tier1_official_primary
  version_scope: 6.x
  observed_at: '2026-12-11'
- id: ev-003
  claim: Official Neutralinojs documentation covers app structure, neutralino.config.json, APIs, and extensions.
  source_url: https://neutralino.js.org/docs/
  source_tier: tier1_official_primary
  version_scope: 6.x
  observed_at: '2026-12-11'
- id: ev-004
  claim: Official release notes track framework versions including v6.11.0.
  source_url: https://neutralino.js.org/docs/release-notes/framework
  source_tier: tier1_official_primary
  version_scope: 6.11.0
  observed_at: '2026-12-11'
unknowns:
- The exact @neutralinojs/neu CLI release paired with a given core version is tracked in framework release notes; pin both when reproducing builds.
spec:
  domain: desktop_apps_webview
  primary_languages:
  - JavaScript
  - TypeScript
  rendering_or_execution_model: OS-native webview (WebKitGTK/WKWebView/WebView2) served by a lightweight C++ runtime with WebSocket IPC
  install_command: npm install -g @neutralinojs/neu@11.8.0
  routing_model: null
  deployment_targets:
  - linux
  - macos
  - windows
  built_in_capabilities:
  - native_window
  - filesystem_api
  - os_dialogs
  - clipboard
  - extensions_ipc
  - child_processes
  starter_cli: neu create
---

# Neutralinojs

## Overview
Neutralinojs is a portable desktop framework that renders your HTML/JS UI in the operating system's own webview — WebKitGTK on Linux, WKWebView on macOS, WebView2 on Windows — served by a small C++ runtime. There is no bundled Chromium and no bundled Node: the binary is megabytes, builds are near-instant (`neu build`), and backend logic runs as extensions over WebSocket IPC or plain child processes in any language. The trade is explicit: you accept each OS webview's rendering/API quirks in exchange for footprint and simplicity.

## When to use
- You ship a lightweight desktop utility/internal tool where a few-MB binary and the OS webview are features, not bugs.
- Your UI is ordinary HTML/JS (any frontend framework) and your backend logic can live in extensions or child processes in any language.
- You value near-instant `neu build` packaging with no bundled Chromium/Node to patch and ship.

## When to avoid
- Pixel-identical rendering across OSes is a product requirement; use Electron's bundled Chromium instead of three native webviews.
- You need deep Node.js APIs inside the desktop shell or a large native plugin ecosystem; Electron/Tauri fit that shape better.

## Installation and setup
Install the pinned neu CLI, scaffold an app, and run it (the CLI fetches the matching core runtime on build):

```bash
npm install -g @neutralinojs/neu@11.8.0
neu create hello-world
cd hello-world && neu run
```

## Configuration and usage
App metadata and window/server settings live in `neutralino.config.json`; the UI is plain static files under `resources/`:

```json
{
  "applicationId": "com.example.hello",
  "appName": "hello-world",
  "appVersion": "1.0.0",
  "defaultMode": "window",
  "documentRoot": "/resources/",
  "url": "/index.html",
  "enableServer": true,
  "enableNativeAPI": true
}
```

Build a distributable bundle with one command:

```bash
neu build
```

## Limitations and trade-offs
- Native webviews differ: CSS/JS APIs and rendering quirks vary across WebKitGTK/WKWebView/WebView2 — test on every target OS.
- Ecosystem is small versus Electron: fewer plugins, less community debugging material, slower fixes for exotic webview bugs.
- No bundled Node/Chromium means no guaranteed runtime parity for offline-enterprise OS images — document minimum OS/webview versions.

## Security and trust
- Only load bundled local resources in the app window; remote content plus native APIs is an XSS-to-desktop privilege escalation path.
- Validate every extension/child-process IPC message: the web UI is untrusted input to native-side handlers.

## Version notes
Core `v6.11.0` (2026-11-30) is the latest verified framework release as of 2026-12-11; the neu CLI (`@neutralinojs/neu@11.8.0`) versions independently and downloads the paired runtime.
Pin applicationId/appVersion in `neutralino.config.json` and record the neu CLI version with builds for reproducibility.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Neutralinojs core v6.11.0 is published on GitHub (neutralinojs/neutralinojs); README/LICENSE state the core is MIT (GitHub API reports NOASSERTION due to bundled-library notices). | github.com | 2026-12-11 |
| `ev-002` | Official README documents the neu CLI flow: install @neutralinojs/neu, `neu create`, `neu run`, `neu build`. | github.com | 2026-12-11 |
| `ev-003` | Official Neutralinojs documentation covers app structure, neutralino.config.json, APIs, and extensions. | neutralino.js.org | 2026-12-11 |
| `ev-004` | Official release notes track framework versions including v6.11.0. | neutralino.js.org | 2026-12-11 |

**Unknowns:** The exact @neutralinojs/neu CLI release paired with a given core version is tracked in framework release notes; pin both when reproducing builds.
