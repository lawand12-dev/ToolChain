---
schema_version: "2.0.0"
id: "tech:gradle"
record_revision: 2
kind: "runtime_toolchain"
name: "Gradle"
aliases: []
summary: "Flexible JVM build automation managing dependencies from Maven Central and plugin portals, standard for Android and modern Java/Kotlin builds."
primary_category: "foundations"
subcategory: "package-managers"
tags: ["open-source", "java", "package-manager", "cli-first", "compiler", "cross-platform"]
maintainer: {"name": "Gradle Technologies", "type": "company", "url": "https://gradle.com"}
external_ids:
  github_repo: "gradle/gradle"
links:
  official_site: "https://gradle.org"
  documentation: "https://docs.gradle.org/current/userguide/userguide.html"
  repository: "https://github.com/gradle/gradle"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "Apache-2.0", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "Apache-2.0 licensed open-source build tool (Enterprise features are separate).", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Java", "Kotlin", "Groovy"]
software_status:
  state: "active"
  replaced_by: null
  note: "The Gradle Wrapper (gradlew) pins the build-tool version per project."
verification: {"status": "partially_verified", "last_verified_at": '2026-12-15', "review_interval_days": 180}
versions: {"scheme":"major_minor","latest_stable":"9.9.4","lts":null,"tracked_majors":[{"major":"4","status":"eol","released_at":"2017-12-06","eol_at":"2018-11-26"},{"major":"5","status":"eol","released_at":"2018-11-26","eol_at":"2019-11-08","snapshot_path":"knowledge/versions/tech-gradle/5.md","migration_url":"https://endoflife.date/api/v1/products/gradle/releases/4"},{"major":"6","status":"eol","released_at":"2019-11-08","eol_at":"2023-02-10","snapshot_path":"knowledge/versions/tech-gradle/6.md","migration_url":"https://endoflife.date/api/v1/products/gradle/releases/4"},{"major":"7","status":"eol","released_at":"2021-04-09","eol_at":"2025-07-31","snapshot_path":"knowledge/versions/tech-gradle/7.md","migration_url":"https://endoflife.date/api/v1/products/gradle/releases/4"},{"major":"8","status":"current","released_at":"2023-02-13"},{"major":"9","status":"current","released_at":"2025-07-31"}]}
fit:
  use_when:
    - statement: "You build JVM, Android, or Kotlin-multiplatform projects and need programmable builds, incremental compilation, and fast dependency resolution."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You maintain a legacy Maven-only estate with no appetite to migrate, or you want a fixed declarative lifecycle over a programmable API."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Speed and programmability versus a large configuration API surface (Kotlin/Groovy DSL) that can become its own codebase."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:java", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Gradle builds Java/JVM projects and resolves dependencies from Maven Central and other repositories.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:kotlin"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Gradle builds Kotlin projects/libraries alongside Java projects."
    status: "verified"
    evidence_ids: ["ev-006"]
  - target_id: "tech:github-actions"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Gradle builds run in GitHub Actions workflows, as listed in the README CI integration section."
    status: "verified"
    evidence_ids: ["ev-007"]
security: {"execution_model": "local_code", "osv_ecosystem": "Maven", "openssf_scorecard": null, "permissions_required": ["filesystem_read_write", "network_outbound"], "trust_notes": "Build scripts and plugins are arbitrary code: pin plugin versions and wrapper checksums, and review settings/plugin repositories."}
evidence:
  - {"id": "ev-001", "claim": "The gradle/gradle repository LICENSE states Gradle is distributed under the Apache License 2.0.", "source_url": "https://github.com/gradle/gradle/blob/master/LICENSE", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official Gradle user guide describes Gradle as a build automation tool with dependency management for JVM and multi-language builds.", "source_url": "https://docs.gradle.org/current/userguide/userguide.html", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "Official gradle/gradle release v9.9.4 publishes version 9.9.4."
    source_url: "https://github.com/gradle/gradle/releases/tag/v9.9.4"
    source_tier: "tier1_official_primary"
    version_scope: "9.9.4"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official gradle/gradle releases page publishes the Gradle release history used for tracked majors."
    source_url: "https://github.com/gradle/gradle/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official gradle/gradle releases page publishes the tracked 4.x through 9.x release history."
    source_url: "https://github.com/gradle/gradle/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Gradle README lists Kotlin among languages for which Gradle builds applications and links Kotlin library samples."
    source_url: "https://github.com/gradle/gradle/blob/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Gradle README states Gradle connects with popular CI tools including GitHub Actions."
    source_url: "https://github.com/gradle/gradle/blob/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "The exact latest stable Gradle minor release was not recorded; check gradle.org/releases before pinning a wrapper version."
spec:
  role: "package_manager"
  target_languages: ["Java", "Kotlin", "Groovy"]
  install_methods: ["gradle_wrapper", "sdkman", "homebrew"]
  lockfile_formats: ["gradle.lockfile"]
  supported_specs: ["Maven Central", "Gradle Plugin Portal"]
  native_targets: ["linux-x64", "darwin-arm64", "windows-x64"]
---

# Gradle

## Overview
Gradle is a programmable build automation system for the JVM world: builds are written in Kotlin or Groovy DSL, dependencies resolve from Maven Central and plugin portals, and incremental compilation plus build caching keep large builds fast. It is the required build tool for Android and the default for Kotlin multiplatform. The committed Wrapper pins the exact Gradle version per project.

## When to use
- You build JVM, Android, or Kotlin-multiplatform projects and need programmable builds, incremental compilation, and fast dependency resolution.
- Android apps, Kotlin/JVM services, and multi-module builds needing incremental builds and caching.

## When to avoid
- You maintain a legacy Maven-only estate with no appetite to migrate, or you want a fixed declarative lifecycle over a programmable API.
- Simple Maven estates where migration cost buys little, or polyglot native builds better served by CMake.

## Installation and setup
Install Gradle via Homebrew on macOS (projects normally commit the Wrapper instead of relying on a global install):
```bash
brew install gradle
gradle --version
```

## Configuration and usage
A minimal Kotlin DSL `build.gradle.kts`:
```kotlin
plugins {
    java
}

repositories {
    mavenCentral()
}

java {
    toolchain {
        languageVersion.set(JavaLanguageVersion.of(17))
    }
}
```

## Limitations and trade-offs
- Programmable builds can accrete into unmaintainable build-script complexity without discipline.
- Plugin/version coupling (Gradle, Kotlin, AGP) makes upgrades a coordinated exercise.
- Speed and programmability versus a large configuration API surface (Kotlin/Groovy DSL) that can become its own codebase.

## Security and trust
- Settings and build scripts execute arbitrary code; only apply plugins from trusted portals and pin versions.
- Generate and commit `gradle.lockfile` plus dependency verification metadata for supply-chain integrity.

## Version notes
- Gradle releases follow major.minor trains coupled to JVM/Android tooling; exact latest minor was not recorded (see unknowns).
- Upgrade via the Wrapper (`gradle wrapper --gradle-version ...`) and read the release notes for removed APIs.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The gradle/gradle repository LICENSE states Gradle is distributed under the Apache License 2.0. | github.com/gradle/gradle/blob/master/LICENSE | 2026-12-11 |
| `ev-002` | Official Gradle user guide describes Gradle as a build automation tool with dependency management for JVM and multi-language builds. | docs.gradle.org/current/userguide/userguide.html | 2026-12-11 |

**Unknowns:** The exact latest stable Gradle minor release was not recorded; check gradle.org/releases before pinning a wrapper version.
