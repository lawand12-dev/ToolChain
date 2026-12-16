---
schema_version: 2.0.0
id: tech:e2e
record_revision: 3
kind: developer_tool
name: e2e
aliases:
  - e2e-inc/e2e
summary: Open-source TypeScript end-to-end test runner for web and mobile that mixes deterministic locators with natural-language agent steps and replays verified steps from a cache.
primary_category: agent-ecosystem
subcategory: agent-sandboxes-evals
tags:
  - open-source
  - cli-first
  - testing
  - e2e-testing
  - typescript
  - coding-agent
  - mcp
  - y-combinator
maintainer:
  name: e2e
  type: company
  url: https://e2e.com
links:
  official_site: https://e2e.com
  documentation: https://e2e.com/docs
  repository: https://github.com/e2e-inc/e2e
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids:
    - ev-001
pricing:
  model: open_source_free
  summary: Apache-2.0 open-source framework; you pay only for your own model subscription, API key, or local model for agent steps.
  status: verified
  evidence_ids:
    - ev-001
platforms:
  - linux
  - macos
  - windows
languages:
  - TypeScript
software_status:
  state: active
  replaced_by: null
  note: Open-source framework installed locally via npx/bunx; hosted browser/device backends are optional integrations.
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: unversioned
  latest_stable: null
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: null
fit:
  use_when:
    - statement: You want end-to-end tests that mix exact locators and assertions with natural-language agent goals on web, iOS, or Android.
      evidence_ids:
        - ev-001
        - ev-002
    - statement: You want verified agent steps recorded once and replayed in CI with zero model calls.
      evidence_ids:
        - ev-001
        - ev-002
  avoid_when:
    - statement: You need component tests or an HTML report; e2e tests the running app and writes JSON/markdown reports.
      evidence_ids:
        - ev-001
    - statement: You cannot run Node.js 24.8+ (or 22.22.3+ on Node 22), or need a fully hosted test platform with no local runner.
      evidence_ids:
        - ev-001
  tradeoffs:
    - statement: Agent goals cut selector maintenance and replay cache removes repeat model cost, traded against local runner setup and Playwright/agent-device engines.
      evidence_ids:
        - ev-001
        - ev-002
relationships:
  - target_id: tech:playwright
    relation: alternative_to
    source_version_range: null
    target_version_range: null
    conditions: Both drive browser end-to-end tests; e2e adds agent goals and cache replay on top of Playwright for web, Playwright alone stays deterministic-only.
    status: conditional
    evidence_ids:
      - ev-001
  - target_id: tech:cypress
    relation: alternative_to
    source_version_range: null
    target_version_range: null
    conditions: Both drive browser end-to-end tests, with e2e adding agent goals and cache replay and Cypress providing a deterministic browser test runner.
    status: conditional
    evidence_ids:
      - ev-001
      - ev-002
  - target_id: tech:selenium
    relation: alternative_to
    source_version_range: null
    target_version_range: null
    conditions: Both automate browser testing, with e2e mixing agent goals with locators and Selenium driving browsers through WebDriver.
    status: conditional
    evidence_ids:
      - ev-002
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
    - workspace_filesystem
    - browser_or_emulator
    - model_credentials
  trust_notes: e2e redacts registered secrets from model input; keep credentials named at runtime, and review agent-run output like any test code before CI.
evidence:
  - id: ev-001
    claim: Official e2e site describes an Apache-2.0 TypeScript test runner mixing locators, agent goals, and cache replay, set up with npx e2e init.
    source_url: https://e2e.com
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-002
    claim: Official docs cover goals, locators, cache replay with zero model calls, web/mobile engines, CI release gates, and bringing your own model or subscription.
    source_url: https://e2e.com/docs
    source_tier: tier1_official_primary
    version_scope: rolling
    observed_at: '2026-12-12'
  - id: ev-003
    claim: YC directory lists e2e (e2e.com) as a Spring 2026 company.
    source_url: https://www.ycombinator.com/companies/e2e
    source_tier: tier4_community_unverified
    version_scope: null
    observed_at: '2026-12-12'
unknowns:
  - Latest stable npm version was not pinned here; hosted browser/device backend pricing is set by those providers.
spec:
  interface: cli
  install_methods:
    - npx
    - bunx
    - pnpm dlx
  primary_workflows:
    - write and run e2e tests
    - agent-goal exploration
    - bug bashes
    - e2e mcp for coding agents
    - CI release gates
  config_files:
    - e2e.config.ts
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# e2e

## Overview
e2e is an open-source (Apache-2.0) TypeScript end-to-end test runner for web and mobile apps. A test can use exact locators and `expect` assertions, natural-language agent steps (`agent.act`, `agent.assert`), or both in the same file. Verified agent steps are recorded and replayed from a cache with zero model calls, falling back to the agent only when the app changes.

## When to use
- You want tests described as user goals where UI shifts break selector chains, while keeping deterministic checks in code.
- You want one test API across Chromium/Firefox/WebKit, iOS simulators, and Android emulators.
- You want coding agents to explore, write, and debug tests via the e2e skill, MCP server, and JSON reports.

## When to avoid
- You need component tests, Maestro Studio/Cloud equivalents, or an HTML report.
- Your CI cannot carry a committed replay cache and must never call a model.

## Installation and setup
Initialize in your app directory, then run the suite (requires Node.js 24.8+, or 22.22.3+ on Node 22; Windows via WSL):

```bash
npx e2e init
npx e2e run
```

## Configuration and usage
Mix a goal with a deterministic check in one test; bring your own subscription, API key, gateway, or local model (`npx e2e login`):

```ts
import { test, expect } from 'e2e';

test('a member upgrades to Pro', async ({ app, agent, screen }) => {
  await app.open('/settings/billing');
  await agent.act('upgrade the workspace to the Pro plan');
  await agent.assert('the invoice preview shows a prorated amount');
  await expect(screen.getByRole('status')).toContainText('Pro');
});
```

## Limitations and trade-offs
- `agent.assert`, `agent.waitFor`, and `agent.extract` always call the model; only verified `agent.act` steps replay free.
- Mobile tests need Xcode/iOS simulator or the Android SDK/emulator locally.

## Security and trust
- Registered secrets are redacted from model input and filled by name at runtime; keep real credentials out of test code.
- Locator-only tests need no model or API key and suit strict CI release gates.

## Version notes
- Recorded as `unversioned` with `latest_stable: null`; the framework is Apache-2.0 open source on GitHub and releases were not pinned here.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Apache-2.0 runner mixing locators and agent goals, cache replay | e2e.com | 2026-12-12 |
| `ev-002` | Docs: engines, CI gates, bring-your-own model | e2e.com/docs | 2026-12-12 |
| `ev-003` | YC Spring 2026 company page | ycombinator.com/companies/e2e | 2026-12-12 |

**Unknowns:** Latest stable version and hosted backend pricing were not pinned here.
