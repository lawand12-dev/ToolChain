---
schema_version: "2.0.0"
id: "tech:kotlin"
record_revision: 1
kind: "language"
name: "Kotlin"
aliases: []
summary: "Statically typed JVM language with null safety and Java interoperability, targeting Android, backend services, and multiplatform code."
primary_category: "foundations"
subcategory: "languages"
tags: ["open-source", "typed", "java", "cross-platform", "mobile", "compiler"]
maintainer: {"name": "JetBrains", "type": "company", "url": "https://www.jetbrains.com"}
external_ids:
  github_repo: "JetBrains/kotlin"
links:
  official_site: "https://kotlinlang.org"
  documentation: "https://kotlinlang.org/docs/home.html"
  repository: "https://github.com/JetBrains/kotlin"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "Apache-2.0", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "Apache-2.0 licensed open-source language and compiler.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "android", "cross-platform"]
languages: ["Kotlin", "Java"]
software_status:
  state: "active"
  replaced_by: null
  note: "Runs on the JVM, compiles natively, and targets JavaScript/WebAssembly via multiplatform tooling."
verification: {"status": "partially_verified", "last_verified_at": "2026-12-11", "review_interval_days": 180}
versions: {"scheme":"semver","latest_stable":"2.5.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2016-03-17","eol_at":"2024-05-21"},{"major":"2","status":"current","released_at":"2024-05-21"}]}
fit:
  use_when:
    - statement: "You build Android apps or JVM backend services and want concise, null-safe code with full Java library interoperability."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a language with no JVM heritage or vendor toolchain, or your stack forbids JetBrains tooling and the Kotlin compiler."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Excellent Java interop and null safety come with a heavier compiler and a second JVM-era ecosystem to staff and maintain."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:java", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Kotlin compiles to JVM bytecode and interoperates bidirectionally with Java libraries and frameworks.", "status": "verified", "evidence_ids": ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": [], "trust_notes": null}
evidence:
  - {"id": "ev-001", "claim": "The JetBrains/kotlin repository is licensed under the Apache License 2.0.", "source_url": "https://github.com/JetBrains/kotlin/blob/master/LICENSE.txt", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official Kotlin docs describe Kotlin for JVM, Android, multiplatform, and native targets with Java interoperability.", "source_url": "https://kotlinlang.org/docs/home.html", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 2.5.0 confirmed via Official JetBrains Kotlin GitHub releases: 'Kotlin 2.5.0 Latest' (v2.5.0). (accessed 2026-12-12).", "source_url": "https://github.com/JetBrains/kotlin/releases", "source_tier": "tier1_official_primary", "version_scope": "2.5.0", "observed_at": "2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:kotlin: versions.tracked_majors (source: https://github.com/JetBrains/kotlin/releases).'
    source_url: https://github.com/JetBrains/kotlin/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://endoflife.date/api/v1/products/kotlin/releases/1.9). endoflife.date product ''kotlin'' (https://endoflife.date/api/v1/products/kotlin), latest cycle ''2.5'', observed 2…'
    source_url: https://endoflife.date/api/v1/products/kotlin/releases/1.9
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "The exact latest stable Kotlin release minor version was not recorded; check kotlinlang.org/releases before pinning."
spec:
  paradigms: ["object-oriented", "functional", "imperative"]
  typing_discipline: "static, strong, type-inferred, with null safety"
  memory_model: "managed runtime garbage collection on JVM/native/JS targets"
  execution_modes: ["jvm_bytecode", "ahead_of_time_native", "javascript", "webassembly"]
  standard_body: "Kotlin Foundation / JetBrains"
  package_ecosystems: ["Maven Central", "Gradle Plugin Portal"]
  interop_targets: ["Java", "JNI", "JavaScript"]
  edition_or_spec: "Kotlin language specification (null-safe)"
---

# Kotlin

## Overview
Kotlin is a statically typed, null-safe language designed for the JVM and fully interoperable with Java, also compiling to native code, JavaScript, and WebAssembly. It emphasizes concise data classes, coroutines, and extension functions while making null a type-system concern rather than a runtime surprise. It is the preferred language for Android application development.

## When to use
- You build Android apps or JVM backend services and want concise, null-safe code with full Java library interoperability.
- Android applications, Spring/Ktor JVM services, and shared multiplatform business logic.

## When to avoid
- You need a language with no JVM heritage or vendor toolchain, or your stack forbids JetBrains tooling and the Kotlin compiler.
- Platforms where a non-JVM native toolchain is required and Kotlin/Native maturity or hiring pool does not fit.

## Installation and setup
Install the Kotlin compiler via Homebrew on macOS (SDKMAN and distro packages offer the same `kotlin` command):
```bash
brew install kotlin
kotlin -version
```

## Configuration and usage
A minimal Kotlin program:
```kotlin
fun main() {
    println("Hello from Kotlin")
}
```

## Limitations and trade-offs
- The Kotlin compiler is slower and heavier than comparable JVM toolchains on large modules.
- Kotlin/Native and Kotlin/Wasm targets have smaller ecosystems than the JVM target.
- Excellent Java interop and null safety come with a heavier compiler and a second JVM-era ecosystem to staff and maintain.

## Security and trust
- Kotlin code running on the JVM inherits JVM sandboxing assumptions; enable null safety (the default) and audit Java interop boundaries.
- Keep the compiler and standard library patched; pin versions in the build rather than using floating toolchains.

## Version notes
- Kotlin releases follow a semver-like train; exact latest stable minor was not recorded (see unknowns).
- Check migration guides before major upgrades, especially for compiler plugin and Gradle version coupling.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The JetBrains/kotlin repository is licensed under the Apache License 2.0. | github.com/JetBrains/kotlin/blob/master/LICENSE.txt | 2026-12-11 |
| `ev-002` | Official Kotlin docs describe Kotlin for JVM, Android, multiplatform, and native targets with Java interoperability. | kotlinlang.org/docs/home.html | 2026-12-11 |

**Unknowns:** The exact latest stable Kotlin release minor version was not recorded; check kotlinlang.org/releases before pinning.
