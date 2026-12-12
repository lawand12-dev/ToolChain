---
schema_version: 2.0.0
id: tech:expo
record_revision: 2
kind: framework
name: Expo
aliases:
  - Expo SDK
  - Expo Router
summary: Open-source React Native framework and toolchain providing file-based routing, native module APIs, and optional EAS cloud builds and OTA updates.
primary_category: application-engineering
subcategory: mobile-frameworks
tags:
  - open-source
  - mobile
  - react
  - typescript
  - javascript
  - free-tier
maintainer:
  name: Expo (650 Industries, Inc.)
  type: company
  url: https://expo.dev
external_ids:
  context7_id: /expo/expo
  github_repo: expo/expo
  npm_package: expo
  purl: pkg:npm/expo
links:
  official_site: https://expo.dev
  documentation: https://docs.expo.dev
  repository: https://github.com/expo/expo
  changelog: https://expo.dev/changelog
  pricing: https://expo.dev/pricing
  security_advisories: https://github.com/expo/expo/security/advisories
license:
  spdx: MIT
  status: verified
  evidence_ids:
    - ev-001
pricing:
  model: freemium
  summary: MIT-licensed SDK and local builds are free; optional EAS cloud builds, submissions, and OTA updates have free and paid tiers.
  status: verified
  evidence_ids:
    - ev-002
    - ev-005
  tiers:
    - name: Free
      price_usd_month: 0
      summary: For solo developers with 15 Android and 15 iOS builds and low-priority queue.
    - name: Starter
      price_usd_month: 19
      summary: $19 per month plus usage, $45 build credit, high-priority queue.
    - name: Production
      price_usd_month: 199
      summary: $199 per month plus usage, $225 build credit and 15 included concurrencies.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing with $1,000 build credit and volume pricing.
platforms:
  - ios
  - android
  - browser
  - macos
  - linux
  - windows
languages:
  - TypeScript
  - JavaScript
  - Swift
  - Kotlin
software_status:
  state: active
  replaced_by: null
  note: Official recommended React Native framework with Continuous Native Generation (CNG).
verification:
  status: verified
  last_verified_at: '2026-12-12'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 58.1.0
  tracked_majors: [{"major": "58", "status": "current", "released_at": "2026-09-29"}]
  lts: null
  tracked_majors: [{"major": "58", "status": "current", "released_at": "2026-09-29"}]
fit:
  use_when:
    - statement: A React and TypeScript team wants to ship native iOS, Android, and web apps from one codebase with file-based routing.
      evidence_ids:
        - ev-001
    - statement: You want managed native module configuration (Config Plugins) and optional EAS cloud builds without hand-maintaining Xcode and Gradle boilerplate.
      evidence_ids:
        - ev-001
  avoid_when:
    - statement: You need a custom 60-120fps Skia/Impeller game or custom pixel-identical rendering engine independent of native OS widgets (consider Flutter).
      evidence_ids:
        - ev-001
    - statement: You require minimal binary size or zero JavaScript runtime overhead on constrained embedded devices.
      evidence_ids:
        - ev-001
  tradeoffs:
    - statement: Custom native SDKs require Expo Development Builds and Config Plugins instead of Expo Go.
      evidence_ids:
        - ev-001
relationships:
  - target_id: tech:react
    relation: requires
    source_version_range: null
    target_version_range: null
    conditions: Expo builds on React and React Native.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:flutter
    relation: alternative_to
    source_version_range: null
    target_version_range: null
    conditions: Cross-platform mobile alternative using Dart and Impeller rendering.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:typescript
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: Expo projects are scaffolded with TypeScript templates and typed navigation tooling.
    status: verified
    evidence_ids:
      - ev-001
security:
  execution_model: local_code
  osv_ecosystem: npm
  openssf_scorecard: 5.6
  permissions_required:
    - filesystem_read
    - filesystem_write
  trust_notes: Store mobile API tokens in expo-secure-store (Keychain/Keystore), never in AsyncStorage or public EXPO_PUBLIC_ env vars.
