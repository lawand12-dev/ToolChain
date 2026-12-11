---
schema_version: 2.0.0
id: tech:junit
record_revision: 1
kind: developer_tool
name: JUnit Jupiter
aliases:
- JUnit 5
- JUnit 6
- junit-jupiter
summary: JVM test programming model on the JUnit Platform with annotations, assertions, parameterized tests, and extensions for Java and Kotlin.
primary_category: quality-security
subcategory: testing-frameworks
tags:
- open-source
- testing
- java
- unit-testing
maintainer:
  name: JUnit Team
  type: community
  url: https://junit.org
external_ids:
  purl: pkg:maven/org.junit.jupiter/junit-jupiter
  github_repo: junit-team/junit5
links:
  official_site: https://junit.org
  documentation: https://junit.org/junit5/docs/current/user-guide/
  repository: https://github.com/junit-team/junit5
  changelog: https://github.com/junit-team/junit5/releases
  security_advisories: https://github.com/junit-team/junit5/security/advisories
license:
  spdx: EPL-2.0
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: EPL-2.0 open-source test framework; no paid edition.
  status: verified
  evidence_ids:
  - ev-001
platforms:
- linux
- macos
- windows
languages:
- Java
- Kotlin
software_status:
  state: active
  replaced_by: null
  note: Actively maintained by the JUnit Team; 6.1.3 (successor to the JUnit 5 line) verified on 2026-12-11.
verification:
  status: verified
  last_verified_at: '2026-12-11'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 6.1.3
  lts: null
  tracked_majors:
  - major: '6'
    status: current
    released_at: '2026-08-07'
    eol_at: null
    snapshot_path: null
    migration_url: null
fit:
  use_when:
  - statement: You write JVM tests in Java or Kotlin and need the standard programming model with assertions, tagging, and extensions.
    evidence_ids:
    - ev-002
  - statement: You want parameterized tests, lifecycle callbacks, and condition-based disabling without a bespoke harness.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: Your tests are browser end-to-end flows; JUnit is a unit/component tool, not a browser driver.
    evidence_ids:
    - ev-002
  - statement: Your stack is non-JVM; use Mocha, Vitest, pytest, or the native test runner of your platform.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: The default JVM test model with deep IDE and build-tool integration, at the cost of JVM-only scope and annotation-driven magic.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:docker
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: JUnit suites commonly run inside CI container images with a JDK and Maven/Gradle caches mounted.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:github-actions
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: JUnit tests are typically executed in GitHub Actions (or similar CI) via Maven Surefire/Failsafe or Gradle test tasks.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:playwright
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Playwright is the browser end-to-end alternative/complement when real-browser verification is required.
  status: verified
  evidence_ids:
  - ev-002
security:
  execution_model: local_code
  osv_ecosystem: Maven
  openssf_scorecard: null
  permissions_required:
  - workspace_read_write
  - outbound_network
  trust_notes: JUnit runs your test bytecode in-process; only run tests from trusted code, pin junit-jupiter and engine versions in the BOM, and treat testcontainers/credentials hygiene as part of the suite.
evidence:
- id: ev-001
  claim: JUnit 6.1.3 (release tag r6.1.3) is published on GitHub by junit-team under the Eclipse Public License 2.0.
  source_url: https://github.com/junit-team/junit5/releases/tag/r6.1.3
  source_tier: tier1_official_primary
  version_scope: 6.1.3
  observed_at: '2026-12-11'
- id: ev-002
  claim: JUnit Jupiter is the programming model for writing tests on the JUnit Platform, succeeding the JUnit 5 line.
  source_url: https://junit.org
  source_tier: tier1_official_primary
  version_scope: 6.x
  observed_at: '2026-12-11'
- id: ev-003
  claim: The LICENSE.md file in the junit-team/junit5 repository is the Eclipse Public License 2.0 text.
  source_url: https://github.com/junit-team/junit5/blob/main/LICENSE.md
  source_tier: tier1_official_primary
  version_scope: 6.1.3
  observed_at: '2026-12-11'
