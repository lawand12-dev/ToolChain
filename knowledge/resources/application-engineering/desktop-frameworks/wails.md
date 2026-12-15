---
schema_version: "2.0.0"
id: "tech:wails"
record_revision: 3
kind: "framework"
name: "Wails"
aliases: ["wails", "Wails v3"]
summary: "Wails is an open-source framework for building desktop applications using Go for the backend and web technologies (HTML/CSS/JS) for the frontend."
primary_category: "application-engineering"
subcategory: "desktop-frameworks"
tags: ["open-source", "go", "desktop", "cross-platform", "frontend"]
maintainer:
  name: "Wails Project"
  type: "community"
  url: "https://wails.io"
external_ids:
  github_repo: "wailsapp/wails"
  purl: "pkg:github/wailsapp/wails"
  npm_package: "@wailsio/runtime"
  context7_id: "/wailsapp/wails"
links:
  official_site: "https://wails.io"
  documentation: "https://wails.io/quick-start/installation/"
  repository: "https://github.com/wailsapp/wails"
  changelog: "https://github.com/wailsapp/wails/releases"
  security_advisories: "https://github.com/wailsapp/wails/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source framework; you pay only your own distribution, signing, and store fees."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["Go", "JavaScript", "TypeScript", "HTML", "CSS"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively maintained; the v3 line is the current verified release series (v3.1.0 verified 2026-12-11)."
verification:
  status: "verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "3.1.0"
  lts: null
  tracked_majors:
    - major: "3"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You build a desktop app with a Go backend and want to reuse web frontend skills instead of a native GUI toolkit or bundled Chromium."
      evidence_ids: ["ev-002"]
    - statement: "You need small binaries that embed the OS webview (WebKit/WebView2/WebKitGTK) rather than shipping a full browser runtime."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need pixel-identical rendering across platforms; OS webviews differ in capabilities and defaults."
      evidence_ids: ["ev-002"]
    - statement: "Your team is Node.js/React-centric and Electron's ecosystem and tooling fit better than Go plus webview bindings."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Go backend plus OS webview yields lean native binaries, at the cost of webview fragmentation and Go toolchain requirements for frontend teams."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:electron"
    relation: "alternative_to"
    source_version_range: ">=3.0"
    target_version_range: null
    conditions: "Both build desktop apps with web frontends; Electron bundles Chromium + Node, Wails pairs a Go backend with the OS webview."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:go"
    relation: "works_with"
    source_version_range: ">=3.0"
    target_version_range: null
    conditions: "Wails applications are written in Go, with bound Go structs exposed to the frontend instead of IPC boilerplate."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:tauri"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both build desktop apps with web frontends; Wails pairs a Go backend with the OS webview while Tauri uses a Rust backend."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-003"]
security:
  execution_model: "local_code"
  osv_ecosystem: "Go"
  openssf_scorecard: 5.1
  permissions_required: ["workspace_read_write", "os_webview", "code_signing_for_distribution"]
  trust_notes: "The frontend runs in a webview with access to bound Go methods; treat all frontend input as untrusted, validate in Go, and never expose shell/file APIs to remote content."
evidence:
  - id: "ev-001"
    claim: "Wails v3.1.0 is published by the Wails Project on GitHub under the MIT License."
    source_url: "https://github.com/wailsapp/wails/releases/tag/v3.1.0"
    source_tier: "tier1_official_primary"
    version_scope: "3.1.0"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Wails site describes building desktop applications using Go with web technologies for the frontend and platform-native webviews."
    source_url: "https://wails.io"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official Tauri site describes Tauri as a cross-platform app building toolkit."
    source_url: "https://tauri.app/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Wails v2-to-v3 migration specifics and template availability vary by starter; check the v3 release notes before starting a production app."
spec:
  domain: "desktop_application_framework"
  primary_languages: ["Go", "JavaScript", "TypeScript"]
  rendering_or_execution_model: "Go backend bound to an OS-native webview (WebKit on macOS, WebView2 on Windows, WebKitGTK on Linux)"
  install_command: "go install github.com/wailsapp/wails/v3/cmd/wails@latest"
  routing_model: null
  deployment_targets: ["linux", "macos", "windows"]
  built_in_capabilities: ["go_to_frontend_bindings", "native_dialogs", "system_tray_menus", "app_packaging", "dev_live_reload"]
  starter_cli: "wails3 init"
---

# Wails

## Overview
Wails is an MIT-licensed framework for building cross-platform desktop applications where the backend is written in Go and the frontend is ordinary web technology rendered in the operating system's native webview. Go structs are bound to the frontend so JavaScript/TypeScript can call Go methods directly, avoiding Electron-style manual IPC. Binaries stay lean because no Chromium is bundled.

## When to use
- Desktop tools with a Go backend and a web UI, or teams already fluent in Go who want small native binaries.
- Internal tools where OS web differences are acceptable and distribution size matters.

## When to avoid
- Products needing identical Chromium rendering everywhere (use Electron) or fully native widgets (use a native toolkit).
- Node-first teams that would fight the Go toolchain for every build.

## Installation and setup
```bash
go install github.com/wailsapp/wails/v3/cmd/wails@v3.1.0
wails3 init -n myapp -t vanilla
cd myapp && wails3 dev
```

Pin the CLI to the v3.1.0 release series in team setup docs; `@latest` tracks upstream.

## Configuration and usage
Bind a Go service and call it from the frontend:

```go
// main.go (bound service pattern)
package main

type GreetService struct{}

func (s *GreetService) Greet(name string) string {
	return "Hello " + name + "!"
}
```

```javascript
// frontend: call the bound Go method exposed by Wails bindings
const message = await GreetService.Greet("desktop");
console.log(message);
```

## Limitations and trade-offs
- OS webviews are not interchangeable: feature flags, media codecs, and print behavior differ between WebKit, WebView2, and WebKitGTK.
- Linux webview polish depends on distribution WebKitGTK versions; test on your target distros.
- The v3 line is the current series; v2-era tutorials and APIs do not all carry over unchanged.

## Security and trust
- The webview frontend is still a web attack surface: never load remote untrusted content with bound Go methods reachable, and validate every argument in Go.
- Sign and notarize macOS/Windows builds for distribution; unsigned binaries trigger Gatekeeper/SmartScreen friction for users.

## Version notes
- `v3.1.0` is the latest verified stable GitHub release as of 2026-12-11 (2026-11-01).
- Tauri already occupies the desktop slot in this catalog, so Wails is the additional Go-native desktop framework recorded here.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `v3.1.0` and `MIT` license | GitHub release | 2026-12-11 |
| `ev-002` | Go backend with web frontend in OS webviews | wails.io | 2026-12-11 |

**Unknowns:** V2-to-v3 template and API differences should be checked in the v3 release notes before production adoption.
