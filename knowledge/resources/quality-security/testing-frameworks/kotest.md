---
schema_version: "2.0.0"
id: "tech:kotest"
record_revision: 2
kind: "library"
name: "Kotest"
aliases: ["kotest-kotlin"]
summary: "Kotest is a Kotlin testing framework with behaviour/spec styles, property-based testing, data-driven tests, and coroutine support running on JUnit Platform."
primary_category: "quality-security"
subcategory: "testing-frameworks"
tags: ["open-source", "testing", "unit-testing", "java", "ci-cd", "local-first"]
maintainer:
  name: "Kotest contributors"
  type: "community"
  url: "https://kotest.io"
external_ids:
  github_repo: "kotest/kotest"
links:
  official_site: "https://kotest.io"
  documentation: "https://kotest.io/docs/"
  repository: "https://github.com/kotest/kotest"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/kotest/kotest/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source Kotlin testing framework published on Maven Central."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Kotlin", "Java"]
software_status:
  state: "active"
  replaced_by: null
  note: "Runs on JUnit Platform via the JUnit 5 runner; property testing and spec styles are first-class modules."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "6.2.7"
  lts: null
  tracked_majors:
    - major: '2'
      status: eol
      released_at: '2020-08-26'
    - major: '4'
      status: unknown
      released_at: '2020-03-22'
    - major: '5'
      status: current
      released_at: '2021-11-24'
fit:
  use_when:
    - statement: "Kotlin/JVM services and libraries wanting spec-style tests plus property-based testing in one framework."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Plain Java suites where JUnit 5 alone is sufficient and Kotest's spec DSL adds no value."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Spec-style mental model differs from classic JUnit classes; teams must agree on one spec style per suite."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:junit"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Kotest suites execute through the JUnit Platform runner in Gradle/Maven builds."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:kotlin"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Kotest targets Kotlin/JVM codebases and Kotlin Multiplatform test sources."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:gradle"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Kotest quickstart documents JVM/Gradle setup; on Kotlin Multiplatform it leverages Gradle Test infrastructure."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: "Maven"
  openssf_scorecard: null
  permissions_required: ["local_test_execution", "workspace_read"]
  trust_notes: "Tests execute JVM/Kotlin code locally; run untrusted repositories only in isolated CI and pin test dependencies."
evidence:
  - id: "ev-001"
    claim: "Kotest is released on GitHub under the Apache-2.0 license."
    source_url: "https://github.com/kotest/kotest"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Kotest documentation describes spec styles, property-based testing, data-driven tests, and JUnit Platform execution."
    source_url: "https://kotest.io/docs/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official kotest/kotest release v6.2.7 confirms latest stable version 6.2.7."
    source_url: "https://github.com/kotest/kotest/releases/tag/v6.2.7"
    source_tier: "tier1_official_primary"
    version_scope: "6.2.7"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official kotest/kotest releases page publishes the versioned release history used for tracked majors."
    source_url: "https://github.com/kotest/kotest/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official kotest/kotest releases page lists versioned releases."
    source_url: "https://github.com/kotest/kotest/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Kotest quick start covers JVM/Gradle setup and notes that on Kotlin Multiplatform Kotest leverages the existing Gradle Test infrastructure."
    source_url: "https://kotest.io/docs/quickstart/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable Kotest version was not pinned in this entry; check Maven Central/GitHub releases before pinning."
  - "Kotest module layout (runner, property, assertions) varies by major; verify artifacts for the pinned version."
spec:
  package_ecosystem: "Maven Central"
  package_name: "io.kotest:kotest-runner-junit5"
  install_command: "mvn dependency:get -Dartifact=io.kotest:kotest-runner-junit5"
  module_formats: ["jar", "maven"]
---

# Kotest

## Overview
Kotest is a Kotlin/JVM testing framework. Tests are written as specs (StringSpec, FunSpec, BehaviorSpec, DescribeSpec) rather than plain JUnit classes, with built-in property-based testing, data-driven tables, matchers, coroutine support, and isolation/parallel execution modes, all discovered through its JUnit Platform runner.

## When to use
- Kotlin/JVM services and libraries wanting spec-style tests plus property-based testing in one framework.
- Teams wanting data-driven tables and coroutine-aware tests without bolting libraries onto JUnit assertions.

## When to avoid
- Plain Java suites where JUnit 5 alone is sufficient and Kotest's spec DSL adds no value.
- Non-JVM stacks; Kotest targets documented for JVM (and Multiplatform) only.

## Installation and setup
Add the JUnit 5 runner and assertions artifacts for your pinned Kotest version (Maven shown; Gradle equivalents in the docs):

```bash
mvn dependency:get -Dartifact=io.kotest:kotest-runner-junit5
```

```kotlin
// build.gradle.kts
testImplementation("io.kotest:kotest-runner-junit5:<kotest-version>")
testImplementation("io.kotest:kotest-assertions-core:<kotest-version>")
```

## Configuration and usage
Write a StringSpec with a data-driven table:

```kotlin
import io.kotest.core.spec.style.StringSpec
import io.kotest.matchers.shouldBe

class CalculatorSpec : StringSpec({
  "addition" {
    (2 + 3) shouldBe 5
  }
})
```

Run with `./gradlew test`; add `io.kotest:kotest-property` for KotestStringSpec/property checks and configure isolation/parallelism via project config or specs.

## Limitations and trade-offs
- Spec-style mental model differs from classic JUnit classes; teams must agree on one spec style per suite.
- Artifact set is modular (runner, property, assertions, extensions); missing modules surface as compile errors, not runtime hints.

## Security and trust
- Tests execute project JVM code locally; treat untrusted repos as code execution in CI.
- Pin Kotest/Maven Central artifacts and verify checksums via your build's dependency locking.

## Version notes
- Kotest majors rename modules and spec APIs; diff the migration guide before bumping the runner artifact.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Kotest is released on GitHub under the Apache-2.0 license. | https://github.com/kotest/kotest | 2026-12-11 |
| `ev-002` | Official Kotest documentation describes spec styles, property-based testing, data-driven tests, and JUnit Platform execution. | https://kotest.io/docs/ | 2026-12-11 |

**Unknowns:** Exact latest stable Kotest version was not pinned in this entry; check Maven Central/GitHub releases before pinning. Kotest module layout (runner, property, assertions) varies by major; verify artifacts for the pinned version.