unknowns:
- Whether the JUnit Platform console launcher artifacts you pin match the 6.1.3 Jupiter version should be confirmed in the Maven BOM for your build.
spec:
  interface: cli
  install_methods:
  - maven
  - gradle
  primary_workflows:
  - unit_testing
  - integration_testing
  - parameterized_testing
  - extension_model
  config_files:
  - pom.xml (org.junit.jupiter:junit-jupiter)
  - build.gradle.kts (testImplementation junit-jupiter)
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: true
---


# JUnit Jupiter

## Overview
JUnit Jupiter is the test-programming model running on the JUnit Platform. The 5.x line popularized annotation-driven tests (`@Test`, `@ParameterizedTest`, lifecycle callbacks, assumptions, and extensions); the current 6.x line continues that model under the same Jupiter artifacts. It is the standard unit and component test framework for Java and Kotlin on Maven and Gradle.

## When to use
- Default choice for JVM unit and component testing in Java/Kotlin services and libraries.
- Parameterized, tagged, and conditionally disabled tests with rich assertion libraries (AssertJ/Hamcrest) on top.
- CI-gated regression suites executed by Surefire/Failsafe or Gradle's test task.

## When to avoid
- Browser end-to-end verification, which belongs in Playwright or similar tools driving real browsers.
- Non-JVM languages; each platform has its own standard runner.

## Installation and setup
Add the pinned Jupiter aggregator dependency (Maven shown; Gradle uses the same coordinates via the JUnit BOM):

```bash
# pom.xml dependency: org.junit.jupiter:junit-jupiter:6.1.3 (test scope)
mvn -B test
```

## Configuration and usage
Write tests with Jupiter annotations and assertions; the platform discovers and executes them:

```java
package com.example;

import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;

class CalculatorTest {

  @Test
  void addsNumbers() {
    assertEquals(4, Calculator.add(2, 2));
  }

  @ParameterizedTest
  @CsvSource({"1, 1, 2", "2, 3, 5", "-1, 1, 0"})
  void addsParameterized(int a, int b, int expected) {
    assertEquals(expected, Calculator.add(a, b));
  }
}
```
Exclude engines or include tags via build configuration, for example Surefire includes in Maven:
```xml
<plugin>
  <groupId>org.apache.maven.plugins</groupId>
  <artifactId>maven-surefire-plugin</artifactId>
  <configuration>
    <includes>
      <include>**/*Test.java</include>
    </includes>
  </configuration>
</plugin>
```

## Limitations and trade-offs
- Jupiter 6.x succeeded the JUnit 5 line: audit custom extensions, vintage engine usage, and removed APIs before bumping majors.
- Annotation magic plus classpath scanning makes misconfigured suites silently run zero tests; assert test counts in CI.
- Test order and shared state hazards are yours to control with lifecycle management and isolation.

## Security and trust
- Tests execute arbitrary code from the repository with your CI credentials present; run untrusted fork code accordingly.
- Pin `junit-jupiter` (API + engine) coherently through the BOM and scan build plugins as dependencies.

## Version notes
- `6.1.3` is the latest verified stable release as of 2026-12-11 (GitHub tag r6.1.3, published 2026-08-07).
- This record replaces any "JUnit 5" naming: the Jupiter line moved to 6.x while keeping the same artifact family.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | JUnit 6.1.3 (release tag r6.1.3) is published on GitHub by junit-team under the Eclipse Public License 2.0. | https://github.com/junit-team/junit5/releases/tag/r6.1.3 | 2026-12-11 |
| `ev-002` | JUnit Jupiter is the programming model for writing tests on the JUnit Platform, succeeding the JUnit 5 line. | https://junit.org | 2026-12-11 |
| `ev-003` | The LICENSE.md file in the junit-team/junit5 repository is the Eclipse Public License 2.0 text. | https://github.com/junit-team/junit5/blob/main/LICENSE.md | 2026-12-11 |

**Unknowns:** Whether the JUnit Platform console launcher artifacts you pin match the 6.1.3 Jupiter version should be confirmed in the Maven BOM for your build.
