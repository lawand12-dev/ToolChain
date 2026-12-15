---
schema_version: "2.0.0"
id: "tech:karate"
record_revision: 2
kind: "library"
name: "Karate"
aliases: ["karate-core"]
summary: "Karate is an open-source test automation framework combining API testing, mocks, performance, and UI/browser automation in a Gherkin-like syntax on the JVM."
primary_category: "quality-security"
subcategory: "browser-e2e-testing"
tags: ["open-source", "testing", "e2e-testing", "browser-automation", "api-first", "ci-cd", "local-first"]
maintainer:
  name: "Karate Labs"
  type: "company"
  url: "https://karatelabs.io"
external_ids:
  github_repo: "karatelabs/karate"
links:
  official_site: "https://karatelabs.io"
  documentation: "https://docs.karatelabs.io/"
  repository: "https://github.com/karatelabs/karate"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/karatelabs/karate/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source JVM test automation framework."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Java", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Karate 1.x runs on the JVM (Maven/Gradle) with feature files and a standalone jar option."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.1.4"
  lts: null
  tracked_majors:
    - major: '1'
      status: current
      released_at: "2024-08-05"
fit:
  use_when:
    - statement: "A team wants API contract+E2E tests, stub/mock servers, and optional UI tests in one syntax runnable in CI."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Pure front-end browser suites where Playwright is simpler, or non-JVM shops unwilling to run a JVM test harness."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "One framework for API, mocks, perf, and UI with built-in parallel runner, balanced against its DSL and JVM runtime."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:playwright"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare Karate API/UI feature files with Playwright code-driven browser tests."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:cypress"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare Karate combined API/UI automation with Cypress browser-focused E2E tests."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:java"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Karate v2 requires Java 21 or later for virtual threads support."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "Maven"
  openssf_scorecard: null
  permissions_required: ["local_test_execution", "outbound_network"]
  trust_notes: "Karate feature files and JS expressions execute locally; use test endpoints/data and only load trusted configuration."
evidence:
  - id: "ev-001"
    claim: "Karate is released on GitHub under the MIT license."
    source_url: "https://github.com/karatelabs/karate"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Karate documentation describes API testing, feature syntax, parallel runner, and UI automation."
    source_url: "https://docs.karatelabs.io/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official karatelabs/karate release v2.1.4 confirms latest stable version 2.1.4."
    source_url: "https://github.com/karatelabs/karate/releases/tag/v2.1.4"
    source_tier: "tier1_official_primary"
    version_scope: "2.1.4"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official karatelabs/karate releases page publishes the 2.x release history used for tracked majors."
    source_url: "https://github.com/karatelabs/karate/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Karate installation documentation states Karate v2 requires Java 21 or later for virtual threads support."
    source_url: "https://docs.karatelabs.io/getting-started/install-dependencies/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable Karate version was not pinned in this entry; check Maven Central/GitHub releases before pinning."
  - "Maven coordinates changed from com.intuit.karate to io.karatelabs in newer releases; verify for your version."
spec:
  package_ecosystem: "maven"
  package_name: "io.karatelabs:karate-core"
  install_command: "mvn dependency:get -Dartifact=io.karatelabs:karate-core:LATEST"
  module_formats: ["maven", "jar"]
---

# Karate

## Overview
Karate is a JVM-based test-automation framework that unifies API testing, test doubles/mocks, performance testing, and UI automation. Tests are written as Gherkin-like `.feature` files with a combined DSL and JavaScript expressions, runnable via JUnit, a standalone jar, or Maven/Gradle plugins.

## When to use
- API-first regression suites with contract-style feature files and mock servers in the same harness.
- Teams wanting one parallel runner for API plus browser/UI checks.

## When to avoid
- Browser-only projects where Playwright/Cypress give a lighter, typed-code experience.
- Stacks where adding a JVM runner to CI is disproportionate.

## Installation and setup
Add Karate via Maven (or download the standalone jar):

```bash
mvn archetype:generate -DarchetypeGroupId=io.karatelabs -DarchetypeArtifactId=karate-archetype
# or run the standalone jar:
java -jar karate.jar feature.feature
```

## Configuration and usage
Write an API feature test:

```
Feature: Example API
  Scenario: fetch user
    Given url 'https://example.org/api/users/1'
    When method get
    Then status 200
    And match response.name == 'Ada'
```

Run with JUnit/Maven (`mvn test`) or the standalone jar for quick checks.

## Limitations and trade-offs
- The DSL/JS hybrid is powerful but hides normal Java test tooling; debug feature steps accordingly.
- UI automation and perf modules extend scope; adopt only the parts you need.

## Security and trust
- Feature files can embed hosts/credentials; keep secrets in env/config, never committed features.
- Mock servers and UI drivers run locally; bind them to test networks only.

## Version notes
- Karate coordinates and modules evolved across 1.x; verify groupId/artifact for the version you pin on Maven Central.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Karate is released on GitHub under the MIT license. | https://github.com/karatelabs/karate | 2026-12-11 |
| `ev-002` | Official Karate documentation describes API testing, feature syntax, parallel runner, and UI automation. | https://docs.karatelabs.io/ | 2026-12-11 |

**Unknowns:** Exact latest stable Karate version was not pinned in this entry; check Maven Central/GitHub releases before pinning. Maven coordinates changed from com.intuit.karate to io.karatelabs in newer releases; verify for your version.
