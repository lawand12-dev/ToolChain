---
schema_version: "2.0.0"
id: "tech:cypress"
record_revision: 2
kind: "framework"
name: "Cypress"
aliases: ["cypress-io", "Cypress Test Runner"]
summary: "MIT-licensed JavaScript end-to-end testing framework that runs tests in a real browser with automatic waiting, time-travel debugging, and component testing."
primary_category: "quality-security"
subcategory: "browser-e2e-testing"
tags: ["open-source", "e2e-testing", "testing", "browser-automation", "javascript", "typescript", "cli-first"]
maintainer:
  name: "Cypress.io, Inc."
  type: "company"
  url: "https://www.cypress.io"
external_ids:
  context7_id: "/cypress-io/cypress"
  purl: "pkg:npm/cypress"
  github_repo: "cypress-io/cypress"
  npm_package: "cypress"
links:
  official_site: "https://www.cypress.io"
  documentation: "https://docs.cypress.io"
  repository: "https://github.com/cypress-io/cypress"
  changelog: "https://github.com/cypress-io/cypress/releases"
  pricing: "https://www.cypress.io/pricing"
  security_advisories: "https://github.com/cypress-io/cypress/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "MIT-licensed open-source test runner is free locally and in CI; Cypress Cloud adds hosted recording, parallelization dashboards, and test analytics as paid tiers."
  status: "verified"
  evidence_ids: ["ev-001", "ev-005"]
  tiers:
    - name: "Starter"
      price_usd_month: 0
      summary: "Free plan with 500 test results per month."
    - name: "Team"
      price_usd_month: 67
      summary: "Starting at $67 per month billed annually at $799 per year with 120k test results per year."
    - name: "Business"
      price_usd_month: 267
      summary: "Starting at $267 per month billed annually at $3,199 per year."
    - name: "Enterprise"
      price_usd_month: null
      summary: "Custom pricing via contact sales."
