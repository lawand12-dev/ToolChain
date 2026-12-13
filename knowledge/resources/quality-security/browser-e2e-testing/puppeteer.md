---
schema_version: "2.0.0"
id: "tech:puppeteer"
record_revision: 2
kind: "framework"
name: "Puppeteer"
aliases: ["puppeteer-core", "Chrome DevTools Protocol automation"]
summary: "Apache-2.0 Node.js library by Google controlling headless Chrome/Chromium over the DevTools Protocol for browser automation, testing, screenshots, and scraping."
primary_category: "quality-security"
subcategory: "browser-e2e-testing"
tags: ["open-source", "browser-automation", "testing", "javascript", "typescript", "cli-first"]
maintainer:
  name: "Google (Puppeteer Contributors)"
  type: "company"
  url: "https://pptr.dev"
external_ids:
  context7_id: "/puppeteer/puppeteer"
  purl: "pkg:npm/puppeteer"
  github_repo: "puppeteer/puppeteer"
  npm_package: "puppeteer"
links:
  official_site: "https://pptr.dev"
  documentation: "https://pptr.dev/api"
  repository: "https://github.com/puppeteer/puppeteer"
  changelog: "https://github.com/puppeteer/puppeteer/releases"
  security_advisories: "https://github.com/puppeteer/puppeteer/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source library; puppeteer downloads a pinned Chromium build on install, and no vendor account is required."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "browser"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively maintained by Google; puppeteer package v26.1.0 verified on 2026-12-11 via GitHub tag puppeteer-v26.1.0 and npm latest."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "26.1.0"
  lts: null
  tracked_majors:
    - major: "26"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You need programmatic control of Chromium from Node.js — screenshots/PDFs, scraping rendered pages, performance traces, or custom test harnesses via the DevTools Protocol."
      evidence_ids: ["ev-002"]
    - statement: "You want to drive an existing Chrome/Chromium build (puppeteer-core) without downloading the bundled browser."
      evidence_ids: ["ev-001", "ev-002"]
  avoid_when:
    - statement: "You need Firefox/WebKit coverage in the same suite (use Playwright) or a batteries-included test runner with assertions/reporting."
      evidence_ids: ["ev-002"]
    - statement: "Your automation is Python-based and you do not want a Node.js sidecar process."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Puppeteer is a low-level CDP library: maximum control with no built-in test runner, locators, or auto-waiting framework — you assemble those pieces."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:playwright"
    relation: "alternative_to"
    source_version_range: ">=26.0"
    target_version_range: ">=1.40"
    conditions: "Both automate Chromium from Node.js; Puppeteer is CDP-only single-browser, Playwright adds Firefox/WebKit and a full test runner."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:nodejs"
    relation: "requires"
    source_version_range: ">=26.0"
    target_version_range: ">=18.0"
    conditions: "Puppeteer runs as a Node.js library connecting to Chromium over the Chrome DevTools Protocol."
    status: "verified"
    evidence_ids: ["ev-001"]
  - target_id: "tech:chrome-devtools"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Puppeteer controls Chrome through the Chrome DevTools Protocol that also powers Chrome DevTools features."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: tech:devtools-protocol
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:lilconfig
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: 7.8
  permissions_required: ["browser_process", "outbound_network", "workspace_read_write"]
  trust_notes: "Page scripts run with full browser privileges; keep the sandbox enabled outside ephemeral containers, and never reuse a logged-in profile directory for untrusted pages."
