---
schema_version: "2.0.0"
id: "tech:testcafe"
record_revision: 2
kind: "library"
name: "TestCafe"
aliases: ["testcafe-e2e"]
summary: "TestCafe is a Node.js end-to-end testing library that drives real desktop/mobile browsers without WebDriver, using async/await test controller actions, assertions, and fixtures."
primary_category: "quality-security"
subcategory: "browser-e2e-testing"
tags: ["open-source", "testing", "e2e-testing", "browser-automation", "javascript", "nodejs", "ci-cd"]
maintainer:
  name: "DevExpress"
  type: "company"
  url: "https://testcafe.io"
external_ids:
  context7_id: "/DevExpress/testcafe"
  github_repo: "DevExpress/testcafe"
links:
  official_site: "https://testcafe.io"
  documentation: "https://testcafe.io/documentation/"
  repository: "https://github.com/DevExpress/testcafe"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/DevExpress/testcafe/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project by DevExpress; browser-provider/cloud services are separate offerings."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "browser"]
languages: ["JavaScript", "TypeScript"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "Maintenance mode: release cadence has slowed relative to Playwright/Cypress and new browser features land there first; verify recent releases before adopting for new suites."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.7.9"
  lts: null
  tracked_majors:
    - major: '1'
      status: current
      released_at: '2018-12-28'
fit:
  use_when:
    - statement: "An existing TestCafe suite needs continued maintenance, or a team wants async/await browser tests without a WebDriver/grid setup."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "New greenfield E2E suites where Playwright/Cypress browser coverage, ecosystem, and release cadence are stronger."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "No-WebDriver simplicity and unified test controller API, balanced against slower maintenance cadence and smaller ecosystem."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:playwright"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare TestCafe's no-WebDriver controller model with Playwright's multi-browser drivers for new suites."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:cypress"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare TestCafe fixtures/controller actions with Cypress's in-browser test runner."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:nodejs"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "TestCafe requires Node.js 16 or higher per its README and is installed with npm."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["browser_execution", "local_test_execution", "outbound_network"]
  trust_notes: "TestCafe drives browsers against your test/staging apps with dummy data; pin versions and audit browser-provider plugins as code."
evidence:
  - id: "ev-001"
    claim: "TestCafe is released on GitHub under the MIT license."
    source_url: "https://github.com/DevExpress/testcafe"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official TestCafe documentation/repository describes browser automation without WebDriver, test controller actions/assertions, and npm installation."
    source_url: "https://testcafe.io/documentation/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official DevExpress/testcafe GitHub release v3.7.9 confirms latest stable version 3.7.9."
    source_url: "https://github.com/DevExpress/testcafe/releases/tag/v3.7.9"
    source_tier: "tier1_official_primary"
    version_scope: "3.7.9"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official DevExpress/testcafe GitHub releases page publishes the 3.x release history used for tracked majors."
    source_url: "https://github.com/DevExpress/testcafe/releases"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official DevExpress/testcafe GitHub tags page lists released TestCafe version tags."
    source_url: "https://github.com/DevExpress/testcafe/tags"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official TestCafe repository README states to ensure Node.js version 16 or higher and installs TestCafe with npm install -g testcafe."
    source_url: "https://github.com/DevExpress/testcafe"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable TestCafe version and current maintenance cadence were not pinned here; check GitHub releases before adopting."
  - "Browser/version support and cloud browser-provider terms change; verify for the pinned major."
spec:
  package_ecosystem: "npm"
  package_name: "@testcafe/testcafe"
  install_command: "npm install --save-dev @testcafe/testcafe"
  module_formats: ["cjs", "esm"]
---

# TestCafe

## Overview
TestCafe is a Node.js end-to-end test library that automates real browsers (desktop, mobile, remote, cloud) without Selenium/WebDriver. Tests use a unified async/await test controller (`t`) for clicks, typing, expectations, and waits, organised into fixtures and tests, runnable locally or headless in CI.

## When to use
- Existing TestCafe suites that must be maintained/upgraded in place.
- Teams wanting simple async/await browser tests without operating a WebDriver grid.

## When to avoid
- New suites where Playwright/Cypress offer broader current browser/engine coverage and faster feature cadence.
- Projects needing deep native-driver protocol control (Appium/Selenium territory).

## Installation and setup
Install TestCafe locally and run a test file against a browser:

```bash
npm install --save-dev @testcafe/testcafe
npx testcafe chrome tests/
```

## Configuration and usage
Write a fixture test with the test controller:

```javascript
import { Selector } from '@testcafe/testcafe';

fixture('Login').page('https://example-staging.test/login');

test('user can sign in', async (t) => {
  await t
    .typeText('#email', 'tester@example.test')
    .typeText('#password', 'dummy-password')
    .click('#submit')
    .expect(Selector('h1').innerText).contains('Dashboard');
});
```

Use role/selectors and `.expect` assertions; keep credentials in CI secrets/test fixtures, never committed.

## Limitations and trade-offs
- Maintenance cadence has slowed: new browser capabilities and fixes arrive later than in Playwright/Cypress, so verify pinned-version support.
- Smaller plugin/reporter ecosystem than the leading E2E runners.

## Security and trust
- Point tests only at staging/test apps with dummy data and throwaway accounts.
- Browser-provider plugins execute in the runner; install only trusted, pinned providers.

## Version notes
- TestCafe majors change Node/browser support; check release notes and supported-browser matrix before upgrading.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | TestCafe is released on GitHub under the MIT license. | https://github.com/DevExpress/testcafe | 2026-12-11 |
| `ev-002` | Official TestCafe documentation/repository describes browser automation without WebDriver, test controller actions/assertions, and npm installation. | https://testcafe.io/documentation/ | 2026-12-11 |

**Unknowns:** Exact latest stable TestCafe version and current maintenance cadence were not pinned here; check GitHub releases before adopting. Browser/version support and cloud browser-provider terms change; verify for the pinned major.
