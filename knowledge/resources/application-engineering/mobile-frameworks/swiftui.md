---
schema_version: "2.0.0"
id: "tech:swiftui"
record_revision: 2
kind: "framework"
name: "SwiftUI"
aliases: ["SwiftUI framework"]
summary: "Apple declarative UI framework for building iOS, macOS, watchOS, and tvOS interfaces from Swift views and state."
primary_category: "application-engineering"
subcategory: "mobile-frameworks"
tags: ["mobile", "typed", "components", "cross-platform"]
maintainer: {name: "Apple", type: "company", url: "https://developer.apple.com"}
links:
  official_site: "https://developer.apple.com/swiftui/"
  documentation: "https://developer.apple.com/documentation/swiftui"
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "free"
  summary: "SwiftUI is included with Apple SDKs/Xcode; Apple platform terms apply and no separate framework license fee is documented here."
  status: "unknown"
  evidence_ids: ["ev-001"]
platforms: ["ios", "macos"]
languages: ["Swift"]
software_status:
  state: "active"
  note: "SwiftUI evolves with annual Apple OS releases; availability of some APIs depends on OS version."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You are building native Apple-platform interfaces (iOS/macOS/watchOS/tvOS) with declarative Swift views and two-way bindings.", evidence_ids: ["ev-002"]}
    - {statement: "You want previews, accessibility features, and system styling from building blocks that adapt across Apple platforms.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your app must run on Android or Windows with the same UI codebase; SwiftUI targets Apple platforms only.", evidence_ids: ["ev-002"]}
    - {statement: "Your team standardizes on Flutter, React Native, or another cross-platform toolkit for a single codebase across vendors.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "SwiftUI maximizes native Apple integration and previews, but platform availability and newer APIs vary by OS release and deployment target.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:swift", relation: "works_with", conditions: "SwiftUI views, app lifecycle, and state are written in Swift.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:flutter", relation: "alternative_to", conditions: "SwiftUI is Apple-only declarative UI; Flutter targets iOS/Android/desktop/web from Dart.", status: "conditional", evidence_ids: ["ev-002"]}
  - target_id: "tech:uikit"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "UIKit builds Apple interfaces imperatively while SwiftUI declares interfaces that are rendered from Swift state."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_access"]
  trust_notes: "Keep secrets and tokens in Keychain-backed storage, request only required entitlements, and follow Apple privacy manifests for SDKs."
evidence:
  - id: "ev-001"
    claim: "Apple presents SwiftUI on its official developer site as the framework for building declarative user interfaces with Swift."
    source_url: "https://developer.apple.com/swiftui/"
    source_tier: "tier1_official_primary"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Apple SwiftUI documentation describes views, app structure, state, and platform interfaces built with Swift."
    source_url: "https://developer.apple.com/documentation/swiftui"
    source_tier: "tier1_official_primary"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Apple's official SwiftUI page presents the framework for building declarative user interfaces with Swift across Apple platforms."
    source_url: "https://developer.apple.com/swiftui/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns: ["Exact latest stable version was not verified in this revision; check official releases.", "SwiftUI has no standalone version or open-source license; exact OS availability must be checked per API in Apple docs."]
spec:
  domain: "apple_platform_ui"
  primary_languages: ["Swift"]
  rendering_or_execution_model: "Declarative Swift views rendered by Apple platforms (iOS/macOS/watchOS/tvOS)"
  install_command: "Install Xcode on macOS and add SwiftUI in the Apple SDK (no separate package install)"
  routing_model: "NavigationStack_and_scene_based"
  deployment_targets: ["ios", "macos", "watchos", "tvos"]
  built_in_capabilities: ["previews", "accessibility", "bindings", "lists_and_navigation", "widgets_api"]
---

# SwiftUI

## Overview
SwiftUI is Apple's declarative framework for user interfaces across iOS, macOS, watchOS, and tvOS. Views describe UI from state, SwiftUI diffs and renders the result, and platform controls adapt appearance and behavior to each operating system.

## When to use
- Native Apple apps where platform conventions, previews, and deep OS integration matter.
- Multi-surface Apple products sharing Swift view code across iPhone, iPad, Mac, and Watch.

## When to avoid
- Android, Windows, or web targets from the same UI codebase.
- Teams without Swift/macOS build infrastructure (Xcode builds require macOS).

## Installation and setup
SwiftUI ships with Xcode/Apple SDKs on macOS; there is no separate package to install:

```bash
xcodebuild -version  # confirm Xcode and Apple SDKs are installed on macOS
```

## Configuration and usage
Declare an app and a root view in Swift:

```swift
import SwiftUI

@main
struct MyApp: App {
    var body: some Scene {
        WindowGroup { Text("Hello, SwiftUI") }
    }
}
```

## Limitations and trade-offs
- Newer SwiftUI APIs often require recent OS versions, forcing deployment-target trade-offs.
- UI code is Apple-platform-specific; cross-platform sharing needs another toolkit or platform-specific code.

## Security and trust
- Store credentials in Keychain, declare privacy usage strings honestly, and minimize entitlements.
- Audit third-party Swift packages and include required privacy manifests.

## Version notes
- SwiftUI APIs are tied to OS releases rather than a standalone semver version.
- Check `@available` annotations and release notes before using new components such as navigation APIs.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Apple SwiftUI official page | https://developer.apple.com/swiftui/ | 2026-12-11 |
| `ev-002` | Apple SwiftUI documentation | https://developer.apple.com/documentation/swiftui | 2026-12-11 |

**Unknowns:** Exact latest stable version was not verified in this revision; check official releases. SwiftUI has no standalone version or open-source license; exact OS availability must be checked per API in Apple docs.