platforms: ["linux", "macos", "windows", "browser"]
languages: ["JavaScript", "TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively maintained with frequent minor/patch releases; v16.5.1 verified on 2026-12-11 via GitHub releases."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "16.5.1"
  lts: null
  tracked_majors:
    - major: "16"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You need in-browser end-to-end and component tests with automatic waiting, rerunnable network stubbing, and interactive time-travel debugging."
      evidence_ids: ["ev-002"]
    - statement: "Your frontend stack is JavaScript/TypeScript (React/Vue/Angular) and you want tests written against the live DOM with DevTools attached."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need true multi-browser engines beyond Chromium-based browsers, or cross-origin/multi-tab flows that Cypress restricts by design."
      evidence_ids: ["ev-002"]
    - statement: "You need non-JavaScript test authoring (Python/Java/C#) in the same runner."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Developer experience and debuggability are excellent, at the cost of a single-browser-engine model and different-origin limitations versus Playwright."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:playwright"
    relation: "alternative_to"
    source_version_range: ">=16.0"
    target_version_range: ">=1.40"
    conditions: "Both run browser E2E suites; Cypress runs in-browser with DevTools-first DX, Playwright drives multiple engines out-of-process."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:react"
    relation: "works_with"
    source_version_range: ">=16.0"
    target_version_range: ">=18.0"
    conditions: "Cypress Component Testing mounts React (and Vue/Angular/Svelte) components in a real browser."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:nodejs"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Cypress runs as a Node.js application and requires a supported Node.js runtime."
    status: "verified"
    evidence_ids: ["ev-004"]
  - target_id: tech:chalk
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:commander
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:dayjs
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:debug
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:execa
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:fs-extra
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:is-installed-globally
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:lodash
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:log-symbols
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:minimist
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:supports-color
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:tree-kill
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: 6.9
  permissions_required: ["browser_process", "outbound_network", "workspace_read_write"]
  trust_notes: "Test code and support files execute JavaScript in the app origin; never run Cypress against production URLs with real credentials, and keep Cypress Cloud recording keys out of committed config."
evidence:
  - id: "ev-001"
    claim: "Cypress v16.5.1 is published on GitHub under MIT."
    source_url: "https://github.com/cypress-io/cypress/releases/tag/v16.5.1"
    source_tier: "tier1_official_primary"
    version_scope: "16.5.1"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Cypress documentation covers end-to-end and component testing, automatic waiting, network stubbing, configuration, and CI usage."
    source_url: "https://docs.cypress.io"
    source_tier: "tier1_official_primary"
    version_scope: "16.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official changelog or releases page for Cypress lists versioned releases and changes."
    source_url: "https://github.com/cypress-io/cypress/releases"
    source_tier: "tier1_official_primary"
    version_scope: "16.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official site for Cypress describes the product, its features, and intended use."
    source_url: "https://www.cypress.io"
    source_tier: "tier1_official_primary"
    version_scope: "16.x"
    observed_at: "2026-12-11"
  - id: "ev-005"
    claim: "Official Cypress pricing page lists Starter free, Team starting at $67 per month billed annually, Business at $267, and custom Enterprise."
    source_url: "https://www.cypress.io/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:chalk for tech:cypress: npm registry dependencies of cypress@16.5.1: chalk ^4.1.0 (source: https://registry.npmjs.org/cypress).'
    source_url: https://registry.npmjs.org/cypress
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:commander for tech:cypress: npm registry dependencies of cypress@16.5.1: commander ^6.2.1 (source: https://registry.npmjs.org/cypress).'
    source_url: https://registry.npmjs.org/cypress
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:dayjs for tech:cypress: npm registry dependencies of cypress@16.5.1: dayjs ^1.11.23 (source: https://registry.npmjs.org/cypress).'
    source_url: https://registry.npmjs.org/cypress
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:debug for tech:cypress: npm registry dependencies of cypress@16.5.1: debug ^4.3.4 (source: https://registry.npmjs.org/cypress).'
    source_url: https://registry.npmjs.org/cypress
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:execa for tech:cypress: npm registry dependencies of cypress@16.5.1: execa 4.1.0 (source: https://registry.npmjs.org/cypress).'
    source_url: https://registry.npmjs.org/cypress
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:fs-extra for tech:cypress: npm registry dependencies of cypress@16.5.1: fs-extra ^9.1.0 (source: https://registry.npmjs.org/cypress).'
    source_url: https://registry.npmjs.org/cypress
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:is-installed-globally for tech:cypress: npm registry dependencies of cypress@16.5.1: is-installed-globally ~0.4.0 (source: https://registry.npmjs.org/cypress).'
    source_url: https://registry.npmjs.org/cypress
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:lodash for tech:cypress: npm registry dependencies of cypress@16.5.1: lodash ^4.17.23 (source: https://registry.npmjs.org/cypress).'
    source_url: https://registry.npmjs.org/cypress
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:log-symbols for tech:cypress: npm registry dependencies of cypress@16.5.1: log-symbols ^4.0.0 (source: https://registry.npmjs.org/cypress).'
    source_url: https://registry.npmjs.org/cypress
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:minimist for tech:cypress: npm registry dependencies of cypress@16.5.1: minimist ^1.2.8 (source: https://registry.npmjs.org/cypress).'
    source_url: https://registry.npmjs.org/cypress
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:supports-color for tech:cypress: npm registry dependencies of cypress@16.5.1: supports-color ^8.1.1 (source: https://registry.npmjs.org/cypress).'
    source_url: https://registry.npmjs.org/cypress
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:tree-kill for tech:cypress: npm registry dependencies of cypress@16.5.1: tree-kill 1.2.2 (source: https://registry.npmjs.org/cypress).'
    source_url: https://registry.npmjs.org/cypress
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Cypress Cloud free/paid recording and parallelization quotas change over time; verify on cypress.io/pricing before committing CI budgets."
spec:
  domain: "browser_e2e_testing"
  primary_languages: ["JavaScript", "TypeScript"]
  rendering_or_execution_model: "In-browser test runner executing specs in the application origin (Chromium/Electron/Firefox) with a command queue and automatic retries"
  install_command: "npm install -D cypress@16.5.1"
  routing_model: null
  deployment_targets: ["linux", "macos", "windows", "ci_containers"]
  built_in_capabilities: ["auto_waiting", "network_stubbing", "time_travel_debugging", "component_testing", "screenshots_videos"]
  starter_cli: "npx cypress open"
---

# Cypress

## Overview
Cypress is an MIT-licensed JavaScript testing framework that runs end-to-end and component tests inside a real browser. Tests are written with familiar Mocha/Chai-style syntax plus Cypress's own command chain (`cy.get`, `cy.contains`, `.should()`), execute in the same browser tab as the application (so DevTools, breakpoints, and DOM inspection work mid-test), and benefit from automatic waiting/retries, network stubbing (`cy.intercept`), controllable clocks, and time-travel snapshots of every command. It also mounts individual components (React/Vue/Angular/Svelte) in the browser for fast component testing.

## When to use
- Frontend teams wanting the shortest path from writing a test to debugging it interactively in DevTools.
- Component-level tests that need a real browser rendering/layout engine rather than JSDOM.
- Suites heavily stubbing APIs with `cy.intercept` and controlling time/network deterministically.

## When to avoid
- True multi-engine coverage (Firefox/WebKit parity) or automation of multiple tabs/windows and native mobile Safari behavior — Playwright covers those cases better.
- Non-JS stacks or WebDriver-style protocol requirements.

## Installation and setup
Install the pinned runner as a dev dependency and verify the binary:

```bash
npm install -D cypress@16.5.1
npx cypress verify
```

Linux CI containers additionally need the documented system libraries (or use the official Cypress Docker image matching `16.5.1`).

## Configuration and usage
Configure end-to-end testing in `cypress.config.ts`:

```typescript
import { defineConfig } from "cypress";

export default defineConfig({
  e2e: {
    baseUrl: "http://127.0.0.1:3000",
    supportFile: "cypress/support/e2e.ts",
    specPattern: "cypress/e2e/**/*.cy.{ts,tsx}",
  },
  retries: { runMode: 2, openMode: 0 },
});
```

Write a resilient spec using user-facing queries and assertions that retry automatically:

```typescript
describe("catalog search", () => {
  it("filters resources by query", () => {
    cy.visit("/");
    cy.get('input[type="search"]').type("playwright");
    cy.contains("a", "Playwright").should("be.visible");
    cy.intercept("GET", "/api/resources*", { fixture: "resources.json" });
  });
});
```

Run interactively with `npx cypress open`, or headlessly in CI with `npx cypress run` (parallelize/record with Cypress Cloud if you adopt it).

## Limitations and trade-offs
- Single-tab, single-origin execution model: multi-tab, popup, and cross-origin flows need workarounds or a different tool.
- Chromium-centric execution (Electron/Chrome; Firefox support is more limited) versus Playwright's three engines.
- The most useful CI features (recorded runs, smart parallelization, test analytics) are Cypress Cloud paid tiers.

## Security and trust
- Never point `baseUrl` at production with real user credentials; E2E runs can mutate data.
- Keep `CYPRESS_RECORD_KEY` and provider keys in CI secrets, not committed config.
- Treat fixture/API stub data carefully: intercept handlers run with page privileges in the test browser.

## Version notes
- `v16.5.1` is the latest verified stable release as of 2026-12-11 (GitHub `releases/latest`, MIT).
- Keep the `cypress` npm package and any Docker/CI binary installs on the same `16.x` line.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `v16.5.1` and `MIT` license | GitHub release + license | 2026-12-11 |
| `ev-002` | In-browser runner, auto-waiting, component testing, config | docs.cypress.io | 2026-12-11 |
| `ev-003` | Releases and changelog | GitHub releases | 2026-12-11 |
| `ev-004` | Official site | Official site | 2026-12-11 |

**Unknowns:** Cypress Cloud recording/parallelization quotas and pricing should be verified on cypress.io/pricing.
