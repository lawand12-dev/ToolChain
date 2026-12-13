---
schema_version: "2.0.0"
id: "tech:taiko"
record_revision: 1
kind: "library"
name: "Taiko"
aliases: ["taiko-browser"]
summary: "Taiko is a Node.js browser automation and end-to-end testing library by the Gauge team that drives Chromium-based browsers with readable JavaScript/TypeScript APIs."
primary_category: "quality-security"
subcategory: "browser-e2e-testing"
tags: ["open-source", "testing", "e2e-testing", "browser-automation", "javascript", "nodejs", "ci-cd"]
maintainer:
  name: "Taiko contributors"
  type: "community"
  url: "https://taiko.dev"
external_ids:
  github_repo: "getgauge/taiko"
links:
  official_site: "https://taiko.dev"
  documentation: "https://docs.taiko.dev/"
  repository: "https://github.com/getgauge/taiko"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/getgauge/taiko/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source browser automation library by the Gauge/Taiko project."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "browser"]
languages: ["JavaScript", "TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Drives Chromium (and headless Chrome) via DevTools protocol through taiko APIs (goto, write, click, assert) from Node scripts."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.5.2"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2017-10-27"
    - major: '1'
      status: current
      released_at: "2019-07-02"
fit:
  use_when:
    - statement: "Node teams wanting readable browser test scripts without WebDriver grid operations."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Cross-browser matrices beyond Chromium, where Playwright/Selenium/WebDriverIO cover Firefox/WebKit drivers."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Browser scope centres on Chromium; multi-engine coverage requires a second tool (Playwright/WebDriverIO)."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:puppeteer"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare Taiko's readable test APIs with Puppeteer's lower-level DevTools protocol control."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:selenium"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare Taiko's Chromium-focused Node automation with Selenium's cross-browser WebDriver grids."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: tech:commander
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:debug
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:devtools-protocol
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:fs-extra
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:recast
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["browser_execution", "local_test_execution", "outbound_network"]
  trust_notes: "Taiko drives browsers against your test/staging apps with dummy data; pin versions and treat page-object helpers as code."
evidence:
  - id: "ev-001"
    claim: "Taiko is released on GitHub under the Apache-2.0 license."
    source_url: "https://github.com/getgauge/taiko"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Taiko documentation describes browser automation APIs, installation, and test execution."
    source_url: "https://docs.taiko.dev/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "GitHub latest release confirms getgauge/taiko latest stable version 1.5.2 (accessed 2026-12-12)."
    source_url: https://github.com/getgauge/taiko/releases/tag/v1.5.2
    source_tier: tier2_registry_advisory
    version_scope: "1.5.2"
    observed_at: '2026-12-12'
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:taiko: versions.tracked_majors (source: https://registry.npmjs.org/taiko).'
    source_url: https://registry.npmjs.org/taiko
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:commander for tech:taiko: npm registry dependencies of taiko@1.5.2: ^9.5.0 (source: https://registry.npmjs.org/taiko).'
    source_url: https://registry.npmjs.org/taiko
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:debug for tech:taiko: npm registry dependencies of taiko@1.5.2: ^4.4.3 (source: https://registry.npmjs.org/taiko).'
    source_url: https://registry.npmjs.org/taiko
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:devtools-protocol for tech:taiko: npm registry dependencies of taiko@1.5.2: 0.0.1082910 (source: https://registry.npmjs.org/taiko).'
    source_url: https://registry.npmjs.org/taiko
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:fs-extra for tech:taiko: npm registry dependencies of taiko@1.5.2: ^11.4.0 (source: https://registry.npmjs.org/taiko).'
    source_url: https://registry.npmjs.org/taiko
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:recast for tech:taiko: npm registry dependencies of taiko@1.5.2: ^0.23.21 (source: https://registry.npmjs.org/taiko).'
    source_url: https://registry.npmjs.org/taiko
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable Taiko version was not pinned in this entry; check npm/GitHub releases before pinning."
  - "Supported browser versions and Gauge-runner integration terms change; verify for the pinned Taiko major."
spec:
  package_ecosystem: "npm"
  package_name: "taiko"
  install_command: "npm install --save-dev taiko"
  module_formats: ["cjs", "esm"]
---

# Taiko

## Overview
Taiko is a Node.js library for browser automation and end-to-end testing, maintained by the team behind Gauge. Tests are plain async JavaScript/TypeScript functions calling readable top-level APIs (`goto`, `write`, `click`, `into`, `textBox`) against a Chromium-based browser driven over the DevTools protocol, with screenshot/intercept/wait helpers and optional Gauge spec execution.

## When to use
- Node teams wanting readable browser test scripts without WebDriver grid operations.
- Gauge/spec-driven acceptance suites that execute steps in a real Chromium browser.

## When to avoid
- Cross-browser matrices beyond Chromium, where Playwright/Selenium/WebDriverIO cover Firefox/WebKit drivers.
- Projects needing the deepest DevTools-protocol control, where Puppeteer/Playwright primitives fit better.

## Installation and setup
Install Taiko locally and download its browser on first run (or point it at an existing Chromium):

```bash
npm install --save-dev taiko
npx taiko --version
```

## Configuration and usage
Write a minimal end-to-end check:

```javascript
const { goto, write, click, closeBrowser, openBrowser, text, into } = require('taiko');

(async () => {
  try {
    await openBrowser();
    await goto('https://example-staging.test/login');
    await write('tester@example.test', into(textBox('Email')));
    await click('Sign in');
  } finally {
    await closeBrowser();
  }
})();
```

Use `setConfig`/`waitFor` helpers and screenshots on failure; keep credentials from CI secrets or throwaway accounts, never committed fixtures.

## Limitations and trade-offs
- Browser scope centres on Chromium; multi-engine coverage requires a second tool (Playwright/WebDriverIO).
- Readable top-level APIs abstract locators/waits; complex shadow-DOM or canvas flows may need escape hatches.

## Security and trust
- Point Taiko only at staging/test apps with dummy data and throwaway accounts.
- Browser binaries/plugins execute locally; pin Taiko and browser versions in CI images.

## Version notes
- Taiko majors track Node and Chromium protocol changes; pin Taiko and browser builds together and re-run smoke specs on upgrade.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Taiko is released on GitHub under the Apache-2.0 license. | https://github.com/getgauge/taiko | 2026-12-11 |
| `ev-002` | Official Taiko documentation describes browser automation APIs, installation, and test execution. | https://docs.taiko.dev/ | 2026-12-11 |

**Unknowns:** Exact latest stable Taiko version was not pinned in this entry; check npm/GitHub releases before pinning. Supported browser versions and Gauge-runner integration terms change; verify for the pinned Taiko major.
