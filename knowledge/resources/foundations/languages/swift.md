---
schema_version: "2.0.0"
id: "tech:swift"
record_revision: 1
kind: "language"
name: "Swift"
aliases:
  - "Swift 6"
summary: "Apple-originated open-source language for iOS, macOS, and server-side apps with memory safety via ARC, value semantics, and strict concurrency."
primary_category: "foundations"
subcategory: "languages"
tags:
  - "open-source"
  - "typed"
  - "mobile"
  - "cross-platform"
maintainer:
  name: "Swift.org Contributors and Apple"
  type: "community"
  url: "https://www.swift.org"
external_ids:
  github_repo: "swiftlang/swift"
  context7_id: "/swiftlang/swift"
links:
  official_site: "https://www.swift.org"
  documentation: "https://www.swift.org/documentation/"
  repository: "https://github.com/swiftlang/swift"
  changelog: "https://github.com/swiftlang/swift/releases"
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids:
    - "ev-001"
pricing:
  model: "open_source_free"
  summary: "The Swift compiler and standard library are Apache-2.0 open source; Xcode distribution follows Apple terms."
  status: "verified"
  evidence_ids:
    - "ev-001"
platforms:
  - "macos"
  - "ios"
  - "linux"
  - "windows"
  - "cloud"
languages:
  - "Swift"
software_status:
  state: "active"
  replaced_by: null
  note: "Swift 6.4.x is the current stable line shipped with Xcode 27.1; Swift 6 language mode enforces strict concurrency."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "6.4.3"
  lts: null
  tracked_majors:
    - major: "6"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: "https://github.com/swiftlang/swift/releases"
fit:
  use_when:
    - statement: "You are building iOS, macOS, or visionOS apps, or Apple-platform libraries with SwiftUI and actors."
      evidence_ids:
        - "ev-002"
    - statement: "You need memory-safe native performance with value semantics and compile-time data-race checking."
      evidence_ids:
        - "ev-002"
  avoid_when:
    - statement: "Your target is Android or the web browser; Swift there is experimental at best."
      evidence_ids:
        - "ev-002"
    - statement: "You need manual memory control for kernels or embedded bare metal; prefer Rust, C, or Zig."
      evidence_ids:
        - "ev-002"
  tradeoffs:
    - statement: "Strict concurrency in Swift 6 catches data races at compile time but forces actor and Sendable refactors."
      evidence_ids:
        - "ev-003"
relationships:
  - target_id: "tech:flutter"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Native Apple-platform development versus Dart cross-platform UI from one codebase."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: ">=6.0"
    target_version_range: null
    conditions: "Official Swift container images run Swift-on-Linux servers and CI builds."
    status: "verified"
    evidence_ids:
      - "ev-004"
  - target_id: "tech:vscode"
    relation: "works_with"
    source_version_range: ">=6.0"
    target_version_range: null
    conditions: "SourceKit-LSP provides editor intelligence for Swift packages outside Xcode."
    status: "verified"
    evidence_ids:
      - "ev-002"
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
    - "native_compiler_toolchain"
  trust_notes: "Pin Swift Package dependencies by exact version or revision and review Package.swift plugin code before building."
evidence:
  - id: "ev-001"
    claim: "Swift compiler repository LICENSE.txt is the Apache License 2.0 text."
    source_url: "https://raw.githubusercontent.com/swiftlang/swift/main/LICENSE.txt"
    source_tier: "tier1_official_primary"
    version_scope: "all"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Swift.org documentation covers the language, concurrency, packages, and Apple-platform development."
    source_url: "https://www.swift.org/documentation/"
    source_tier: "tier1_official_primary"
    version_scope: "6.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Swift 6.4.3 release tag is published for the swiftlang/swift repository."
    source_url: "https://github.com/swiftlang/swift/releases/tag/swift-6.4.3-RELEASE"
    source_tier: "tier1_official_primary"
    version_scope: "6.4.3"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Swift repository README documents building the toolchain and official container-based workflows."
    source_url: "https://github.com/swiftlang/swift/blob/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: "6.x"
    observed_at: "2026-12-11"
unknowns:
  - "Swift on Windows and WebAssembly remain evolving targets; verify library support per release."
spec:
  paradigms:
    - "protocol-oriented"
    - "object-oriented"
    - "functional"
  typing_discipline: "static, strong, inferred with generics, protocols, and result builders"
  memory_model: "automatic reference counting with copy-on-write value semantics; no garbage collector"
  execution_modes:
    - "ahead_of_time_native"
    - "interpreted_repl"
  standard_body: "Swift.org open-source project (Apple-originated)"
  package_ecosystems:
    - "Swift Package Manager"
  interop_targets:
    - "C and Objective-C bridging"
    - "WebAssembly (experimental)"
  edition_or_spec: "Swift 6.4 language mode with strict concurrency"
---

# Swift

## Overview
Swift is Apple's open-source, statically typed language for iOS, macOS, and server-side Linux/Windows. Swift 6 enforces strict concurrency (actors, Sendable, data-race diagnostics at compile time), while structs with copy-on-write and automatic reference counting give memory safety without a garbage collector. Swift Package Manager is the built-in build and dependency system.

## When to use
- Native Apple-platform apps with SwiftUI and AppKit/UIKit interop.
- Swift-on-Linux services where you want native binaries and one language across client/server.

## When to avoid
- Android or browser targets as primary platforms.
- Bare-metal or manual-memory systems programming.

## Installation and setup
On macOS, install via Xcode 27.1 (ships Swift 6.4); on Linux use the official toolchain tarball:

```bash
swift --version
mkdir Hello && cd Hello && swift package init --type executable
```

## Configuration and usage
Actors and strict concurrency are the Swift 6 idiom:

```swift
actor BankAccount {
    private var balance: Decimal
    init(balance: Decimal) { self.balance = balance }
    func deposit(_ amount: Decimal) { balance += amount }
}

let account = BankAccount(balance: 100)
await account.deposit(50)
print("balance updated")
```

## Limitations and trade-offs
- Swift 6 strict concurrency surfaces Sendable errors across library boundaries until dependencies adopt Swift 6 mode.
- Reference-counted cycles need explicit `weak`/`unowned` discipline, unlike tracing-GC languages.
- Linux/Windows ecosystem maturity trails macOS for GUI and some system frameworks.

## Security and trust
- Pin SwiftPM dependencies to exact versions/commits in `Package.resolved` and commit the lockfile.
- Audit package plugins, which execute build-time code.

## Version notes
- `6.4.3` is the latest verified stable release (verified 2026-12-11 via swiftlang/swift release tags).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Apache-2.0 license | swift LICENSE.txt | 2026-12-11 |
| `ev-002` | Language and platform documentation | swift.org/documentation | 2026-12-11 |
| `ev-003` | Swift 6.4.3 release exists | GitHub release tag | 2026-12-11 |
| `ev-004` | Toolchain build and containers | swift README | 2026-12-11 |

**Unknowns:** Swift on Windows and WebAssembly remain evolving targets; verify library support per release.
