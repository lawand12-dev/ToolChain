---
schema_version: "2.0.0"
id: "tech:spock"
record_revision: 2
kind: "library"
name: "Spock"
aliases: ["spock-groovy"]
summary: "Spock is a testing and specification framework for Java/Groovy applications on JUnit Platform, providing block-structured specifications, data tables, mocks, and stubs."
primary_category: "quality-security"
subcategory: "testing-frameworks"
tags: ["open-source", "testing", "unit-testing", "java", "ci-cd", "local-first"]
maintainer:
  name: "Spock contributors"
  type: "community"
  url: "https://spockframework.org"
external_ids:
  github_repo: "spockframework/spock"
links:
  official_site: "https://spockframework.org"
  documentation: "https://spockframework.org/spock/docs/"
  repository: "https://github.com/spockframework/spock"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/spockframework/spock/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source Java/Groovy specification framework published on Maven Central."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Groovy", "Java"]
software_status:
  state: "active"
  replaced_by: null
  note: "Specifications extend Specification with given/when/then blocks, unrolled data tables, and Mock()/Stub() interactions, run via JUnit Platform."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.5"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2009-03-05"
fit:
  use_when:
    - statement: "Java/Groovy services wanting readable specifications, data tables, and integrated mocks/stubs."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Pure-Java stacks without Groovy on the test classpath, where JUnit 5 + Mockito is the lower-friction default."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Requires Groovy on the test classpath and a compatible Groovy/JUnit trio; version skew is the common failure mode."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:junit"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Spock specifications execute on the JUnit Platform alongside JUnit 5 tests."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:groovy"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Spock specs are written in Groovy against Java production code."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:java"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Spock 2.x requires Java 8+ per the official README note."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "Maven"
  openssf_scorecard: null
  permissions_required: ["local_test_execution", "workspace_read"]
  trust_notes: "Specifications execute JVM/Groovy code locally; run untrusted repositories only in isolated CI and pin Spock modules."
evidence:
  - id: "ev-001"
    claim: "Spock is released on GitHub under the Apache-2.0 license."
    source_url: "https://github.com/spockframework/spock"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Spock documentation describes specifications, given/when/then blocks, data tables, and mock/stub interactions."
    source_url: "https://spockframework.org/spock/docs/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official spockframework/spock release spock-2.5 corresponds to recorded latest stable version 2.5 for spock-core."
    source_url: "https://github.com/spockframework/spock/releases/tag/spock-2.5"
    source_tier: "tier1_official_primary"
    version_scope: "2.5"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official spockframework/spock releases page publishes the 2.x release history used for tracked majors."
    source_url: "https://github.com/spockframework/spock/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Spock README describes Spock as a testing and specification framework for Java and Groovy applications and notes Spock 2.x requires Java 8+."
    source_url: "https://raw.githubusercontent.com/spockframework/spock/master/README.adoc"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable Spock version was not pinned in this entry; check Maven Central/GitHub releases before pinning."
  - "Spock/Groovy/JUnit version compatibility matrix changes per release; verify the trio for the pinned Spock major."
spec:
  package_ecosystem: "Maven Central"
  package_name: "org.spockframework:spock-core"
  install_command: "mvn dependency:get -Dartifact=org.spockframework:spock-core"
  module_formats: ["jar", "maven"]
---

# Spock

## Overview
Spock is a testing/specification framework for Java and Groovy applications built on JUnit Platform. Tests are specifications extending `Specification`, written with explicit given/when/then/expect blocks, data tables (`where:` blocks with `@Unroll`), and first-class `Mock()`/`Stub()` interactions instead of external mocking libraries.

## When to use
- Java/Groovy services wanting readable specifications, data tables, and integrated mocks/stubs.
- Teams already on Groovy build tooling that want richer assertions than plain JUnit + Mockito wiring.

## When to avoid
- Pure-Java stacks without Groovy on the test classpath, where JUnit 5 + Mockito is the lower-friction default.
- Kotlin-first suites where Kotest's spec styles/property testing fit the language better.

## Installation and setup
Add spock-core (and spock-junit-platform for JUnit Platform builds) for your pinned version:

```bash
mvn dependency:get -Dartifact=org.spockframework:spock-core
```

```xml
<!-- pom.xml: spock-core + spock-junit-platform, test scope -->
<dependency>
  <groupId>org.spockframework</groupId>
  <artifactId>spock-core</artifactId>
  <version>VERSION</version>
  <scope>test</scope>
</dependency>
```

## Configuration and usage
Write a specification with a data table:

```groovy
import spock.lang.Specification
import spock.lang.Unroll

class CalculatorSpec extends Specification {
    @Unroll
    def "#a + #b == #expected"() {
        expect:
        Calculator.add(a, b) == expected

        where:
        a | b | expected
        2 | 3 | 5
        0 | 0 | 0
    }
}
```

Run via the JUnit Platform provider in Maven/Gradle (`./gradlew test`); use `Mock(Service)` interactions in `then:` blocks instead of separate mocking setup where Spock mocks suffice.

## Limitations and trade-offs
- Requires Groovy on the test classpath and a compatible Groovy/JUnit trio; version skew is the common failure mode.
- Mock-heavy specifications can hide weak assertions; keep `expect:` blocks asserting real outcomes.

## Security and trust
- Specifications execute JVM/Groovy code locally; treat untrusted repos as code execution in CI.
- Pin Spock/Groovy versions together and review custom extensions/listeners as test-JVM code.

## Version notes
- Spock majors track Groovy and JUnit Platform majors; read the compatibility table before upgrading any of the three.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Spock is released on GitHub under the Apache-2.0 license. | https://github.com/spockframework/spock | 2026-12-11 |
| `ev-002` | Official Spock documentation describes specifications, given/when/then blocks, data tables, and mock/stub interactions. | https://spockframework.org/spock/docs/ | 2026-12-11 |

**Unknowns:** Exact latest stable Spock version was not pinned in this entry; check Maven Central/GitHub releases before pinning. Spock/Groovy/JUnit version compatibility matrix changes per release; verify the trio for the pinned Spock major.
