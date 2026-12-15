---
schema_version: "2.0.0"
id: "tech:kotlin-multiplatform"
record_revision: 2
kind: "framework"
name: "Kotlin Multiplatform"
aliases: ["KMP", "Kotlin Multiplatform Mobile", "KMM"]
summary: "Kotlin Multiplatform shares business logic in Kotlin across Android, iOS, desktop, and web targets while keeping native UI and platform APIs per target."
primary_category: "application-engineering"
subcategory: "mobile-frameworks"
tags: ["open-source", "mobile", "cross-platform", "typed", "frontend"]
maintainer: {name: "JetBrains", type: "company", url: "https://www.jetbrains.com"}
links: {official_site: "https://kotlinlang.org/docs/multiplatform.html", documentation: "https://kotlinlang.org/docs/multiplatform/get-started.html", repository: "https://github.com/JetBrains/kotlin", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Kotlin Multiplatform ships with open-source Kotlin under Apache-2.0; no separate framework licence fee is documented here."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["android", "ios", "linux", "macos", "windows", "browser", "cross-platform"]
languages: ["Kotlin"]
software_status:
  state: "active"
  replaced_by: null
  note: "Kotlin Multiplatform targets and plugins track Kotlin releases; pin Kotlin, Gradle, and target plugin versions together."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: 2.5.0
  lts: null
  tracked_majors: [{"major": "2", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You share app logic in Kotlin across Android and iOS while keeping SwiftUI and Jetpack Compose native UIs per platform.", evidence_ids: ["ev-002"]}
    - {statement: "Your team is Kotlin-first and wants one shared codebase for networking, models, and business rules across targets.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need one shared UI codebase across every platform rather than shared logic with native UIs.", evidence_ids: ["ev-002"]}
    - {statement: "Your team is standardised on Dart/Flutter or React Native and does not write Kotlin.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Kotlin Multiplatform maximises native UI fidelity with shared logic, traded against maintaining per-platform UI and interop layers.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:kotlin", relation: "requires", status: "verified", conditions: "Kotlin Multiplatform shared and platform code is written in Kotlin.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:compose-multiplatform", relation: "works_with", status: "conditional", conditions: "Compose Multiplatform builds shared Compose UIs inside Kotlin Multiplatform projects for mobile and desktop.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:flutter", relation: "alternative_to", status: "conditional", conditions: "Flutter shares Dart UI across platforms; Kotlin Multiplatform shares Kotlin logic while keeping native UIs.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_access"]
  trust_notes: "KMP code runs on each device: keep secrets in platform Keychain/Keystore storage, audit Gradle dependencies per target, and declare platform permissions honestly."
evidence:
  - {id: "ev-001", claim: "Kotlin and its multiplatform tooling are distributed under the Apache License 2.0 in the JetBrains/kotlin repository.", source_url: "https://github.com/JetBrains/kotlin", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Kotlin Multiplatform documentation describes sharing Kotlin code across Android, iOS, desktop, and web targets while using platform-specific APIs and UIs.", source_url: "https://kotlinlang.org/docs/multiplatform/get-started.html", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official Kotlin releases page lists Kotlin 2.5.0 among the release history for Kotlin Multiplatform tooling."
    source_url: "https://kotlinlang.org/docs/releases.html"
    source_tier: "tier1_official_primary"
    version_scope: "2.5.0"
    observed_at: "2026-12-15"
unknowns:
  - "Exact current Kotlin plugin version for new projects was not pinned in this revision; check Kotlin Multiplatform release notes."
  - "Stability status of individual non-Android and non-iOS targets was not pinned per target in this revision."
spec:
  domain: "cross_platform_mobile_logic"
  primary_languages: ["Kotlin"]
  rendering_or_execution_model: "Shared Kotlin logic compiled per target (JVM/Android, Kotlin/Native iOS and desktop, JS/Wasm web) under native platform UIs"
  install_command: "Add the org.jetbrains.kotlin.multiplatform Gradle plugin (see body)"
  routing_model: null
  deployment_targets: ["android", "ios", "linux", "macos", "windows", "browser"]
  built_in_capabilities: ["shared_logic", "platform_expect_actual", "android_ios_interop", "jvm_desktop_targets", "js_wasm_targets"]
  starter_cli: null
---

# Kotlin Multiplatform

## Overview
Kotlin Multiplatform shares Kotlin code across multiple targets.
Common modules hold models, networking, persistence, and business rules.
Platform modules supply native APIs and UI per target.
Android consumes shared code as a library from Jetpack Compose apps.
iOS consumes a framework from SwiftUI or UIKit apps via Kotlin/Native.
Desktop JVM and JS/Wasm targets extend the same shared modules.

## When to use
- Kotlin teams sharing logic between Android and iOS apps.
- Products wanting native Compose and SwiftUI UIs over shared logic.
- Cross-platform libraries published for JVM, native, and web targets.
- See the fit evidence IDs in the frontmatter for the documented basis.

## When to avoid
- One shared UI codebase mandate, which Compose Multiplatform addresses instead.
- Dart or TypeScript teams standardised on Flutter or React Native.
- Single-platform apps with no sharing benefit to offset setup cost.
- Targets whose library support you have not verified per platform.

## Installation and setup
Kotlin Multiplatform is added through the Gradle multiplatform plugin.
Use the current Kotlin version from official release notes:

```kotlin
// build.gradle.kts (shared module, illustrative)
plugins {
    kotlin("multiplatform") version "2.0.0"
}

kotlin {
    androidTarget()
    iosArm64()
    iosSimulatorArm64()
    sourceSets {
        val commonMain by getting { }
        val androidMain by getting { }
        val iosMain by getting { }
    }
}
```

## Configuration and usage
Share logic with `expect` and provide per-platform implementations:

```kotlin
// commonMain
expect fun platformName(): String

// iosMain
actual fun platformName(): String = "iOS"

// androidMain
actual fun platformName(): String = "Android"
```

Consumers call the shared API and render with their native UI toolkit.

## Limitations and trade-offs
- Native UIs still need per-platform implementation and testing.
- Kotlin/Native interop and build times add platform-specific complexity.
- Library coverage varies by target; verify each dependency per platform.
- Plugin, Gradle, and Kotlin versions must move together carefully.

## Security and trust
- Shared code runs on device: keep secrets in Keychain or Keystore storage.
- Audit Gradle dependencies for every target you ship.
- Treat platform interop bindings as trusted code requiring review.
- License claims are evidenced by ev-001; product claims by ev-002.

## Version notes
- Kotlin Multiplatform versions track Kotlin releases and plugins.
- Pin Kotlin, Gradle, and multiplatform plugin versions together.
- Exact current versions are not pinned where unverified; see Unknowns.
- Check target stability notes before shipping newer platforms.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Kotlin tooling including multiplatform is Apache-2.0 in JetBrains/kotlin. | https://github.com/JetBrains/kotlin | 2026-12-11 |
| `ev-002` | Kotlin docs describe sharing Kotlin across Android, iOS, desktop, and web. | https://kotlinlang.org/docs/multiplatform/get-started.html | 2026-12-11 |

**Unknowns:** Exact current Kotlin plugin version for new projects was not pinned in this revision; check Kotlin Multiplatform release notes. Stability status of individual non-Android and non-iOS targets was not pinned per target in this revision.
