---
schema_version: 2.0.0
id: tech:tauri
record_revision: 1
kind: framework
name: Tauri
aliases:
  - Tauri v2
summary: Rust-backed framework for small, memory-safe cross-platform desktop and mobile apps pairing any web frontend with the OS native WebView.
primary_category: application-engineering
subcategory: desktop-frameworks
tags:
  - open-source
  - desktop
  - mobile
  - rust
  - typescript
  - memory-safe
  - security
  - local-first
maintainer:
  name: Tauri Programme within The Commons Conservancy
  type: foundation
  url: https://tauri.app
external_ids:
  crates_crate: tauri
  github_repo: tauri-apps/tauri
  npm_package: "@tauri-apps/cli"
  purl: pkg:npm/%40tauri-apps/cli
  context7_id: "/tauri-apps/tauri"
links:
  official_site: https://tauri.app
  documentation: https://v2.tauri.app
  repository: https://github.com/tauri-apps/tauri
  changelog: https://github.com/tauri-apps/tauri/releases
  pricing: null
  security_advisories: https://github.com/tauri-apps/tauri/security/advisories
license:
  spdx: Apache-2.0 OR MIT
  status: verified
  evidence_ids:
    - ev-001
pricing:
  model: open_source_free
  summary: Dual-licensed Apache-2.0 or MIT open-source toolkit.
  status: verified
  evidence_ids:
    - ev-001
platforms:
  - linux
  - macos
  - windows
  - ios
  - android
languages:
  - Rust
  - TypeScript
  - JavaScript
software_status:
  state: active
  replaced_by: null
  note: Tauri v2 adds fine-grained capability permissions and iOS/Android mobile targets.
verification:
  status: verified
  last_verified_at: 2026-12-11
  review_interval_days: 120
versions:
  scheme: semver
  latest_stable: 2.13.0
  lts: null
  tracked_majors:
    - major: "2"
      status: current
      docs_url: https://v2.tauri.app
      migration_url: https://v2.tauri.app/start/migrate/from-tauri-1/
fit:
  use_when:
    - statement: You want tiny installer binaries (a few MBs) and low idle RAM by using the OS WebView with a Rust backend.
      evidence_ids:
        - ev-002
    - statement: You need explicit capability-based IPC permissions restricting what frontend code can access on the host OS.
      evidence_ids:
        - ev-002
  avoid_when:
    - statement: You need identical Chromium rendering behavior across every OS version without testing WebKit (macOS/Linux) vs WebView2 (Windows) quirks (use Electron).
      evidence_ids:
        - ev-002
    - statement: Your team cannot maintain a Rust toolchain for native backend commands or plugins.
      evidence_ids:
        - ev-002
  tradeoffs:
    - statement: Relying on system WebViews cuts binary size dramatically but introduces cross-OS browser engine differences (WebKitGTK, WKWebView, WebView2).
      evidence_ids:
        - ev-002
relationships:
  - target_id: tech:electron
    relation: alternative_to
    source_version_range: null
    target_version_range: null
    conditions: Tauri uses OS WebViews and Rust; Electron bundles Chromium and Node.js.
    status: verified
    evidence_ids:
      - ev-002
  - target_id: tech:rust
    relation: requires
    source_version_range: null
    target_version_range: null
    conditions: Native backend commands and plugins compile with Cargo and Rust.
    status: verified
    evidence_ids:
      - ev-002
  - target_id: tech:vite
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: Standard frontend build pipeline paired with Tauri templates.
    status: verified
    evidence_ids:
      - ev-002
security:
  execution_model: local_code
  osv_ecosystem: crates.io
  openssf_scorecard: null
  permissions_required:
    - filesystem_read
    - filesystem_write
  trust_notes: Tauri v2 enforces capability ACL files per window and strict CSP; keep command scopes minimal.
evidence:
  - id: ev-001
    claim: Tauri is dual-licensed Apache-2.0 OR MIT with @tauri-apps/cli 2.13.0 verified on npm.
    source_url: https://github.com/tauri-apps/tauri
    source_tier: tier1_official_primary
    version_scope: 2.13.0
    observed_at: 2026-12-01
  - id: ev-002
    claim: Tauri v2 docs detail OS WebView architecture, Rust IPC commands, capability ACLs, and mobile support.
    source_url: https://v2.tauri.app
    source_tier: tier1_official_primary
    version_scope: 2.x
    observed_at: 2026-12-01
  - id: ev-003
    claim: Official changelog or releases page for Tauri lists versioned releases and changes.
    source_url: https://github.com/tauri-apps/tauri/releases
    source_tier: tier1_official_primary
    version_scope: 2.x
    observed_at: 2026-12-11
  - id: ev-004
    claim: Official site for Tauri describes the product, its features, and intended use.
    source_url: https://tauri.app
    source_tier: tier1_official_primary
    version_scope: 2.x
    observed_at: 2026-12-11
unknowns:
  - WebKitGTK Linux rendering performance on older distributions varies with system library versions.
spec:
  domain: cross-platform desktop and mobile
  primary_languages:
    - Rust
    - TypeScript
  rendering_or_execution_model: OS native WebView (WKWebView, WebView2, WebKitGTK) + Rust backend
  install_command: npm create tauri-app@latest
  routing_model: frontend-framework defined
  deployment_targets:
    - macos
    - windows
    - linux
    - ios
    - android
  built_in_capabilities:
    - ipc-commands
    - capability-acls
    - updater
    - system-tray
  starter_cli: npm create tauri-app@latest
---

# Tauri

## Overview
Tauri is an open-source framework for building lightweight, secure cross-platform desktop and mobile applications using any web frontend paired with a Rust core backend. Instead of bundling Chromium, Tauri delegates rendering to each operating system's native WebView.

## When to use
- Developer utilities, local-first tools, and productivity desktop apps where small download size (<10 MB) and low RAM usage matter.
- Teams already using Rust or wanting strict capability-based permission manifests between UI views and host OS APIs.

## When to avoid
- Apps requiring Chrome-specific APIs or guaranteed pixel-identical rendering across Linux, Windows, and macOS without multi-engine QA.

## Installation and setup
```bash
npm create tauri-app@latest
```

## Configuration and usage
```rust
#[tauri::command]
fn greet(name: &str) -> String {
    format!("Hello, {name}!")
}
```

## Limitations and trade-offs
- Must test frontend CSS and Web APIs across three engines (WebKit on macOS, WebKitGTK on Linux, Chromium WebView2 on Windows).
- Requires Rust toolchain installed on developer machines and CI runners.

## Security and trust
- Configure Tauri v2 capability JSON files under `src-tauri/capabilities/` with least-privilege scopes per window.
- Never disable CSP or expose arbitrary shell commands to untrusted web content.

## Version notes
- `2.13.0` (`@tauri-apps/cli`, verified 2026-12-01): Tauri v2 stable line with ACL capabilities and mobile plugin support.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Apache-2.0 OR MIT license and v2.13.0 CLI | GitHub / npm | 2026-12-01 |
| `ev-002` | Native WebView, Rust IPC, and capability ACLs | Official Tauri v2 docs | 2026-12-01 |
| `ev-003` | Releases and changelog | GitHub releases | 2026-12-11 |
| `ev-004` | Official site | Official site | 2026-12-11 |

**Unknowns:** WebKitGTK Linux rendering performance on older distributions varies with system library versions.
