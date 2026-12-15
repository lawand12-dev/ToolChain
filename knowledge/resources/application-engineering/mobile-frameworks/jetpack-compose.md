---
schema_version: "2.0.0"
id: "tech:jetpack-compose"
record_revision: 2
kind: "framework"
name: "Jetpack Compose"
aliases: ["Compose (Android)", "AndroidX Compose"]
summary: "AndroidX declarative UI toolkit for native Android apps, building interfaces from Kotlin composable functions with state, theming, and previews."
primary_category: "application-engineering"
subcategory: "mobile-frameworks"
tags: ["mobile", "components", "typed", "frontend"]
maintainer: {name: "Google AndroidX Team", type: "company", url: "https://developer.android.com/compose"}
links: {official_site: "https://developer.android.com/compose", documentation: "https://developer.android.com/develop/ui/compose", repository: "https://github.com/androidx/androidx", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "free"
  summary: "Jetpack Compose ships as AndroidX libraries under Apache-2.0; no separate framework licence fee is documented here."
  status: "unknown"
  evidence_ids: ["ev-001"]
platforms: ["android"]
languages: ["Kotlin"]
software_status:
  state: "active"
  replaced_by: null
  note: "Compose library versions are published through the Compose BOM; pin the BOM rather than individual library versions."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: '1.13'
  lts: null
  tracked_majors: [{"major": "1", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You are building a native Android app in Kotlin and want declarative composable UI with state, theming, and previews.", evidence_ids: ["ev-002"]}
    - {statement: "Your team uses Android Studio and Navigation Compose for a single-activity native Android application.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your app must share one UI codebase across Android, iOS, and desktop; consider Compose Multiplatform or Flutter instead.", evidence_ids: ["ev-002"]}
    - {statement: "Your team is standardized on SwiftUI for Apple platforms or on a cross-platform Dart/React Native codebase.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Jetpack Compose maximizes native Android integration and Kotlin tooling, but this record covers Android only, not other platforms.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:kotlin", relation: "requires", status: "verified", conditions: "Jetpack Compose UI is written as Kotlin composable functions.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:compose-multiplatform", relation: "works_with", status: "conditional", conditions: "Compose Multiplatform reuses Jetpack Compose UI APIs to target platforms beyond Android.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:flutter", relation: "alternative_to", status: "conditional", conditions: "Flutter targets mobile, desktop, and web from Dart; Jetpack Compose targets native Android from Kotlin.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_access"]
  trust_notes: "Compose code runs on device: keep secrets in Android Keystore-backed storage, audit Gradle dependencies, and declare required permissions honestly in the manifest."
evidence:
  - {id: "ev-001", claim: "AndroidX sources including Jetpack Compose are distributed under the Apache License 2.0 in the androidx/androidx repository.", source_url: "https://github.com/androidx/androidx", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Android Developers documentation presents Jetpack Compose as the modern declarative toolkit for native Android UI in Kotlin.", source_url: "https://developer.android.com/develop/ui/compose", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official Android Developers blog states the Jetpack Compose November '26 release is stable, bringing version 1.13 across core Compose modules."
    source_url: "https://developer.android.com/blog/posts/jetpack-compose-november-2026-release"
    source_tier: "tier1_official_primary"
    version_scope: "1.13"
    observed_at: "2026-12-15"
unknowns:
  - "Exact current Compose BOM version was not pinned in this revision; check Android Developers Compose release notes."
  - "Exact per-library versions behind the BOM were not pinned; always resolve libraries through the BOM in Gradle."
spec:
  domain: "android_native_ui"
  primary_languages: ["Kotlin"]
  rendering_or_execution_model: "Declarative Kotlin composables executed by the Compose runtime and rendered to native Android UI"
  install_command: "Add the Jetpack Compose BOM and activity-compose dependencies in Gradle (see body)"
  routing_model: "single_activity_navigation_compose"
  deployment_targets: ["android"]
  built_in_capabilities: ["previews", "state", "theming", "accessibility", "animations", "material3"]
  starter_cli: null
---

# Jetpack Compose

## Overview
Jetpack Compose is AndroidX's declarative UI toolkit for Android.
Interfaces are written as Kotlin functions annotated with `@Composable`.
The Compose runtime tracks state reads and recomposes only affected UI.
Material 3 components, theming, and previews are part of the platform.
Navigation Compose handles single-activity destinations and back stacks.
This record covers Android Jetpack Compose, not Compose Multiplatform.

## When to use
- Native Android apps written in Kotlin with Android Studio.
- Screens needing previews, state hoisting, and Material 3 theming.
- Single-activity apps using Navigation Compose destinations.
- Teams wanting first-party Android UI guidance and accessibility APIs.
- See the fit evidence IDs in the frontmatter for the documented basis.

## When to avoid
- One UI codebase for Android, iOS, desktop, and web targets.
- Apple-platform apps where SwiftUI is the native fit.
- Legacy View-system codebases with no migration budget.
- Teams standardized on Flutter or React Native across vendors.

## Installation and setup
Jetpack Compose is added through Gradle, pinned by the Compose BOM.
Use the current BOM version from Android Developers release notes:

```kotlin
// build.gradle.kts (app module, illustrative versions only)
dependencies {
    val composeBom = platform("androidx.compose:compose-bom:2024.12.01")
    implementation(composeBom)
    implementation("androidx.activity:activity-compose:1.9.3")
    implementation("androidx.compose.material3:material3")
    implementation("androidx.navigation:navigation-compose:2.8.0")
}
```

## Configuration and usage
Declare a small composable screen with hoisted state:

```kotlin
@Composable
fun Greeting(name: String, modifier: Modifier = Modifier) {
    var count by remember { mutableIntStateOf(0) }
    Column(modifier) {
        Text(text = "Hello, $name")
        Button(onClick = { count++ }) {
            Text(text = "Clicked $count times")
        }
    }
}

@Preview(showBackground = true)
@Composable
fun GreetingPreview() {
    MaterialTheme { Greeting("Android") }
}
```

## Limitations and trade-offs
- Jetpack Compose targets Android; other platforms need another toolkit.
- Library versions interlock, so the BOM must be pinned as one unit.
- Recomposition performance needs profiling on large scrolling lists.
- Migrating large View codebases is incremental, not a rewrite switch.

## Security and trust
- Compose code runs on device with app permissions from the manifest.
- Store credentials in Keystore-backed storage, never hard-coded.
- Audit Gradle dependencies and pin the Compose BOM version.
- License claims are evidenced by ev-001; product claims by ev-002.

## Version notes
- Compose libraries ship through BOM releases with date-based numbers.
- Pin the BOM and let it align artifact versions.
- Exact latest BOM versions are not pinned where unverified; see Unknowns.
- Check AndroidX release notes before upgrading Kotlin or AGP.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | AndroidX including Compose is Apache-2.0 in androidx/androidx. | https://github.com/androidx/androidx | 2026-12-11 |
| `ev-002` | Android Developers presents Compose as Android's declarative UI toolkit. | https://developer.android.com/develop/ui/compose | 2026-12-11 |

**Unknowns:** Exact current Compose BOM version was not pinned in this revision; check Android Developers Compose release notes. Exact per-library versions behind the BOM were not pinned; always resolve libraries through the BOM in Gradle.
