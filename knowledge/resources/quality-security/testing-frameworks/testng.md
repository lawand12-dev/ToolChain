---
schema_version: "2.0.0"
id: "tech:testng"
record_revision: 2
kind: "library"
name: "TestNG"
aliases: ["testng-java"]
summary: "TestNG is a Java testing framework providing annotations, data providers, grouping, parameterization, and parallel/dependency execution, commonly run alongside or instead of JUnit."
primary_category: "quality-security"
subcategory: "testing-frameworks"
tags: ["open-source", "testing", "unit-testing", "java", "ci-cd", "local-first"]
maintainer:
  name: "TestNG contributors"
  type: "community"
  url: "https://testng.org"
external_ids:
  github_repo: "cbeust/testng"
links:
  official_site: "https://testng.org"
  documentation: "https://testng.org/doc/index.html"
  repository: "https://github.com/cbeust/testng"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/cbeust/testng/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source Java testing framework published on Maven Central."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Java", "Kotlin"]
software_status:
  state: "active"
  replaced_by: null
  note: "Annotation-driven suites (@Test, @DataProvider, groups, listeners) executable via TestNG XML suites or build-tool providers."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "7.12.0"
  lts: null
  tracked_majors:
    - major: '7'
      status: current
      released_at: "2022-05-18"
fit:
  use_when:
    - statement: "Legacy/enterprise Java suites already structured around TestNG data providers, groups, and suite XML."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Greenfield Java/Kotlin suites standardising on JUnit 5 extensions, parameterized tests, and ecosystem tooling."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Suite XML plus annotations create two configuration surfaces; teams must pick which one owns parallelism/grouping."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:junit"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare TestNG annotations/data providers/parallel modes with JUnit 5 extensions and parameterization."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:java"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "TestNG targets Java/JVM codebases integrated through Maven/Gradle test providers."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:maven"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "TestNG runs integrated with Maven via Surefire/Failsafe test providers per its README."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "Maven"
  openssf_scorecard: null
  permissions_required: ["local_test_execution", "workspace_read"]
  trust_notes: "Tests execute JVM code locally; run untrusted repositories only in isolated CI and pin Maven dependencies."
evidence:
  - id: "ev-001"
    claim: "TestNG is released on GitHub under the Apache-2.0 license."
    source_url: "https://github.com/cbeust/testng"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official TestNG documentation describes annotations, data providers, groups, suite XML, and parallel execution."
    source_url: "https://testng.org/doc/index.html"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official testng-team/testng GitHub release 7.12.0 confirms latest stable version 7.12.0; the repository formerly at cbeust/testng redirects to testng-team/testng."
    source_url: "https://github.com/testng-team/testng/releases/tag/7.12.0"
    source_tier: "tier1_official_primary"
    version_scope: "7.12.0"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official testng-team/testng GitHub releases page publishes the 7.x release history used for tracked majors; the repository formerly at cbeust/testng redirects to testng-team/testng."
    source_url: "https://github.com/testng-team/testng/releases"
    source_tier: "tier1_official_primary"
    version_scope: "7.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official TestNG README documents configuring Maven Surefire or Failsafe properties for TestNG runs."
    source_url: "https://github.com/testng-team/testng/blob/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable TestNG version was not pinned in this entry; check Maven Central/GitHub releases before pinning."
  - "TestNG XML suite defaults (thread counts, listeners) vary by configuration; verify for the pinned version."
spec:
  package_ecosystem: "Maven Central"
  package_name: "org.testng:testng"
  install_command: "mvn dependency:get -Dartifact=org.testng:testng"
  module_formats: ["jar", "maven"]
---

# TestNG

## Overview
TestNG is a Java test framework inspired by JUnit/nUnit but annotation-centric: `@Test`, `@DataProvider`, `@Before*`/`@After*` lifecycle methods, groups, dependencies, and expectations are declared on methods, then orchestrated from optional `testng.xml` suites with parallel modes and listeners.

## When to use
- Legacy/enterprise Java suites already structured around TestNG data providers, groups, and suite XML.
- Suites needing built-in parallel/dependency orchestration and HTML reporting without extra extensions.

## When to avoid
- Greenfield Java/Kotlin suites standardising on JUnit 5 extensions, parameterized tests, and ecosystem tooling.
- Non-JVM stacks; TestNG requires a JVM runtime and Maven/Gradle provider wiring.

## Installation and setup
Declare TestNG as a test dependency for your pinned version (Maven shown; Gradle equivalent in the docs):

```bash
mvn dependency:get -Dartifact=org.testng:testng
```

```xml
<!-- pom.xml -->
<dependency>
  <groupId>org.testng</groupId>
  <artifactId>testng</artifactId>
  <version>VERSION</version>
  <scope>test</scope>
</dependency>
```

## Configuration and usage
Write an annotation-driven test with a data provider:

```java
import org.testng.annotations.DataProvider;
import org.testng.annotations.Test;
import static org.testng.Assert.assertEquals;

public class CalculatorTest {
  @DataProvider(name = "sums")
  public Object[][] sums() {
    return new Object[][] {{2, 3, 5}, {0, 0, 0}, {-1, 1, 0}};
  }

  @Test(dataProvider = "sums")
  public void adds(int a, int b, int expected) {
    assertEquals(Calculator.add(a, b), expected);
  }
}
```

Run via Maven/Gradle test providers or a `testng.xml` suite (`<suite parallel="methods" thread-count="4">`) for grouped/parallel orchestration and listeners.

## Limitations and trade-offs
- Suite XML plus annotations create two configuration surfaces; teams must pick which one owns parallelism/grouping.
- Ecosystem momentum (extensions, IDE tooling, docs) sits with JUnit 5 for new suites.

## Security and trust
- Tests execute project JVM code locally; treat untrusted repos as code execution in CI.
- Pin TestNG and provider versions; review listeners/initializers as code, since they run in the test JVM.

## Version notes
- TestNG minors can tighten default behaviours (timeouts, listener handling); pin versions and diff suite results on upgrade.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | TestNG is released on GitHub under the Apache-2.0 license. | https://github.com/cbeust/testng | 2026-12-11 |
| `ev-002` | Official TestNG documentation describes annotations, data providers, groups, suite XML, and parallel execution. | https://testng.org/doc/index.html | 2026-12-11 |

**Unknowns:** Exact latest stable TestNG version was not pinned in this entry; check Maven Central/GitHub releases before pinning. TestNG XML suite defaults (thread counts, listeners) vary by configuration; verify for the pinned version.
