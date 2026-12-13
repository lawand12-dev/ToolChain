---
schema_version: "2.0.0"
id: "tech:capacitor"
record_revision: 1
kind: "framework"
name: "Capacitor"
aliases: ["Capacitor by Ionic"]
summary: "Ionic cross-platform native runtime for running web apps as native iOS and Android apps with a TypeScript plugin bridge."
primary_category: "application-engineering"
subcategory: "mobile-frameworks"
tags: ["open-source", "mobile", "typescript", "javascript", "cross-platform"]
maintainer: {name: "Ionic", type: "company", url: "https://ionic.io"}
external_ids: {npm_package: "@capacitor/core", purl: "pkg:npm/%40capacitor/core", github_repo: "ionic-team/capacitor", context7_id: "/ionic-team/capacitor"}
links:
  official_site: "https://capacitorjs.com"
  documentation: "https://capacitorjs.com/docs/getting-started"
  repository: "https://github.com/ionic-team/capacitor"
  changelog: "https://github.com/ionic-team/capacitor/releases"
  security_advisories: "https://github.com/ionic-team/capacitor/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source core runtime; Ionic offers optional enterprise products."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["ios", "android"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "active"
  note: "Capacitor major releases track iOS/Android platform and Xcode/Android Studio requirements."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "9.2.0"
  tracked_majors: [{"major": "9", "status": "current", "released_at": "2026-11-30"}]
fit:
  use_when:
    - {statement: "You already have a web app (React, Vue, Angular, or plain TypeScript) and need to package it for iOS and Android with native plugins.", evidence_ids: ["ev-002"]}
    - {statement: "You want a unified TypeScript API for camera, filesystem, geolocation, and other device capabilities.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need pixel-identical custom rendering on mobile and desktop from one Dart/C++ codebase instead of a WebView.", evidence_ids: ["ev-002"]}
    - {statement: "Your app needs deep new native platform UI beyond plugins and you prefer fully native Swift/Kotlin development.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Capacitor reuses your web build and plugins, but the WebView runtime inherits browser performance and platform WebView behavior differences.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:typescript", relation: "works_with", conditions: "Capacitor configuration and plugins use a TypeScript API surface.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:react-native", relation: "alternative_to", conditions: "Capacitor wraps a web app/WebView; React Native renders native components from JavaScript/TypeScript.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:expo", relation: "alternative_to", conditions: "Capacitor packages existing web builds for native shells; Expo provides a React Native runtime and managed tooling.", status: "conditional", evidence_ids: ["ev-002"]}
  - target_id: tech:tslib
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["filesystem_access", "device_capabilities_via_plugins"]
  trust_notes: "Treat plugin bridges as privileged: review plugin permissions, keep WebViews patched via OS updates, and never embed secrets in the web bundle."
evidence:
  - id: "ev-001"
    claim: "Capacitor core is distributed under the MIT License in the ionic-team/capacitor repository."
    source_url: "https://github.com/ionic-team/capacitor"
    source_tier: "tier1_official_primary"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Capacitor getting-started docs describe installing the core runtime and adding Android/iOS platforms."
    source_url: "https://capacitorjs.com/docs/getting-started"
    source_tier: "tier1_official_primary"
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "Official ionic-team/capacitor releases page lists \"9.2.0 Latest\" and core/package.json at tag 9.2.0 declares \"@capacitor/core\" version \"9.2.0\"."
    source_url: https://github.com/ionic-team/capacitor/blob/9.2.0/core/package.json
    source_tier: tier1_official_primary
    version_scope: "9.2.0"
    observed_at: '2026-12-13'
  - id: ev-004
    claim: "Official ionic-team/capacitor releases page lists 9.0.0 released 30 Nov 2026 (scraped 2026-12-13), confirming tracked major 9 released_at 2026-11-30."
    source_url: https://github.com/ionic-team/capacitor/releases
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-13'
  - id: ev-005
    claim: "@capacitor/core@9.2.0 (official ionic-team/capacitor core/package.json at tag 9.2.0) declares \"tslib\": \"^2.1.0\"."
    source_url: https://github.com/ionic-team/capacitor/blob/9.2.0/core/package.json
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
unknowns: ["Exact latest Capacitor major/patch was not verified in this revision; check official Capacitor releases."]
spec:
  domain: "cross_platform_mobile"
  primary_languages: ["TypeScript", "JavaScript"]
  rendering_or_execution_model: "WebView-hosted web app with native plugin bridge on iOS/Android"
  install_command: "npm install @capacitor/core @capacitor/cli"
  routing_model: "web_app_routing_inside_webview"
  deployment_targets: ["ios", "android"]
  built_in_capabilities: ["native_plugins_bridge", "filesystem_camera_location_plugins", "live_reload_dev"]
  starter_cli: "npx cap init"
---

# Capacitor

## Overview
Capacitor is Ionic's cross-platform native runtime for web applications. It packages a built web asset bundle into native iOS and Android shells and exposes device capabilities (filesystem, camera, geolocation, and more) to TypeScript through a plugin bridge.

## When to use
- Existing React/Vue/Angular/web apps that need iOS/Android store distribution without a rewrite.
- Teams that want one web codebase plus native plugins instead of maintaining two native UI codebases.

## When to avoid
- Apps requiring fully native rendering performance or deep platform UI beyond plugins.
- Desktop targets — Capacitor is a mobile runtime, not a desktop shell.

## Installation and setup
Install the core packages and add platforms:

```bash
npm install @capacitor/core @capacitor/cli @capacitor/android @capacitor/ios
npx cap init
npx cap add android && npx cap add ios
npx cap sync
```

## Configuration and usage
Configure the app in `capacitor.config.ts`:

```typescript
import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.example.app',
  webDir: 'dist',
};

export default config;
```

## Limitations and trade-offs
- WebView differences (WKWebView vs Android WebView) require testing APIs and performance per platform.
- Deep native features may still require custom plugins written in Swift/Kotlin.

## Security and trust
- Audit every plugin's permissions and native code; plugins run with native privileges.
- Do not ship secrets inside the web bundle and keep platform WebViews updated.

## Version notes
- Capacitor majors track Xcode/Android SDK requirements; review migration guides on major upgrades.
- Run `npx cap sync` after web or plugin changes so native projects receive the latest assets.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MIT license | https://github.com/ionic-team/capacitor | 2026-12-11 |
| `ev-002` | Official Capacitor getting-started docs | https://capacitorjs.com/docs/getting-started | 2026-12-11 |

**Unknowns:** Exact latest Capacitor major/patch was not verified in this revision; check official Capacitor releases.
