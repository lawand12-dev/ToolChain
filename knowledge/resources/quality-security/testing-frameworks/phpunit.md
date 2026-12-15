---
schema_version: "2.0.0"
id: "tech:phpunit"
record_revision: 2
kind: "developer_tool"
name: "PHPUnit"
aliases: ["phpunit/phpunit"]
summary: "PHP's standard xUnit test runner with assertions, data providers, mocks, code coverage, and phpunit.xml configuration for unit and integration tests."
primary_category: "quality-security"
subcategory: "testing-frameworks"
tags: ["open-source", "testing", "unit-testing", "cli-first", "local-first"]
maintainer:
  name: "PHPUnit Contributors"
  type: "community"
  url: "https://phpunit.de"
external_ids:
  github_repo: "sebastianbergmann/phpunit"
links:
  official_site: "https://phpunit.de"
  documentation: "https://docs.phpunit.de/en/11.5/"
  repository: "https://github.com/sebastianbergmann/phpunit"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/sebastianbergmann/phpunit/security/advisories"
license:
  spdx: "BSD-3-Clause"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "BSD-3-Clause open-source PHP test runner."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["PHP"]
software_status:
  state: "active"
  replaced_by: null
  note: "Reference PHP test runner; requires a PHP version matching the chosen PHPUnit major."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "13.5.2"
  lts: null
  tracked_majors:
    - major: '8'
      status: unknown
      released_at: "2024-07-10"
    - major: '9'
      status: unknown
      released_at: "2024-07-10"
    - major: '10'
      status: unknown
      released_at: "2024-07-03"
    - major: '11'
      status: unknown
      released_at: "2024-06-20"
    - major: '12'
      status: unknown
      released_at: "2025-02-07"
    - major: '13'
      status: current
      released_at: "2026-02-06"
fit:
  use_when:
    - statement: "A PHP codebase needs a standard xUnit runner with data providers, mock objects, and coverage reporting in CI."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need browser-driven end-to-end tests (use a browser automation tool) or you are on a PHP version older than the runner's requirement."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Deep framework integration (especially Laravel/Symfony test cases) comes with major-version PHP requirements that force coordinated upgrades."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:php"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "PHPUnit runs PHP test suites and integrates with Composer autoloading."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:composer"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "PHPUnit can be installed with Composer, as documented in the official PHPUnit installation docs."
    status: "verified"
    evidence_ids: ["ev-005"]
  - target_id: "tech:pytest"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "PHPUnit and Pytest are both unit-testing frameworks; PHPUnit targets PHP while Pytest targets Python."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: "Packagist"
  openssf_scorecard: null
  permissions_required: ["local_test_execution"]
  trust_notes: "Executes PHP test code locally; run untrusted pull requests in isolated CI containers."
evidence:
  - id: "ev-001"
    claim: "PHPUnit is released on GitHub under the BSD-3-Clause license."
    source_url: "https://github.com/sebastianbergmann/phpunit/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official documentation describes PHPUnit assertions, data providers, mocks, configuration, and running tests from the command line."
    source_url: "https://docs.phpunit.de/en/11.5/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official sebastianbergmann/phpunit release 13.5.2 confirms latest stable version 13.5.2."
    source_url: "https://github.com/sebastianbergmann/phpunit/releases/tag/13.5.2"
    source_tier: "tier1_official_primary"
    version_scope: "13.5.2"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official sebastianbergmann/phpunit releases page publishes the PHPUnit release history used for tracked majors."
    source_url: "https://github.com/sebastianbergmann/phpunit/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official PHPUnit installation documentation includes installing PHPUnit with Composer."
    source_url: "https://docs.phpunit.de/en/11.5/installation.html"
    source_tier: "tier1_official_primary"
    version_scope: "11.5"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Pytest documentation describes Pytest as a testing framework for Python."
    source_url: "https://docs.pytest.org/en/stable/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable PHPUnit version was not pinned in this entry; confirm the major matching your PHP version before installing."
  - "Exact PHP version floor per PHPUnit major needs checking against the release you select."
spec:
  interface: "cli"
  install_methods: ["composer require --dev phpunit/phpunit"]
  primary_workflows: ["unit_testing", "integration_testing", "coverage", "mocking"]
  config_files: ["phpunit.xml", "phpunit.xml.dist"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: true
---

# PHPUnit

## Overview
PHPUnit is the standard xUnit-style test runner for PHP. Test classes extend `PHPUnit\Framework\TestCase`, use rich assertions and data providers, and are discovered and run according to `phpunit.xml`, with optional code-coverage reporting.

## When to use
- PHP services and libraries needing unit/integration tests, mock objects, and data-driven cases.
- Laravel/Symfony projects whose framework test cases build on PHPUnit assertions and lifecycle.

## When to avoid
- Browser end-to-end flows, where Playwright or Cypress exercises a real browser instead.
- PHP versions too old for the PHPUnit major you want; upgrade PHP and PHPUnit together.

## Installation and setup
Install PHPUnit as a Composer dev dependency:

```bash
composer require --dev phpunit/phpunit
vendor/bin/phpunit --version
```

## Configuration and usage
Write a test case and run it through the PHPUnit CLI:

```php
<?php
use PHPUnit\Framework\TestCase;

final class CalculatorTest extends TestCase
{
    public function testAddsNumbers(): void
    {
        $this->assertSame(5, (new Calculator())->add(2, 3));
    }
}
```

```bash
vendor/bin/phpunit --testdox tests/CalculatorTest.php
```

## Limitations and trade-offs
- Each PHPUnit major drops older PHP versions; plan PHP and PHPUnit upgrades as one change.
- Mock-heavy tests can couple suites to implementation details if expectations mirror internal calls.

## Security and trust
- PHPUnit executes project code in-process; sandbox untrusted repositories in CI.
- Pin PHPUnit and dependencies in composer.lock and audit updates before merging.

## Version notes
- Release versions are not pinned in this entry; pick the PHPUnit major supported by your PHP version and check phpunit.de.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PHPUnit is released on GitHub under the BSD-3-Clause license. | https://github.com/sebastianbergmann/phpunit/blob/main/LICENSE | 2026-12-11 |
| `ev-002` | Official documentation describes PHPUnit assertions, data providers, mocks, configuration, and running tests from the command line. | https://docs.phpunit.de/en/11.5/ | 2026-12-11 |

**Unknowns:** Exact latest stable PHPUnit version was not pinned in this entry; confirm the major matching your PHP version before installing. Exact PHP version floor per PHPUnit major needs checking against the release you select.
