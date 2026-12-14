---
schema_version: "2.0.0"
id: "tech:appium"
record_revision: 1
kind: "library"
name: "Appium"
aliases: ["appium-server"]
summary: "Appium is an open-source automation server and client libraries that drive native, hybrid, and mobile web apps on iOS and Android via the WebDriver protocol."
primary_category: "quality-security"
subcategory: "browser-e2e-testing"
tags: ["open-source", "testing", "e2e-testing", "mobile", "browser-automation", "local-first", "ci-cd"]
maintainer:
  name: "Appium Project"
  type: "community"
  url: "https://appium.io"
external_ids:
  context7_id: "/appium/appium"
  github_repo: "appium/appium"
links:
  official_site: "https://appium.io"
  documentation: "https://appium.io/docs/en/latest/"
  repository: "https://github.com/appium/appium"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/appium/appium/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source mobile automation project."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "ios", "android"]
languages: ["JavaScript", "TypeScript", "Python", "Java", "C#"]
software_status:
  state: "active"
  replaced_by: null
  note: "Appium 2 uses drivers (UiAutomator2/XCUITest) installed via the appium CLI; clients speak WebDriver."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "4.1.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2013-01-22'
    - major: '1'
      status: eol
      released_at: '2014-05-03'
      snapshot_path: "knowledge/versions/tech-appium/1.md"
      migration_url: "https://registry.npmjs.org/appium"
    - major: '2'
      status: unknown
      released_at: '2023-07-05'
    - major: '3'
      status: unknown
      released_at: '2025-08-18'
    - major: '4'
      status: current
      released_at: '2026-11-15'
fit:
  use_when:
    - statement: "A mobile team needs cross-platform native/hybrid app automation against iOS and Android devices, simulators, or emulators."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Pure web browser testing (Playwright/Cypress is usually faster) or React Native-only projects where Detox grey-box sync fits better."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Broad device and language coverage via WebDriver clients, balanced against driver/device infrastructure complexity."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:detox"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare Appium black-box WebDriver automation with Detox React Native grey-box tests."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:selenium"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Appium clients use WebDriver-style commands similar to Selenium."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: tech:ajv
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:ajv-formats
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:axios
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:lilconfig
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:lru-cache
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:normalize-package-data
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:semver
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:winston
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:ws
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:yaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["local_test_execution", "device_simulator_control", "outbound_network"]
  trust_notes: "Appium drives your own apps on devices you control; use test builds and dummy data, and audit driver plugins/extensions like code."