evidence:
  - id: ev-001
    claim: Expo SDK 58.1.0 is MIT licensed and provides React Native tooling, Expo Router, and Continuous Native Generation.
    source_url: https://docs.expo.dev
    source_tier: tier1_official_primary
    version_scope: 58.x
    observed_at: 2026-12-01
  - id: ev-002
    claim: Expo pricing page documents free local tooling alongside tiered EAS cloud builds and OTA update plans.
    source_url: https://expo.dev/pricing
    source_tier: tier1_official_primary
    version_scope: all
    observed_at: 2026-12-01
  - id: ev-003
    claim: Official changelog or releases page for Expo lists versioned releases and changes.
    source_url: https://expo.dev/changelog
    source_tier: tier1_official_primary
    version_scope: 58.x
    observed_at: 2026-12-11
  - id: ev-004
    claim: Official site for Expo describes the product, its features, and intended use.
    source_url: https://expo.dev
    source_tier: tier1_official_primary
    version_scope: 58.x
    observed_at: 2026-12-11
  - id: ev-005
    claim: Official Expo pricing page lists Free, Starter at $19 per month, Production at $199 per month, and custom Enterprise.
    source_url: https://expo.dev/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: 2026-12-11
  - id: ev-006
    claim: "Tracked majors (58) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://registry.npmjs.org/expo
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-007
    claim: "Tracked majors (58) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://registry.npmjs.org/expo
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
unknowns:
  - Exact EAS cloud build concurrency quotas and per-update pricing vary by plan tier.
spec:
  domain: cross-platform mobile and web
  primary_languages:
    - TypeScript
    - JavaScript
  rendering_or_execution_model: React Native New Architecture (Fabric + TurboModules)
  install_command: npx create-expo-app@latest
  routing_model: file-based (Expo Router)
  deployment_targets:
    - ios
    - android
    - web
  built_in_capabilities:
    - expo-router
    - config-plugins
    - ota-updates
    - native-modules
  starter_cli: npx create-expo-app@latest
---

# Expo

## Overview
Expo is an open-source framework and developer platform built on React Native for creating native iOS, Android, and web applications in TypeScript. It provides Expo Router for file-based navigation, Continuous Native Generation (CNG) for reproducible native projects, and optional EAS cloud services for builds, submissions, and OTA updates.

## When to use
- TypeScript and React teams shipping production iOS and Android apps while sharing business logic and schemas with web apps.
- Projects wanting reproducible native configuration via Config Plugins without manually patching Xcode and Android Studio files on every upgrade.

## When to avoid
- Applications demanding custom GPU-rendered UI identical pixel-for-pixel across platforms regardless of OS controls (consider Flutter).
- Teams that strictly forbid any JavaScript runtime bridge in regulated native binaries.

## Installation and setup
```bash
npx create-expo-app@latest my-app
cd my-app
npx expo start
```

## Configuration and usage
```json
{
  "expo": {
    "name": "my-app",
    "slug": "my-app",
    "scheme": "myapp",
    "plugins": ["expo-router", "expo-secure-store"]
  }
}
```

## Limitations and trade-offs
- Expo Go only includes standard Expo SDK modules; custom native dependencies require creating a Development Build (`npx expo prebuild` or EAS Build).
- Over-the-air JS updates via EAS Update cannot change native Swift/Kotlin code and must follow Apple and Google store guidelines.

## Security and trust
- Never place secrets in `EXPO_PUBLIC_*` environment variables because they are embedded into client bundles.
- Use `expo-secure-store` for OAuth tokens and session credentials on iOS Keychain and Android Keystore.

## Version notes
- `expo 58.1.0` (verified 2026-12-01 via npm): aligns with modern React Native New Architecture by default.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MIT license, SDK 58.1.0, Expo Router, CNG | Official Expo docs | 2026-12-01 |
| `ev-002` | Free open-source SDK and paid EAS plans | Expo pricing page | 2026-12-01 |
| `ev-003` | Releases and changelog | Official changelog | 2026-12-11 |
| `ev-004` | Official site | Official site | 2026-12-11 |

**Unknowns:** Exact EAS cloud build concurrency quotas and per-update pricing vary by plan tier.
