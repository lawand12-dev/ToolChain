---
schema_version: "2.0.0"
id: "tech:playwright"
record_revision: 1
kind: "framework"
name: "Playwright"
aliases: ["playwright-test", "@playwright/test"]
summary: "Cross-browser end-to-end testing and browser automation framework by Microsoft supporting Chromium, Firefox, and WebKit with auto-waiting and Trace Viewer."
primary_category: "quality-security"
subcategory: "browser-e2e-testing"
tags: ["open-source", "e2e-testing", "testing", "browser-automation", "typescript", "javascript", "python", "cli-first"]
maintainer:
  name: "Microsoft"
  type: "company"
  url: "https://playwright.dev"
external_ids:
  npm_package: "@playwright/test"
  purl: "pkg:npm/%40playwright/test"
  github_repo: "microsoft/playwright"
  context7_id: "/microsoft/playwright"
links:
  official_site: "https://playwright.dev"
  documentation: "https://playwright.dev/docs/intro"
  repository: "https://github.com/microsoft/playwright"
  changelog: "https://github.com/microsoft/playwright/releases"
  security_advisories: "https://github.com/microsoft/playwright/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source framework and test runner; optional managed cloud sharding services are separate."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "browser"]
languages: ["TypeScript", "JavaScript", "Python", "Java", "C#"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively maintained with monthly minor releases across Chromium, Firefox, and WebKit; v1.65.1 verified on 2026-12-01."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "1.65.1"
  lts: null
  tracked_majors:
    - major: "1"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You need reliable cross-browser end-to-end testing across Chromium, Firefox, and WebKit with automatic actionability waits, network mocking, and post-mortem traces."
      evidence_ids: ["ev-002"]
    - statement: "Your CI suite tests multi-tab flows, iframes, authentication storage states, or real SSR hydration behavior."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You only need fast pure-logic unit tests or isolated utility assertions where booting a real browser engine adds unnecessary latency."
      evidence_ids: ["ev-002"]
    - statement: "Your CI runner cannot install browser binaries or container images with required OS graphics libraries."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Eliminates most flake via auto-waiting and isolated BrowserContexts, at the cost of larger browser binary downloads and higher CI CPU/RAM usage than unit runners."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: ">=1.30"
    target_version_range: ">=5.0"
    conditions: "First-class TypeScript support out of the box in @playwright/test with zero separate build step."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:vitest"
    relation: "works_with"
    source_version_range: ">=1.40"
    target_version_range: ">=2.0"
    conditions: "Complements Vitest unit suites by covering full-browser E2E flows and also powers Vitest Browser Mode providers."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "mcp:microsoft-playwright"
    relation: "integrates_with"
    source_version_range: ">=1.50"
    target_version_range: null
    conditions: "Playwright MCP exposes Playwright browser automation and accessibility snapshots as tools for AI coding agents."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["browser_process", "outbound_network", "workspace_read_write"]
  trust_notes: "Trace archives and storageState JSON files capture cookies, session tokens, and DOM snapshots; never commit auth state files or publish traces from sensitive staging data publicly."
evidence:
  - id: "ev-001"
    claim: "Playwright v1.65.1 is published by Microsoft on GitHub under Apache-2.0."
    source_url: "https://github.com/microsoft/playwright/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.65.1"
    observed_at: "2026-12-01"
  - id: "ev-002"
    claim: "Official docs specify cross-browser automation, auto-waiting locators, isolated BrowserContexts, Trace Viewer, and sharding."
    source_url: "https://playwright.dev/docs/intro"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-01"
  - id: "ev-003"
    claim: "Official Playwright tests documentation explains writing tests with locators, actions, and assertions."
    source_url: "https://playwright.dev/docs/writing-tests"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official Playwright API testing documentation covers issuing HTTP requests and testing APIs without a browser UI."
    source_url: "https://playwright.dev/docs/api-testing"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-11"
unknowns:
  - "Pinned browser engine milestones bundled with v1.65.1 should be checked in the exact release notes when matching specific upstream Chromium/WebKit features."
spec:
  domain: "browser_e2e_testing"
  primary_languages: ["TypeScript", "JavaScript", "Python", "Java", "C#"]
  rendering_or_execution_model: "Out-of-process browser protocol automation across Chromium, Firefox, and WebKit with isolated BrowserContexts"
  install_command: "npm init playwright@latest"
  routing_model: null
  deployment_targets: ["linux", "macos", "windows", "ci_containers"]
  built_in_capabilities: ["auto_waiting", "trace_viewer", "network_interception", "visual_regression", "parallel_sharding"]
  starter_cli: "npm init playwright@latest"
---

# Playwright

## Overview
Playwright is Microsoft's Apache-2.0 framework for cross-browser end-to-end testing and programmatic browser automation. It controls Chromium, Firefox, and WebKit out-of-process over native browser protocols, isolating each test inside a lightweight `BrowserContext` equivalent to a fresh incognito profile. Its built-in `@playwright/test` runner provides auto-waiting role locators, web-first assertions, parallel worker sharding, network route mocking, and an interactive Trace Viewer for debugging CI failures.

## When to use
- End-to-end verification of critical user journeys (authentication, checkout, form validation, client/server hydration) across Chromium, Firefox, and WebKit.
- Testing complex browser behaviors such as multiple tabs, popups, file uploads/downloads, iframes, and geolocation/timezone emulation.
- Capturing deterministic traces, DOM snapshots, console errors, and network waterfalls on CI retries.

## When to avoid
- Fine-grained unit testing of pure functions or utility modules where Vitest or pytest runs orders of magnitude faster.
- Scraping purely static HTML endpoints that do not require JavaScript execution or DOM rendering.

## Installation and setup
Scaffold Playwright in an existing Node.js or TypeScript project and download matching browser binaries:

```bash
npm install -D @playwright/test@1.65.1
npx playwright install --with-deps chromium
```

In CI Linux containers, match the exact Playwright package version to the official Docker image (`mcr.microsoft.com/playwright:v1.65.1-noble`) to avoid browser/library mismatches.

## Configuration and usage
Configure projects, base URL, retries, and trace recording in `playwright.config.ts`:

```typescript
import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  retries: process.env.CI ? 2 : 0,
  use: {
    baseURL: "http://127.0.0.1:3000",
    trace: "on-first-retry",
  },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
    { name: "webkit", use: { ...devices["Desktop Safari"] } },
  ],
  webServer: {
    command: "npm run dev",
    url: "http://127.0.0.1:3000",
    reuseExistingServer: !process.env.CI,
  },
});
```

Write resilient tests using user-facing accessibility locators rather than brittle CSS selectors:

```typescript
import { expect, test } from "@playwright/test";

test("filters catalog resources by query", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("searchbox", { name: "Search" }).fill("playwright");
  await expect(page.getByRole("link", { name: "Playwright" })).toBeVisible();
});
```

Run tests locally or inspect a failed CI trace:

```bash
npx playwright test
npx playwright show-trace test-results/catalog-chromium/trace.zip
```

## Limitations and trade-offs
- Browser binary downloads are hundreds of megabytes; install only the engines you test in CI (`npx playwright install chromium`) and cache Playwright's browser directory where supported.
- Screenshot-based visual regression (`toHaveScreenshot()`) is sensitive to OS font rendering differences between macOS laptops and Linux CI; generate baseline snapshots inside Linux containers.
- Playwright controls patched WebKit/Firefox/Chromium builds rather than testing proprietary Safari iOS system behaviors on real Apple hardware.

## Security and trust
- Trace zip files (`trace.zip`) and saved `storageState` JSON files include cookies, bearer tokens, and full DOM snapshots; add `playwright/.auth/` and `test-results/` to `.gitignore` and restrict CI artifact access.
- When automating untrusted external pages, keep sandbox enabled (avoid passing `--no-sandbox` outside strictly isolated ephemeral containers).

## Version notes
- `v1.65.1` is the latest verified stable release as of 2026-12-01.
- Keep `@playwright/test` and its installed browser binaries synchronized; mismatched Docker image tags and npm package versions will cause launch errors.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `v1.65.1` and `Apache-2.0` license | GitHub releases | 2026-12-01 |
| `ev-002` | Cross-browser engine support, locators, Trace Viewer | playwright.dev/docs/intro | 2026-12-01 |
| `ev-003` | Writing tests with locators | Playwright writing tests | 2026-12-11 |
| `ev-004` | HTTP API testing without browser UI | Playwright API testing | 2026-12-11 |

**Unknowns:** Exact bundled Chromium, Firefox, and WebKit build revisions in `v1.65.1` should be checked in the release tag notes if testing bleeding-edge browser APIs.
