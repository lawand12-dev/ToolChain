---
schema_version: "2.0.0"
id: "tech:swiftpm"
record_revision: 2
kind: "runtime_toolchain"
name: "Swift Package Manager"
aliases: []
summary: "Build system and package manager integrated with the Swift toolchain for declaring dependencies, building targets, and distributing Swift libraries."
primary_category: "foundations"
subcategory: "package-managers"
tags: ["package-manager", "compiler", "open-source", "cross-platform"]
maintainer: {name: "Swift.org", type: "foundation", url: "https://www.swift.org/"}
external_ids: {github_repo: "swiftlang/swift-package-manager"}
links:
  official_site: "https://www.swift.org/package-manager/"
  documentation: "https://www.swift.org/documentation/package-manager/"
  repository: "https://github.com/swiftlang/swift-package-manager"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "Apache-2.0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "Apache-2.0 licensed open-source package manager shipped with Swift.", status: "verified", evidence_ids: ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Swift"]
software_status:
  state: "active"
  replaced_by: null
  note: "SwiftPM ships with the Swift toolchain and is the standard Swift package and build tool."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "6.4.3", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2017-11-30"}]}
fit:
  use_when:
    - statement: "You develop Swift libraries or applications and declare dependencies and targets in a Package.swift manifest."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You build non-Swift projects, or need Gradle/Xcode project generation beyond SwiftPM's scope."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Zero-install Swift-native manifests and builds versus a Swift-only toolchain."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:swift", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "SwiftPM is integrated with the Swift toolchain for building and packaging Swift code.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:xcode", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Xcode integrates Swift Package Manager for resolving and building package dependencies.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:cargo", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "SwiftPM plays the Cargo-like role of manifest-driven build and package tool for Swift.", "status": "verified", "evidence_ids": ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "SwiftPM resolves and builds dependency code locally; audit Package.swift dependencies and pin versions in Package.resolved."}
evidence:
  - {"id": "ev-001", "claim": "The swiftlang/swift-package-manager repository LICENSE states SwiftPM is distributed under the Apache License 2.0.", "source_url": "https://github.com/swiftlang/swift-package-manager/blob/main/LICENSE.txt", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "swift.org describes Swift Package Manager as the tool integrated with Swift for managing packages and builds.", "source_url": "https://www.swift.org/package-manager/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 6.4.3 confirmed via Official Swift Package Manager GitHub releases: 'Swift 6.4.3 Release' marked Latest (tag swift-6.4.3-RELEASE). (accessed 2026-12-12).", "source_url": "https://github.com/swiftlang/swift-package-manager/releases", "source_tier": "tier1_official_primary", "version_scope": "6.4.3", "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official swiftlang/swift-package-manager releases page publishes the SwiftPM release history used for tracked majors."
    source_url: "https://github.com/swiftlang/swift-package-manager/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "The exact SwiftPM version shipped with your Swift toolchain was not recorded; check swift.org for your Swift release."
  - "Which external Swift package dependencies your project requires was not recorded."
spec:
  role: "package_manager"
  target_languages: ["Swift"]
  install_methods: ["bundled_with_swift", "source_build"]
  lockfile_formats: ["Package.resolved"]
  supported_specs: ["SwiftPM manifests", "Package.swift"]
  native_targets: ["linux-x64", "darwin-arm64", "windows-x64"]
---

# Swift Package Manager

## Overview
Swift Package Manager is the build system and package manager integrated with the Swift toolchain. Packages declare products, targets, and dependencies in a Package.swift manifest; SwiftPM fetches dependencies, resolves versions into Package.resolved, builds targets, and runs tests. It is the standard distribution mechanism for Swift libraries on Linux, macOS, and Windows.

## When to use
- You develop Swift libraries or applications and declare dependencies and targets in a Package.swift manifest.

## When to avoid
- You build non-Swift projects, or need Gradle/Xcode project generation beyond SwiftPM's scope.

## Installation and setup
SwiftPM ships with the Swift toolchain; verify it after installing Swift:
```bash
swift --version
swift package init --type executable
swift run
```

## Configuration and usage
A minimal Package.swift manifest for an executable target:
```swift
// swift-tools-version:5.9
import PackageDescription

let package = Package(
    name: "HelloApp",
    targets: [
        .executableTarget(name: "HelloApp")
    ]
)
```

## Limitations and trade-offs
- SwiftPM covers Swift packages only; mixed-language or Xcode projects often need additional tooling.
- Dependency resolution depends on upstream packages publishing SwiftPM-compatible manifests.
- Zero-install Swift-native manifests and builds versus a Swift-only toolchain.

## Security and trust
- SwiftPM resolves and builds dependency code locally; audit Package.swift dependencies and pin versions in Package.resolved.
- Pin the exact version you deploy and track upstream security advisories for your release line.

## Version notes
- SwiftPM releases track Swift toolchain versions; exact paired version was not recorded.
- Commit Package.resolved so dependency versions are reproducible across machines.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The swiftlang/swift-package-manager repository LICENSE states SwiftPM is distributed under the Apache License 2.0. | github.com/swiftlang/swift-package-manager/blob/main/LICENSE.txt | 2026-12-11 |
| `ev-002` | swift.org describes Swift Package Manager as the tool integrated with Swift for managing packages and builds. | www.swift.org/package-manager | 2026-12-11 |

**Unknowns:** The exact SwiftPM version shipped with your Swift toolchain was not recorded; check swift.org for your Swift release. Which external Swift package dependencies your project requires was not recorded.
