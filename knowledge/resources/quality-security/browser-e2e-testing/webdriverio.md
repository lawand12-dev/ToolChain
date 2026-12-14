---
schema_version: "2.0.0"
id: "tech:webdriverio"
record_revision: 1
kind: "library"
name: "WebdriverIO"
aliases: ["wdio"]
summary: "WebdriverIO is a JavaScript/TypeScript browser automation framework that drives browsers via WebDriver and modern protocol commands from Node.js tests."
primary_category: "quality-security"
subcategory: "browser-e2e-testing"
tags: ["open-source", "javascript", "typescript", "browser-automation", "e2e-testing", "testing", "ci-cd"]
maintainer:
  name: "WebdriverIO Contributors"
  type: "community"
  url: "https://webdriver.io"
external_ids:
  context7_id: "/webdriverio/webdriverio"
  github_repo: "webdriverio/webdriverio"
links:
  official_site: "https://webdriver.io"
  documentation: "https://webdriver.io/docs/gettingstarted"
  repository: "https://github.com/webdriverio/webdriverio"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/webdriverio/webdriverio/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source browser automation framework."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "browser"]
languages: ["JavaScript", "TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Scaffold with `npm init wdio@latest`; the `webdriverio` package exposes the remote/browser APIs."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "10.2.0"
  lts: null
  tracked_majors:
    - major: '2'
      status: eol
      released_at: '2014-08-11'
    - major: '3'
      status: eol
      released_at: '2015-06-29'
      snapshot_path: "knowledge/versions/tech-webdriverio/3.md"
      migration_url: "https://registry.npmjs.org/webdriverio"
    - major: '4'
      status: eol
      released_at: '2016-02-03'
      snapshot_path: "knowledge/versions/tech-webdriverio/4.md"
      migration_url: "https://registry.npmjs.org/webdriverio"
    - major: '5'
      status: eol
      released_at: '2018-12-21'
      snapshot_path: "knowledge/versions/tech-webdriverio/5.md"
      migration_url: "https://registry.npmjs.org/webdriverio"
    - major: '6'
      status: eol
      released_at: '2020-03-26'
      snapshot_path: "knowledge/versions/tech-webdriverio/6.md"
      migration_url: "https://registry.npmjs.org/webdriverio"
    - major: '7'
      status: unknown
      released_at: '2021-02-09'
    - major: '8'
      status: unknown
      released_at: '2022-12-01'
    - major: '9'
      status: unknown
      released_at: '2024-08-15'
    - major: '10'
      status: current
      released_at: '2026-10-05'
fit:
  use_when:
    - statement: "A JavaScript/TypeScript team needs WebDriver-standard browser automation, including legacy browsers or Selenium Grid."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need Playwright-only features (auto-waiting traces, multi-browser contexts) or pure mobile native tests."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "WebDriver-standard reach and a large ecosystem, balanced against more manual waiting/setup than Playwright defaults."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:selenium"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare WebdriverIO Node.js automation with Selenium WebDriver bindings."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:playwright"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare WebdriverIO WebDriver protocol coverage with Playwright browser automation."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: tech:types-node
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:cheerio
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["local_test_execution", "outbound_network"]
  trust_notes: "WebdriverIO drives browsers you launch or a Grid you control; remote-cloud browser services receive test traffic/config you send."
evidence:
  - id: "ev-001"
    claim: "WebdriverIO is released on GitHub under the MIT license."
    source_url: "https://github.com/webdriverio/webdriverio"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official WebdriverIO documentation describes getting started, configuration, and running browser tests from Node.js."
    source_url: "https://webdriver.io/docs/gettingstarted"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "GitHub latest release confirms webdriverio/webdriverio latest stable version 10.2.0 (accessed 2026-12-12)."
    source_url: https://github.com/webdriverio/webdriverio/releases/tag/v10.2.0
    source_tier: tier2_registry_advisory
    version_scope: "10.2.0"
    observed_at: '2026-12-12'
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:webdriverio: versions.tracked_majors (source: https://registry.npmjs.org/webdriverio).'
    source_url: https://registry.npmjs.org/webdriverio
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:types-node for tech:webdriverio: npm registry dependencies of webdriverio@10.2.0: ^22.20.4 (source: https://registry.npmjs.org/webdriverio).'
    source_url: https://registry.npmjs.org/webdriverio
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:cheerio for tech:webdriverio: npm registry dependencies of webdriverio@10.2.0: ^1.0.0-rc.12 (source: https://registry.npmjs.org/webdriverio).'
    source_url: https://registry.npmjs.org/webdriverio
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/webdriverio). npm time: major 2 last published 2015-01-30; major 4 first published 2016-02-03; zero publishes since || npm time: major 3 last pub…'
    source_url: https://registry.npmjs.org/webdriverio
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable WebdriverIO major was not pinned in this entry; check releases before pinning (v8/v9 APIs differ)."
  - "Whether to run browsers locally, via Selenium Grid, or a cloud provider needs per-environment verification."
spec:
  package_ecosystem: "npm"
  package_name: "webdriverio"
  install_command: "npm install --save-dev webdriverio"
  module_formats: ["esm", "cjs"]
---

# WebdriverIO

## Overview
WebdriverIO is a Node.js browser automation framework implementing the WebDriver protocol (plus developer-protocol commands for Chromium-family browsers). Tests run in Node.js with element selectors and commands, locally against installed browsers or remotely through Selenium Grid/cloud drivers.

## When to use
- Cross-browser suites that must follow the W3C WebDriver standard or run through Selenium Grid.
- Teams standardising on a JavaScript/TypeScript test runner with services for reporting, screenshots, and retries.

## When to avoid
- Greenfield browser suites where Playwright's built-in waiting, tracing, and parallelism suffice.
- Native mobile automation without a WebDriver-compatible driver.

## Installation and setup
Scaffold a project or install the library directly:

```bash
npm init wdio@latest
# or add the library to an existing project:
npm install --save-dev webdriverio
```

## Configuration and usage
Drive a browser from a small Node.js script:

```
import { remote } from 'webdriverio';

const browser = await remote({
  logLevel: 'warn',
  capabilities: { browserName: 'chrome' },
});
const heading = await browser.$('h1');
console.log(await heading.getText());
await browser.deleteSession();
```

In scaffolded projects, `npm run wdio` runs the configured test suite.

## Limitations and trade-offs
- Waiting, retries, and reporting are configuration you assemble (test runner/services), unlike opinionated defaults elsewhere.
- Driver/browser version matching (chromedriver/geckodriver/Grid) is an operational concern you own.

## Security and trust
- Browser tests load real pages; only point them at systems you own or are authorised to test.
- Remote Grid/cloud credentials belong in CI secrets, never in committed config.

## Version notes
- WebdriverIO majors (v8/v9) changed APIs and defaults; follow the official upgrade guide for your pinned major.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | WebdriverIO is released on GitHub under the MIT license. | https://github.com/webdriverio/webdriverio | 2026-12-11 |
| `ev-002` | Official WebdriverIO documentation describes getting started, configuration, and running browser tests from Node.js. | https://webdriver.io/docs/gettingstarted | 2026-12-11 |

**Unknowns:** Exact latest stable WebdriverIO major was not pinned in this entry; check releases before pinning (v8/v9 APIs differ). Whether to run browsers locally, via Selenium Grid, or a cloud provider needs per-environment verification.
