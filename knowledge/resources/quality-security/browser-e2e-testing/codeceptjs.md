---
schema_version: "2.0.0"
id: "tech:codeceptjs"
record_revision: 1
kind: "library"
name: "CodeceptJS"
aliases: ["codeceptjs-e2e"]
summary: "CodeceptJS is a Node.js end-to-end testing framework that wraps Playwright, WebDriverIO, Selenium, or Puppeteer helpers behind actor-based Scenario/Step APIs."
primary_category: "quality-security"
subcategory: "browser-e2e-testing"
tags: ["open-source", "testing", "e2e-testing", "browser-automation", "javascript", "nodejs", "ci-cd"]
maintainer:
  name: "CodeceptJS contributors"
  type: "community"
  url: "https://codecept.io"
external_ids:
  github_repo: "codeceptjs/CodeceptJS"
links:
  official_site: "https://codecept.io"
  documentation: null
  repository: "https://github.com/codeceptjs/CodeceptJS"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/codeceptjs/CodeceptJS/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source acceptance testing framework for Node.js."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "browser"]
languages: ["JavaScript", "TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actor (I) object abstracts the underlying driver helper (Playwright/WebDriverIO/Selenium/Puppeteer) behind Scenario steps and Page Objects."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "4.2.10"
  lts: null
  tracked_majors: []
fit:
  use_when:
    - statement: "Teams wanting one Scenario/Page Object style across swappable browser drivers (Playwright vs WebDriver)."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Suites that want the driver's native API surface (Playwright test) without an actor abstraction layer."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Actor abstraction hides driver specifics; driver-specific debugging falls back to the underlying helper docs."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:playwright"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "CodeceptJS can drive Playwright through its Playwright helper for browser E2E scenarios."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:webdriverio"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "CodeceptJS offers WebDriverIO/Selenium helpers for suites based on WebDriver bindings."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:testcafe"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare CodeceptJS actor/driver abstraction with TestCafe's built-in test controller model."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["browser_execution", "local_test_execution", "outbound_network"]
  trust_notes: "CodeceptJS drives browsers against your test/staging apps with dummy data; pin driver helpers and treat Page Objects as code."
evidence:
  - id: "ev-001"
    claim: "CodeceptJS is released on GitHub under the MIT license."
    source_url: "https://github.com/codeceptjs/CodeceptJS"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official CodeceptJS documentation describes helpers/drivers, the actor (I) API, Page Objects, and configuration."
    source_url: "https://codecept.io"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "GitHub latest release confirms codeceptjs/CodeceptJS latest stable version 4.2.10 (accessed 2026-12-12)."
    source_url: https://github.com/codeceptjs/CodeceptJS/releases/tag/4.2.10
    source_tier: tier2_registry_advisory
    version_scope: "4.2.10"
    observed_at: '2026-12-12'
unknowns:
  - "Exact latest stable CodeceptJS version was not pinned in this entry; check npm/GitHub releases before pinning."
  - "Helper/driver compatibility (Playwright/WebDriverIO versions) changes per release; verify the pinned combination."
spec:
  package_ecosystem: "npm"
  package_name: "codeceptjs"
  install_command: "npm install --save-dev codeceptjs"
  module_formats: ["cjs", "esm"]
---

# CodeceptJS

## Overview
CodeceptJS is a Node.js acceptance/end-to-end testing framework. Tests are written as `Scenario` blocks acting through an `I` actor (`amOnPage`, `fillField`, `click`, `see`) implemented by a pluggable helper/driver — Playwright, WebDriverIO, Selenium WebDriver, or Puppeteer — with Page Objects, custom steps, and rich reporting, runnable via its own CLI in CI.

## When to use
- Teams wanting one Scenario/Page Object style across swappable browser drivers (Playwright vs WebDriver).
- Acceptance suites migrating between Selenium/WebDriverIO and Playwright without rewriting step language.

## When to avoid
- Suites that want the driver's native API surface (Playwright test) without an actor abstraction layer.
- Unit testing; CodeceptJS targets browser/app E2E flows, not in-process unit specs.

## Installation and setup
Install CodeceptJS and initialise a project with your chosen helper:

```bash
npm install --save-dev codeceptjs
npx codeceptjs init
```

## Configuration and usage
Write a Scenario with the actor and a Page Object:

```javascript
const { I, loginPage } = inject();

Scenario('user signs in', async () => {
  loginPage.open();
  await loginPage.login('tester@example.test', secret('password'));
  I.see('Dashboard');
});
```

Configure the helper (browser, url, headless) in `codecept.config.js`; keep secrets in environment variables/CI secret stores and use AMQP/mock helpers only against staging.

## Limitations and trade-offs
- Actor abstraction hides driver specifics; driver-specific debugging falls back to the underlying helper docs.
- Helper/version compatibility matrices (Playwright/WebDriverIO majors) must be pinned deliberately.

## Security and trust
- Point scenarios only at staging/test apps with dummy data and throwaway accounts.
- Custom helpers/plugins execute Node code in the runner; install only pinned, reviewed code.

## Version notes
- CodeceptJS majors change helper APIs and config keys; run the full driver matrix smoke suite before upgrading helpers.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | CodeceptJS is released on GitHub under the MIT license. | https://github.com/codeceptjs/CodeceptJS | 2026-12-11 |
| `ev-002` | Official CodeceptJS documentation describes helpers/drivers, the actor (I) API, Page Objects, and configuration. | https://codecept.io | 2026-12-11 |

**Unknowns:** Exact latest stable CodeceptJS version was not pinned in this entry; check npm/GitHub releases before pinning. Helper/driver compatibility (Playwright/WebDriverIO versions) changes per release; verify the pinned combination.
