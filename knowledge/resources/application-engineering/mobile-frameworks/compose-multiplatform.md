---
schema_version: "2.0.0"
id: "tech:compose-multiplatform"
record_revision: 2
kind: "framework"
name: "Compose Multiplatform"
aliases: ["Compose for Mobile and Desktop", "JetBrains Compose"]
summary: "JetBrains declarative Kotlin UI framework sharing Compose-based interfaces across Android, iOS, desktop, and web targets."
primary_category: "application-engineering"
subcategory: "mobile-frameworks"
tags: ["open-source", "mobile", "desktop", "cross-platform", "components", "typed"]
maintainer: {name: "JetBrains", type: "company", url: "https://www.jetbrains.com"}
external_ids: {context7_id: "/JetBrains/compose-multiplatform", github_repo: "JetBrains/compose-multiplatform"}
links:
  official_site: "https://www.jetbrains.com/kotlin-multiplatform/"
  documentation: "https://www.jetbrains.com/help/kotlin-multiplatform-dev/compose-multiplatform-getting-started.html"
  repository: "https://github.com/JetBrains/compose-multiplatform"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source framework from JetBrains."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["android", "ios", "linux", "macos", "windows"]
languages: ["Kotlin"]
software_status:
  state: "active"
  note: "Compose Multiplatform versions track Kotlin and AndroidX Compose releases; pin the Compose compiler/plugin versions together."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.13.0"
  tracked_majors:
    - major: '1'
      status: current
      released_at: "2021-12-01"
fit:
  use_when:
    - {statement: "You are building Android, iOS, and/or desktop UIs in Kotlin and want to share declarative Compose UI code across targets.", evidence_ids: ["ev-002"]}
    - {statement: "You want desktop Compose windows and mobile Compose screens from a Kotlin Multiplatform project structure.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your stack is TypeScript/React and sharing web components matters more than Kotlin-native UI compilation.", evidence_ids: ["ev-002"]}
    - {statement: "You need fully native platform widgets everywhere and cannot accept a Compose-rendered UI layer.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Shared Compose UI reduces duplicate screens across Kotlin targets, but each platform still needs native entry points, lifecycle, and testing.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:flutter", relation: "alternative_to", conditions: "Compose Multiplatform shares Kotlin Compose UI; Flutter shares Dart UI rendered by its own engine.", status: "conditional", evidence_ids: ["ev-002"]}
  - target_id: "tech:kotlin"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Compose Multiplatform projects are Kotlin Multiplatform projects with shared Kotlin Compose UI code."
    status: "verified"
    evidence_ids: ["ev-005"]
  - target_id: "tech:gradle"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Compose Multiplatform is added and built through the Compose Multiplatform Gradle plugin in Gradle builds."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_access"]
  trust_notes: "Review Gradle plugins and dependencies as supply chain code, pin versions in the version catalog, and apply OS/store signing guidance per target."
evidence:
  - id: "ev-001"
    claim: "Compose Multiplatform is distributed under the Apache-2.0 License in the JetBrains/compose-multiplatform repository."
    source_url: "https://github.com/JetBrains/compose-multiplatform"
    source_tier: "tier1_official_primary"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "JetBrains Compose Multiplatform getting-started documentation describes adding Compose to Kotlin Multiplatform projects for mobile and desktop."
    source_url: "https://www.jetbrains.com/help/kotlin-multiplatform-dev/compose-multiplatform-getting-started.html"
    source_tier: "tier1_official_primary"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official JetBrains/compose-multiplatform release v1.13.0 confirms latest stable version 1.13.0."
    source_url: "https://github.com/JetBrains/compose-multiplatform/releases/tag/v1.13.0"
    source_tier: "tier1_official_primary"
    version_scope: "1.13.0"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official JetBrains/compose-multiplatform releases page publishes the release history used for tracked majors."
    source_url: "https://github.com/JetBrains/compose-multiplatform/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "JetBrains Compose Multiplatform getting-started documentation describes adding Compose Multiplatform to a Kotlin Multiplatform project using the Compose Multiplatform Gradle plugin."
    source_url: "https://www.jetbrains.com/help/kotlin-multiplatform-dev/compose-multiplatform-getting-started.html"
    source_tier: "tier1_official_primary"
    version_scope: "current"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "JetBrains Compose Multiplatform getting-started documentation describes building the project with Gradle through the Compose Multiplatform Gradle plugin."
    source_url: "https://www.jetbrains.com/help/kotlin-multiplatform-dev/compose-multiplatform-getting-started.html"
    source_tier: "tier1_official_primary"
    version_scope: "current"
    observed_at: "2026-12-15"
unknowns: []
spec:
  domain: "cross_platform_ui"
  primary_languages: ["Kotlin"]
  rendering_or_execution_model: "Compose declarative UI compiled/run per target (Android/iOS/Desktop/Web)"
  install_command: "Add the JetBrains Compose Multiplatform Gradle plugin and dependencies (see official getting-started docs)"
  routing_model: "app_managed_navigation"
  deployment_targets: ["android", "ios", "desktop_jvm", "web_wasm"]
  built_in_capabilities: ["declarative_ui", "material_components", "resources", "preview_tooling"]
---

# Compose Multiplatform

## Overview
Compose Multiplatform is JetBrains' Kotlin declarative UI framework that extends Jetpack Compose beyond Android. Shared composables can target Android, iOS, desktop, and web, while each platform still provides its own application entry point, lifecycle integration, and distribution packaging.

## When to use
- Kotlin teams sharing UI screens across Android/iOS and desktop from one Compose codebase.
- Desktop utilities and mobile apps where material components and previews speed development.

## When to avoid
- TypeScript/JavaScript teams that want to share components with a web frontend.
- Apps that must use platform-native widgets directly rather than Compose-rendered UI.

## Installation and setup
There is no single installer; add the Compose Multiplatform Gradle plugin and dependencies as the official getting-started guide describes, then build with Gradle:

```bash
./gradlew :composeApp:assembleRelease  # Android example; run the desktop/mobile task for your target
```

## Configuration and usage
Write a shared composable that compiles for Compose targets:

```kotlin
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable

@Composable
fun Greeting() {
    Text("Hello, Compose Multiplatform")
}
```

## Limitations and trade-offs
- Platform entry points, permissions, and lifecycle code remain per-target even when screens are shared.
- Version compatibility spans Kotlin, Compose compiler/plugin, and AndroidX Compose releases.

## Security and trust
- Pin Gradle plugin and library versions and audit dependencies like any build-time code execution.
- Follow each store/OS signing and sandboxing requirement for shipped binaries.

## Version notes
- Exact stable version not recorded here; always pair the Compose plugin/compiler with the documented Kotlin version.
- Expect AndroidX Compose API changes to flow into Multiplatform releases.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Apache-2.0 license | https://github.com/JetBrains/compose-multiplatform | 2026-12-11 |
| `ev-002` | JetBrains Compose Multiplatform getting-started | https://www.jetbrains.com/help/kotlin-multiplatform-dev/compose-multiplatform-getting-started.html | 2026-12-11 |

**Unknowns:** Exact latest Compose Multiplatform version was not verified in this revision; check JetBrains release notes and the Kotlin version matrix.
