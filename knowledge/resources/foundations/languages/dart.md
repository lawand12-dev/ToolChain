---
schema_version: "2.0.0"
id: "tech:dart"
record_revision: 2
kind: "language"
name: "Dart"
aliases: []
summary: "Statically typed, sound-null-safe language targeting mobile, web, and desktop, best known as the language behind Flutter."
primary_category: "foundations"
subcategory: "languages"
tags: ["open-source", "dart", "typed", "cross-platform", "mobile", "compiler"]
maintainer: {"name": "Google", "type": "company", "url": "https://dart.dev"}
external_ids:
  github_repo: "dart-lang/sdk"
links:
  official_site: "https://dart.dev"
  documentation: "https://dart.dev/language"
  repository: "https://github.com/dart-lang/sdk"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "BSD-3-Clause", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "BSD-3-Clause licensed open-source SDK.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "android", "ios", "browser", "cross-platform"]
languages: ["Dart"]
software_status:
  state: "active"
  replaced_by: null
  note: "Compiles ahead-of-time to native code and to JavaScript/WebAssembly for the web."
verification: {"status": "partially_verified", "last_verified_at": "2026-12-15", "review_interval_days": 180}
versions: {"scheme": "semver", "latest_stable": "3.14.3", "lts": null, "tracked_majors": [{"major": "3", "status": "current", "released_at": null}]}
fit:
  use_when:
    - statement: "You build Flutter mobile/desktop apps or compile-to-web apps and want one statically typed language across targets."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a general-purpose backend language with a deep server ecosystem, or no Flutter/mobile surface exists in the project."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Sound null safety and multi-target compilation come at the cost of a Google-driven roadmap and a smaller non-Flutter ecosystem."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:swift", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Dart and Swift are both modern, statically typed languages used for mobile app development.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {target_id: "tech:flutter", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "Dart is the application language used to build Flutter interfaces for mobile, web, and desktop.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:kotlin", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "Both are modern statically typed languages for mobile development, with Dart targeting Flutter and Kotlin targeting Android and JVM platforms.", status: "conditional", evidence_ids: ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": [], "trust_notes": null}
evidence:
  - {"id": "ev-001", "claim": "The dart-lang/sdk repository LICENSE states Dart is distributed under the BSD 3-clause license.", "source_url": "https://github.com/dart-lang/sdk/blob/main/LICENSE", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official Dart docs describe Dart as a statically typed language with sound null safety, isolates for concurrency, and multiple compile targets.", "source_url": "https://dart.dev/language", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 3.14.3 confirmed via Official Dart SDK archive VERSION file for stable channel (URL scheme documented on dart.dev/tools/sdk/archive): version 3.14.3, date 2026-12-08. (accessed 2026-12-12).", "source_url": "https://storage.googleapis.com/dart-archive/channels/stable/release/latest/VERSION", "source_tier": "tier1_official_primary", "version_scope": "3.14.3", "observed_at": "2026-12-12"}
unknowns:
  - "The exact latest stable Dart release minor version was not recorded; check dart.dev/tools/sdk/releases before pinning."
spec:
  paradigms: ["object-oriented", "functional", "imperative", "concurrent"]
  typing_discipline: "static, strong, type-inferred, sound null safety"
  memory_model: "generational garbage collection; isolates share no mutable state"
  execution_modes: ["ahead_of_time_native", "just_in_time", "javascript", "webassembly"]
  standard_body: "Google Dart team"
  package_ecosystems: ["pub.dev"]
  interop_targets: ["native code via dart:ffi", "JavaScript interop", "platform channels"]
  edition_or_spec: "Dart language specification"
---

# Dart

## Overview
Dart is a statically typed, sound-null-safe language with a class-based object model, async/await, and isolate-based concurrency with no shared mutable memory. The Dart VM runs JIT during development and ahead-of-time native compilation for release, while dart2js/dart2wasm target the web. Flutter is its flagship framework across mobile, desktop, and web.

## When to use
- You build Flutter mobile/desktop apps or compile-to-web apps and want one statically typed language across targets.
- Flutter applications, pub.dev package libraries, and compile-to-JavaScript/WebAssembly front ends.

## When to avoid
- You need a general-purpose backend language with a deep server ecosystem, or no Flutter/mobile surface exists in the project.
- Backend-only systems where the Dart server ecosystem and hiring pool are thinner than dominant alternatives.

## Installation and setup
Install the Dart SDK (Homebrew cask shown; direct SDK downloads are also official):
```bash
brew install --cask dart-sdk
dart --version
```

## Configuration and usage
A minimal Dart program:
```dart
void main() {
  print('Hello from Dart');
}
```

## Limitations and trade-offs
- Non-Flutter ecosystems (CLI tooling, server frameworks) are considerably smaller than those of rival languages.
- Isolate concurrency forbids shared mutable state, which changes familiar threading patterns.
- Sound null safety and multi-target compilation come at the cost of a Google-driven roadmap and a smaller non-Flutter ecosystem.

## Security and trust
- Dart code runs locally or in the browser sandbox; native FFI is the trust boundary to audit.
- Keep the SDK and pub dependencies patched and pin versions in `pubspec.lock` for reproducible builds.

## Version notes
- Dart 3 established sound null safety as mandatory; exact latest stable minor was not recorded (see unknowns).
- Run `dart migrate`-style tooling notes from release notes when upgrading across major language versions.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The dart-lang/sdk repository LICENSE states Dart is distributed under the BSD 3-clause license. | github.com/dart-lang/sdk/blob/main/LICENSE | 2026-12-11 |
| `ev-002` | Official Dart docs describe Dart as a statically typed language with sound null safety, isolates for concurrency, and multiple compile targets. | dart.dev/language | 2026-12-11 |

**Unknowns:** The exact latest stable Dart release minor version was not recorded; check dart.dev/tools/sdk/releases before pinning.
