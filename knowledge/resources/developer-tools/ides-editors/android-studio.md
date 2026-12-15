---
schema_version: "2.0.0"
id: "tech:android-studio"
record_revision: 2
kind: "developer_tool"
name: "Android Studio"
aliases: ["androidstudio"]
summary: "Google's official IDE for Android development, bundling the Android SDK, emulator, Gradle tooling, and Layout Inspector for Kotlin and Java apps."
primary_category: "developer-tools"
subcategory: "ides-editors"
tags: ["editor", "mobile", "java", "desktop"]
maintainer:
  name: "Google"
  type: "company"
  url: "https://developer.android.com"
links:
  official_site: "https://developer.android.com/studio"
  documentation: "https://developer.android.com/studio/intro"
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "free"
  summary: "Free download under Google's Android Studio terms; exact current distribution terms were not verified as an SPDX licence."
  status: "unknown"
platforms: ["linux", "macos", "windows"]
languages: ["Kotlin", "Java"]
software_status:
  state: "active"
  note: "Official Android IDE from Google; ships with Android SDK tools and emulator support."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2026.2.3"
  tracked_majors: [{"major": "2026", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You build native Android apps in Kotlin or Java and need the official SDK manager, emulator, and Gradle integration.", evidence_ids: ["ev-002"]}
    - {statement: "You need Layout Inspector, APK Analyzer, or device mirroring while debugging Android UI and performance.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You develop iOS or cross-platform apps only, where Xcode or VS Code plus platform toolchains fit better.", evidence_ids: ["ev-002"]}
    - {statement: "You need a lightweight terminal editor for server-side code with no Android SDK requirements.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "The complete official Android toolchain in one IDE, traded against SDK/emulator disk footprint and Google desktop terms.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:vscode", relation: "alternative_to", conditions: "Both are GUI editors; Android Studio is the official Android IDE, VS Code covers Android work via extensions and the command-line SDK.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:kotlin", relation: "works_with", conditions: "Android Studio is Google's IDE for building Kotlin and Java Android applications.", status: "conditional", evidence_ids: ["ev-001", "ev-002"]}
  - {target_id: "tech:gradle", relation: "works_with", conditions: "Android Studio bundles Gradle tooling for building and configuring Android projects.", status: "conditional", evidence_ids: ["ev-001"]}
security:
  execution_model: "local_code"
  permissions_required: ["workspace_filesystem", "android_sdk", "emulator_subprocesses"]
  trust_notes: "The IDE runs Gradle builds, adb, and emulator processes with user privileges; review project Gradle scripts from untrusted clones before syncing."
evidence:
  - {id: "ev-001", claim: "Google's official Android Studio pages describe the IDE, its bundled Android SDK tooling, emulator, and supported platforms under Google's terms rather than a single SPDX licence for the product.", source_url: "https://developer.android.com/studio", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Android developer documentation introduces Android Studio setup, the SDK Manager, emulator, and Gradle-based projects.", source_url: "https://developer.android.com/studio/intro", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official Android developer page for downloading Android Studio builds for supported desktop platforms.", source_url: "https://developer.android.com/studio#downloads", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-004", "claim": "Official pricing page states: Free to download from official Android Developers download page (Windows, Mac and Linux packages listed) under Google SDK licence terms. (accessed 2026-12-12).", "source_url": "https://developer.android.com/studio", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-005", "claim": "Latest stable version 2026.2.3 confirmed via Official Android Studio releases page download offer heading: 'Download Android Studio Rabbit 3 | 2026.2.3' (latest stable channel download on the page). (accessed 2026-12-12).", "source_url": "https://developer.android.com/studio/releases", "source_tier": "tier1_official_primary", "version_scope": "2026.2.3", "observed_at": "2026-12-12"}
  - id: "ev-006"
    claim: "Official Android Studio terms and conditions govern licensing and use of Android Studio."
    source_url: "https://developer.android.com/studio/terms"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Component licences inside the bundled SDK vary by component and were not collapsed into one SPDX identifier."
spec:
  interface: "gui"
  install_methods: ["installer", "homebrew"]
  primary_workflows: ["android_app_development", "emulator_debugging", "gradle_builds", "layout_inspection"]
  config_files: ["~/.config/Google/AndroidStudio/", "settings.gradle.kts", "build.gradle.kts"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: true
---

# Android Studio

## Overview

Android Studio is Google's official IDE for native Android development. It wraps IntelliJ-based editing with the Android SDK Manager, emulator and device tooling, Gradle project templates for Kotlin/Java, Layout Inspector, and APK analysis. It is the reference environment for building, running, and profiling Android apps on desktop machines.

## When to use

- You build native Android apps in Kotlin or Java and need the official SDK manager, emulator, and Gradle integration.
- You need Layout Inspector, APK Analyzer, or device mirroring while debugging Android UI and performance.

## When to avoid

- You develop iOS or cross-platform apps only, where Xcode or VS Code plus platform toolchains fit better.
- You need a lightweight terminal editor for server-side code with no Android SDK requirements.

## Installation and setup

Install the desktop application (Homebrew on macOS, or the official download for Linux/Windows):

```bash
brew install --cask android-studio
studio --version || true
```

## Configuration and usage

An Android project keeps build logic in Gradle Kotlin DSL; a minimal app module build file looks like:

```bash
plugins {
    alias(libs.plugins.android.application)
    alias(libs.plugins.kotlin.android)
}
android {
    namespace = "com.example.app"
    compileSdk = 35
}
```

Install SDK platforms and emulator images through the SDK Manager GUI, or non-interactively with `sdkmanager` in scripts.

## Limitations and trade-offs

- Large install: IDE plus SDK platforms, build tools, and emulator images consume many gigabytes.
- Emulator performance depends on host virtualisation; physical devices are often smoother for profiling.
- Windows/Linux specifics (Hyper-V, KVM) can complicate emulator acceleration.

## Security and trust

- Treat cloned Gradle build scripts as executable code: review `build.gradle.kts` and settings plugins before running a sync.
- Keep SDK components updated via the SDK Manager; the IDE itself shells out to adb and emulator binaries.

## Version notes

- Exact latest stable version was not pinned for this record; verify against the official release notes on developer.android.com.
- Bundled SDK components carry component-specific licences; no single SPDX identifier is recorded here.

## Sources and unknowns

| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Android Studio site | developer.android.com | 2026-12-11 |
| `ev-002` | Official Android Studio introduction | developer.android.com | 2026-12-11 |
| `ev-003` | Official Android Studio downloads page | developer.android.com | 2026-12-11 |

**Unknowns:** Exact latest stable version number was not pinned for this record on 2026-12-11; check the official release notes before citing one. Component licences inside the bundled SDK vary by component and were not collapsed into one SPDX identifier.
