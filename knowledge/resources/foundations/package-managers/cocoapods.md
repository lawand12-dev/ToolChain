---
schema_version: "2.0.0"
id: "tech:cocoapods"
record_revision: 2
kind: "runtime_toolchain"
name: "CocoaPods"
aliases: []
summary: "Dependency manager for Swift and Objective-C projects fetching third-party libraries declared in a Podfile and integrating them into Xcode workspaces."
primary_category: "foundations"
subcategory: "package-managers"
tags: ["open-source", "mobile", "package-manager", "cli-first"]
maintainer: {"name": "CocoaPods Community", "type": "community", "url": "https://cocoapods.org"}
external_ids: {"github_repo": "CocoaPods/CocoaPods"}
links:
  official_site: "https://cocoapods.org"
  documentation: "https://guides.cocoapods.org/"
  repository: "https://github.com/CocoaPods/CocoaPods"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "MIT", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "MIT-licensed open-source tool.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["macos", "ios", "cross-platform"]
languages: ["Ruby"]
software_status:
  state: "active"
  replaced_by: null
  note: "Generates an Xcode workspace (`.xcworkspace`) with Pods projects from a Podfile/Podfile.lock."
verification: {"status": "partially_verified", "last_verified_at": '2026-12-15', "review_interval_days": 180}
versions: {"scheme": "semver", "latest_stable": "1.17.0", "lts": null, "tracked_majors": [{major: "0", status: "unknown", released_at: "2013-07-03"}, {major: "1", status: "current", released_at: "2016-05-10"}]}
fit:
  use_when:
    - statement: "You maintain an iOS/macOS app whose Swift/Objective-C dependencies are distributed as Pods and need deterministic integration into Xcode."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You start a greenfield Swift package where SwiftPM covers dependencies natively, or you need Android/web package management."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Mature iOS pod ecosystem and Xcode integration versus Ruby-toolchain overhead and legacy Podfile workspace complexity."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:swift", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "CocoaPods integrates Swift and Objective-C library dependencies into Xcode workspaces for Apple platforms.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:xcode"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "CocoaPods integrates pods into Xcode workspaces, creating or updating the workspace and adding the CocoaPods project on pod install."
    status: "verified"
    evidence_ids: ["ev-005"]
  - target_id: "tech:swiftpm"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "CocoaPods and SwiftPM both manage Apple-platform code dependencies; CocoaPods uses a Podfile and Xcode workspaces while SwiftPM uses package manifests integrated into Xcode."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write", "network_outbound"], "trust_notes": "Pod installs/scripts execute Ruby and shell build phases; audit Podfile `post_install` hooks and pin Podfile.lock in git."}
evidence:
  - {"id": "ev-001", "claim": "The CocoaPods/CocoaPods repository LICENSE states CocoaPods is distributed under the MIT License.", "source_url": "https://github.com/CocoaPods/CocoaPods/blob/master/LICENSE", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official CocoaPods guides describe CocoaPods as a dependency manager for Swift and Objective-C Cocoa projects using a Podfile.", "source_url": "https://guides.cocoapods.org/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {id: "ev-003", claim: "Official CocoaPods/CocoaPods release 1.17.0 publishes CocoaPods version 1.17.0.", source_url: "https://github.com/CocoaPods/CocoaPods/releases/tag/1.17.0", source_tier: "tier1_official_primary", version_scope: "1.17.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official CocoaPods/CocoaPods releases page publishes the CocoaPods release history used for tracked majors."
    source_url: "https://github.com/CocoaPods/CocoaPods/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official CocoaPods guides describe creating an Xcode workspace with pod install, stating CocoaPods creates or updates a workspace in Xcode and adds the CocoaPods project to the workspace."
    source_url: "https://guides.cocoapods.org/using/using-cocoapods.html"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Swift Package Manager README describes SwiftPM as a tool for managing distribution of Swift source code, dependencies, and versioning."
    source_url: "https://raw.githubusercontent.com/swiftlang/swift-package-manager/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "The exact latest stable CocoaPods release minor was not recorded; check cocoapods.org releases before pinning a version in CI."
spec:
  role: "package_manager"
  target_languages: ["Swift", "Objective-C"]
  install_methods: ["gem_install", "homebrew"]
  lockfile_formats: ["Podfile.lock"]
  supported_specs: ["Podfile/Podspec DSL", "CocoaPods trunk (cdn.cocoapods.org)"]
  native_targets: ["darwin-x64", "darwin-arm64"]
---

# CocoaPods

## Overview
CocoaPods is the long-established dependency manager for iOS and macOS apps. You declare libraries in a Ruby `Podfile`, run `pod install`, and CocoaPods downloads versioned Pods, generates an `.xcworkspace` with Pods projects, and records exact versions in `Podfile.lock`. Much of the legacy iOS library ecosystem is still distributed primarily as Pods.

## When to use
- You maintain an iOS/macOS app whose Swift/Objective-C dependencies are distributed as Pods and need deterministic integration into Xcode.
- Existing iOS apps and vendored ObjC/Swift libraries distributed only as Pods.

## When to avoid
- You start a greenfield Swift package where SwiftPM covers dependencies natively, or you need Android/web package management.
- New SwiftPM-native modules and any non-Apple platform work.

## Installation and setup
Install CocoaPods (macOS):
```bash
sudo gem install cocoapods
pod --version
```

## Configuration and usage
A minimal `Podfile`, applied with `pod install`:
```ruby
platform :ios, '15.0'

target 'HelloApp' do
  pod 'Alamofire', '~> 5.0'
end
```

## Limitations and trade-offs
- Requires a Ruby toolchain and generates large workspaces that slow Xcode indexing on big apps.
- Newer Swift libraries increasingly ship via SwiftPM; maintaining both systems adds integration friction.
- Mature iOS pod ecosystem and Xcode integration versus Ruby-toolchain overhead and legacy Podfile workspace complexity.

## Security and trust
- Review `post_install` hooks and script phases in Podfiles/podspecs: they run arbitrary Ruby/shell at install/build time.
- Commit `Podfile.lock` and install with `pod install --deployment` in CI for reproducible pods.

## Version notes
- CocoaPods follows semver; the exact latest stable minor was not recorded (see unknowns).
- Pin Ruby and CocoaPods versions in CI images; `pod install` output differs across CocoaPods majors.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The CocoaPods/CocoaPods repository LICENSE states CocoaPods is distributed under the MIT License. | github.com/CocoaPods/CocoaPods/blob/master/LICENSE | 2026-12-11 |
| `ev-002` | Official CocoaPods guides describe CocoaPods as a dependency manager for Swift and Objective-C Cocoa projects using a Podfile. | guides.cocoapods.org/ | 2026-12-11 |

**Unknowns:** The exact latest stable CocoaPods release minor was not recorded; check cocoapods.org releases before pinning a version in CI.