evidence:
  - id: "ev-001"
    claim: "Puppeteer package v26.1.0 is published on GitHub under Apache-2.0 (tag puppeteer-v26.1.0; npm latest 26.1.0)."
    source_url: "https://github.com/puppeteer/puppeteer/releases/tag/puppeteer-v26.1.0"
    source_tier: "tier1_official_primary"
    version_scope: "26.1.0"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Puppeteer documentation covers launching Chrome/Chromium, page APIs, screenshots/PDFs, request interception, and CDP sessions."
    source_url: "https://pptr.dev"
    source_tier: "tier1_official_primary"
    version_scope: "26.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official changelog or releases page for Puppeteer lists versioned releases and changes."
    source_url: "https://github.com/puppeteer/puppeteer/releases"
    source_tier: "tier1_official_primary"
    version_scope: "26.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official repository for Puppeteer contains source code, README, and project documentation."
    source_url: "https://github.com/puppeteer/puppeteer"
    source_tier: "tier1_official_primary"
    version_scope: "26.x"
    observed_at: "2026-12-11"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:devtools-protocol for tech:puppeteer: npm registry dependencies of puppeteer@26.1.0: devtools-protocol 0.0.1734725 (source: https://registry.npmjs.org/puppeteer).'
    source_url: https://registry.npmjs.org/puppeteer
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:lilconfig for tech:puppeteer: npm registry dependencies of puppeteer@26.1.0: lilconfig ^3.1.5 (source: https://registry.npmjs.org/puppeteer).'
    source_url: https://registry.npmjs.org/puppeteer
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "The monorepo also releases puppeteer-core and @puppeteer/browsers on their own cadences (e.g. browsers-v3.3.2 was the most recent combined /releases/latest); pin the puppeteer package version you install."
spec:
  domain: "browser_automation"
  primary_languages: ["TypeScript", "JavaScript"]
  rendering_or_execution_model: "Out-of-process control of headless Chrome/Chromium over the Chrome DevTools Protocol from Node.js"
  install_command: "npm install puppeteer@26.1.0"
  routing_model: null
  deployment_targets: ["linux", "macos", "windows", "ci_containers"]
  built_in_capabilities: ["screenshots_pdf", "request_interception", "performance_tracing", "headless_automation", "custom_browser_downloads"]
  starter_cli: "npx puppeteer browsers install chrome"
---

# Puppeteer

## Overview
Puppeteer is Google's Apache-2.0 Node.js library for controlling headless Chrome/Chromium over the Chrome DevTools Protocol (CDP). The `puppeteer` package downloads a pinned Chromium build on install (`puppeteer-core` instead connects to an existing browser). It exposes a high-level page API — navigation, input, DOM queries, `page.evaluate`, network interception, emulation, screenshots, and PDFs — making it the classic building block under custom scrapers, screenshot/PDF pipelines, performance audits, and bespoke test harnesses.

## When to use
- Generating screenshots, PDFs, or print-accurate renders of pages in CI/batch jobs.
- Scraping JavaScript-rendered pages or automating flows CDP exposes (network throttling, CPU throttling, tracing).
- Custom test/automation harnesses where you want a thin, direct CDP client and bring your own runner/assertions.

## When to avoid
- Cross-browser E2E suites needing Firefox/WebKit — use Playwright's runner instead.
- Teams expecting Cypress-style in-browser debugging or Playwright-style locators/auto-waiting out of the box.

## Installation and setup
Install the pinned package (this also downloads the matching Chromium build):

```bash
npm install puppeteer@26.1.0
npx puppeteer browsers install chrome
```

For existing-browser control in production images, install `puppeteer-core@26.1.0` and point it at a system Chrome via `executablePath`. In root containers, pass `--no-sandbox` only inside strictly ephemeral, untrusted-page-isolated jobs.

## Configuration and usage
Launch a page, capture a screenshot, and always close the browser:

```typescript
import puppeteer from "puppeteer";

const browser = await puppeteer.launch({ headless: true });
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 800 });
  await page.goto("https://example.com", { waitUntil: "networkidle0" });
  await page.type("#search", "playwright alternatives");
  await page.screenshot({ path: "results.png", fullPage: true });
  const title = await page.title();
  console.log(title);
} finally {
  await browser.close();
}
```

Use `page.evaluate()` sparingly for DOM extraction, `page.setRequestInterception(true)` to stub/mock responses, and CDP sessions (`page.createCDPSession()`) for profiler/coverage APIs not wrapped by the high-level API.

## Limitations and trade-offs
- Chromium only: no Firefox/WebKit engine parity, and behavior can differ from branded Chrome when using downloaded Chromium builds.
- No built-in test runner, fixtures, or web-first assertions — pair with Vitest/Jest/node:test yourself.
- Helper ergonomics (locators, auto-waiting) lag Playwright; long `waitForSelector` chains are common.

## Security and trust
- Keep Chrome's sandbox enabled wherever possible; `--no-sandbox` should be confined to ephemeral containers with no secrets.
- Never attach Puppeteer to a persistent user profile containing logged-in sessions when visiting untrusted pages.
- Validate URLs/content you navigate to: `page.evaluate` and request interception can be abused by malicious page scripts if you serialize untrusted input unsafely.

## Version notes
- `v26.1.0` (`puppeteer` package) is the latest verified stable release as of 2026-12-11 (GitHub tag `puppeteer-v26.1.0`, Apache-2.0; npm `puppeteer` latest 26.1.0).
- The monorepo releases `puppeteer-core` and `@puppeteer/browsers` separately; the combined `/releases/latest` endpoint may point at a subpackage tag — pin the package you install.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Package `v26.1.0` and `Apache-2.0` license | GitHub tag + license | 2026-12-11 |
| `ev-002` | Launch/page APIs, screenshots, interception, CDP | pptr.dev | 2026-12-11 |
| `ev-003` | Releases and changelog | GitHub releases | 2026-12-11 |
| `ev-004` | Official repository | GitHub repository | 2026-12-11 |

**Unknowns:** Subpackage (`puppeteer-core`, `browsers`) cadences differ; pin the exact package version installed.
