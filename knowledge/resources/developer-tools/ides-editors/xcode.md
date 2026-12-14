---
schema_version: "2.0.0"
id: "tech:xcode"
record_revision: 1
kind: "developer_tool"
name: "Xcode"
aliases: ["apple xcode"]
summary: "Apple's official IDE for macOS and iOS development, integrating Swift and Objective-C editing, Interface Builder, simulators, signing, and App Store delivery."
primary_category: "developer-tools"
subcategory: "ides-editors"
tags: ["editor", "mobile", "desktop"]
maintainer:
  name: "Apple"
  type: "company"
  url: "https://developer.apple.com"
links:
  official_site: "https://developer.apple.com/xcode/"
  documentation: "https://developer.apple.com/documentation/xcode"
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "free"
  summary: "Proprietary Apple product distributed through the App Store and Apple developer downloads; no SPDX licence applies."
  status: "unknown"
platforms: ["macos"]
languages: ["Swift", "Objective-C"]
software_status:
  state: "active"
  note: "Apple's proprietary macOS-only IDE; required toolchain for native Apple platform development and submission."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "27.2"
  tracked_majors: []
fit:
  use_when:
    - {statement: "You ship native macOS, iOS, watchOS, or tvOS payloads and need Apple's compiler, interface builders, simulators, and signing flow.", evidence_ids: ["ev-002"]}
    - {statement: "You need Instruments-based profiling and the official debugger for Swift or Objective-C code.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You develop for Linux, Windows, or server stacks, where Xcode is unavailable and VS Code-oriented toolchains fit.", evidence_ids: ["ev-002"]}
    - {statement: "You only need to edit Swift scripts cross-platform without Apple SDKs or the iOS simulator.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "The only complete Apple-platform toolchain, traded against macOS-only availability and Apple proprietary terms.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:vscode", relation: "alternative_to", conditions: "Both are GUI editors; Xcode is Apple-platform-only with the full Apple toolchain, VS Code is cross-platform via extensions.", status: "verified", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  permissions_required: ["workspace_filesystem", "xcodebuild_subprocesses", "signing_identities"]
  trust_notes: "Build phases and schemes from cloned projects execute shell scripts; review project.pbxproj build phases and keep signing identities restricted."
evidence:
  - {id: "ev-001", claim: "Apple's official Xcode page describes the IDE, Swift/Objective-C support, interface builders, simulators, and distribution tooling under Apple's proprietary terms.", source_url: "https://developer.apple.com/xcode/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Apple's official Xcode documentation covers projects, schemes, debugging, testing, and distribution workflows.", source_url: "https://developer.apple.com/documentation/xcode", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 27.2 confirmed via Official Apple Xcode 27.2 release notes page; release-notes index lists 27.2 as newest under Xcode 27. Xcode 27.3 appears only as RC on Apple news/releases page. See caveats. (accessed 2026-12-12).", "source_url": "https://developer.apple.com/documentation/xcode-release-notes/xcode-27_2-release-notes", "source_tier": "tier1_official_primary", "version_scope": "27.2", "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "Official pricing page states: Xcode is listed as Free on the official Apple App Store page (Mac only). (accessed 2026-12-12).", "source_url": "https://apps.apple.com/us/app/xcode/id497799835", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:xcode: license.spdx (source: https://developer.apple.com/xcode/).'
    source_url: https://developer.apple.com/xcode/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable Xcode version number was not pinned for this record on 2026-12-11; version identifiers move with macOS SDK releases."
  - "Apple Developer Program fees and App Store terms were not verified for this record."
spec:
  interface: "gui"
  install_methods: ["app_store", "developer_download", "xcodebuild"]
  primary_workflows: ["apple_platform_development", "simulator_debugging", "code_signing", "app_store_delivery"]
  config_files: ["*.xcodeproj", "*.xcworkspace", "Podfile", "Package.swift"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: true
---

# Xcode

## Overview

Xcode is Apple's integrated development environment for macOS and iOS-family platforms. It bundles the Swift and Objective-C compilers, Interface Builder and SwiftUI previews, the iOS/macOS simulators, LLDB debugging, Instruments profiling, and code signing plus App Store submission flows. It is the mandatory toolchain for native Apple platform releases.

## When to use

- You ship native macOS, iOS, watchOS, or tvOS payloads and need Apple's compiler, interface builders, simulators, and signing flow.
- You need Instruments-based profiling and the official debugger for Swift or Objective-C code.

## When to avoid

- You develop for Linux, Windows, or server stacks, where Xcode is unavailable and VS Code-oriented toolchains fit.
- You only need to edit Swift scripts cross-platform without Apple SDKs or the iOS simulator.

## Installation and setup

Install Xcode from the App Store or Apple developer downloads, then accept the licence and select components:

```bash
xcodebuild -version
xcodebuild -license accept || true
```

## Configuration and usage

Command-line builds use schemes; a Swift Package manifest remains the portable piece shared with CI:

```bash
swift build
swift test
```

On a Mac, `xcodebuild -project App.xcodeproj -scheme App build` reproduces the IDE build in CI.

## Limitations and trade-offs

- macOS-only: unavailable on Linux and Windows, which blocks pure open-source CI for Apple targets.
- Large downloads and frequent SDK-size updates; pin Xcode versions in CI images deliberately.
- Simulator fidelity is not a replacement for physical-device testing before release.

## Security and trust

- Scheme build phases in cloned `.xcodeproj` files run arbitrary shell scripts; review them before building untrusted projects.
- Restrict access to signing certificates and provisioning profiles; Xcode accesses the macOS keychain.

## Version notes

- Exact latest stable version was not pinned for this record; check `xcodebuild -version` on the target Mac and Apple's release notes.
- Xcode is proprietary Apple software; no SPDX identifier is recorded.

## Sources and unknowns

| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Xcode product page | developer.apple.com | 2026-12-11 |
| `ev-002` | Official Xcode documentation | developer.apple.com | 2026-12-11 |

**Unknowns:** Exact latest stable Xcode version number was not pinned for this record on 2026-12-11; version identifiers move with macOS SDK releases. Apple Developer Program fees and App Store terms were not verified for this record.