evidence:
  - id: "ev-001"
    claim: "Appium is released on GitHub under the Apache-2.0 license."
    source_url: "https://github.com/appium/appium"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Appium documentation describes installing the server, drivers, and WebDriver clients for iOS/Android automation."
    source_url: "https://appium.io/docs/en/latest/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "Latest stable version 4.1.0 confirmed via npm registry 'appium' package latest dist-tag: 4.1.0 (the appium/appium GitHub monorepo latest release tag is a subpackage, @appium/base-driver@11.0.3, so the npm appium package is the product version). (accessed…"
    source_url: https://www.npmjs.com/package/appium
    source_tier: tier1_official_primary
    version_scope: "4.1.0"
    observed_at: '2026-12-12'
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:appium: versions.tracked_majors (source: https://registry.npmjs.org/appium).'
    source_url: https://registry.npmjs.org/appium
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:ajv for tech:appium: npm registry dependencies of appium@4.1.0: 8.20.0 (source: https://registry.npmjs.org/appium).'
    source_url: https://registry.npmjs.org/appium
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:ajv-formats for tech:appium: npm registry dependencies of appium@4.1.0: 3.0.1 (source: https://registry.npmjs.org/appium).'
    source_url: https://registry.npmjs.org/appium
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:axios for tech:appium: npm registry dependencies of appium@4.1.0: 1.22.0 (source: https://registry.npmjs.org/appium).'
    source_url: https://registry.npmjs.org/appium
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:lilconfig for tech:appium: npm registry dependencies of appium@4.1.0: 3.1.5 (source: https://registry.npmjs.org/appium).'
    source_url: https://registry.npmjs.org/appium
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:lru-cache for tech:appium: npm registry dependencies of appium@4.1.0: 11.5.4 (source: https://registry.npmjs.org/appium).'
    source_url: https://registry.npmjs.org/appium
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:normalize-package-data for tech:appium: npm registry dependencies of appium@4.1.0: 9.0.0 (source: https://registry.npmjs.org/appium).'
    source_url: https://registry.npmjs.org/appium
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:semver for tech:appium: npm registry dependencies of appium@4.1.0: 7.8.6 (source: https://registry.npmjs.org/appium).'
    source_url: https://registry.npmjs.org/appium
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:winston for tech:appium: npm registry dependencies of appium@4.1.0: 3.19.0 (source: https://registry.npmjs.org/appium).'
    source_url: https://registry.npmjs.org/appium
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:ws for tech:appium: npm registry dependencies of appium@4.1.0: 8.23.1 (source: https://registry.npmjs.org/appium).'
    source_url: https://registry.npmjs.org/appium
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:yaml for tech:appium: npm registry dependencies of appium@4.1.0: 2.9.1 (source: https://registry.npmjs.org/appium).'
    source_url: https://registry.npmjs.org/appium
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/appium). npm time: major 0 last published 2019-06-27; major 2 first published 2020-06-29; zero publishes since || npm time: major 1 last publishe…'
    source_url: https://registry.npmjs.org/appium
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable Appium version was not pinned in this entry; check GitHub releases before pinning."
  - "Driver versions (UiAutomator2/XCUITest) and device OS versions constrain compatibility; verify per project."
spec:
  package_ecosystem: "npm"
  package_name: "appium"
  install_command: "npm install -g appium"
  module_formats: ["esm", "cjs"]
---

# Appium

## Overview
Appium is a cross-platform mobile test-automation server. A central Appium server delegates to platform drivers (such as UiAutomator2 for Android and XCUITest for iOS), while tests in many languages send WebDriver commands to automate native, hybrid, and mobile-web apps.

## When to use
- Native and hybrid iOS/Android apps needing one automation API across platforms.
- Regression suites run in CI against emulators, simulators, or a device farm.

## When to avoid
- Desktop/web-only products; a browser runner gives cheaper, faster coverage.
- Teams unwilling to maintain driver, SDK, and device infrastructure.

## Installation and setup
Install Appium and a platform driver:

```bash
npm install -g appium
appium driver install uiautomator2
appium --version
```

## Configuration and usage
Start the server, then drive a device from a WebDriver client. Capability names vary by driver major, for example:

```
appium server
# client: new session with platformName, deviceName,
# app (or appPackage/appActivity), automationName UiAutomator2
```

Use the pinned driver's capability documentation; iOS simulator runs require macOS/Xcode hosts.

## Limitations and trade-offs
- Driver, SDK, Xcode, and device-OS compatibility is a matrix you must maintain.
- Black-box UI automation is slower and more flake-prone than component tests; keep app builds testable.

## Security and trust
- Run tests only against test builds on controlled devices/simulators with dummy data.
- Appium plugins/extensions execute on the server host; only install trusted ones.

## Version notes
- Appium 2 moved drivers out of core; pin server and driver versions together and re-test after Xcode/Android SDK upgrades.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Appium is released on GitHub under the Apache-2.0 license. | https://github.com/appium/appium | 2026-12-11 |
| `ev-002` | Official Appium documentation describes installing the server, drivers, and WebDriver clients for iOS/Android automation. | https://appium.io/docs/en/latest/ | 2026-12-11 |

**Unknowns:** Exact latest stable Appium version was not pinned in this entry; check GitHub releases before pinning. Driver versions (UiAutomator2/XCUITest) and device OS versions constrain compatibility; verify per project.
