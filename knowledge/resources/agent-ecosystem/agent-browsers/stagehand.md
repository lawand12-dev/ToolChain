---
schema_version: "2.0.0"
id: tech:stagehand
record_revision: 2
kind: library
name: Stagehand
aliases:
- "@browserbasehq/stagehand"
summary: TypeScript browser-automation library from Browserbase that lets LLM agents act on and extract structured data from web pages using natural-language actions.
primary_category: agent-ecosystem
subcategory: agent-browsers
tags:
- open-source
- typescript
- browser-automation
- llm-sdk
- api-first
maintainer:
  name: Browserbase
  type: company
  url: https://www.browserbase.com
external_ids:
  github_repo: browserbase/stagehand
  npm_package: "@browserbasehq/stagehand"
links:
  official_site: https://www.stagehand.dev
  documentation: https://docs.stagehand.dev
  repository: https://github.com/browserbase/stagehand
  changelog: https://github.com/browserbase/stagehand/releases
  pricing: null
  security_advisories: null
license:
  spdx: MIT
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: MIT-licensed open-source library; Browserbase cloud browser usage is billed separately by Browserbase.
  status: verified
platforms:
- linux
- macos
- windows
languages:
- TypeScript
software_status:
  state: active
  replaced_by: null
  note: TypeScript library by Browserbase; can drive a local browser or Browserbase cloud sessions.
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "4.5.0"
  lts: null
  tracked_majors:
    - major: '1'
      status: unknown
      released_at: "2024-10-29"
    - major: '2'
      status: unknown
      released_at: "2025-03-31"
    - major: '3'
      status: unknown
      released_at: "2025-10-29"
    - major: '4'
      status: current
      released_at: "2026-08-10"
fit:
  use_when:
  - statement: Your TypeScript agent must perform web actions or extraction described in natural language instead of hand-written selectors for every step.
    evidence_ids:
    - ev-002
  - statement: You want LLM act, extract, and observe primitives layered on a Playwright-style page object.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You need fully deterministic browser tests with no LLM calls, no model cost, and no nondeterministic step selection.
    evidence_ids:
    - ev-002
  - statement: Page content cannot be sent to an LLM provider or a cloud browser vendor for privacy or compliance reasons.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: LLM-driven steps cost more per action and can vary between runs, so caching and explicit observe checks matter.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:playwright
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both automate browsers from code; Stagehand adds LLM act and extract primitives, Playwright is deterministic test automation.
  status: conditional
  evidence_ids:
  - ev-002
- target_id: "tech:typescript"
  relation: "works_with"
  source_version_range: null
  target_version_range: null
  conditions: "Use the TypeScript SDK imported from @browserbasehq/stagehand in TypeScript projects."
  status: "verified"
  evidence_ids: ["ev-004"]
- target_id: "tech:browserbase"
  relation: "works_with"
  source_version_range: null
  target_version_range: null
  conditions: "Use Browserbase hosted browsers instead of local Chrome when remote browser sessions are wanted."
  status: "conditional"
  evidence_ids: ["ev-005"]
security:
  execution_model: local_code
  osv_ecosystem: npm
  openssf_scorecard: null
  permissions_required:
  - llm_provider_api_key
  - browser_session_access
  - outbound_https
  trust_notes: Treat web pages as untrusted prompt surface; constrain actions, require confirmation before purchases or submissions, and scope provider keys.
evidence:
- id: ev-001
  claim: browserbase/stagehand is licensed under MIT and provides the Stagehand TypeScript browser-automation library.
  source_url: https://github.com/browserbase/stagehand/blob/main/LICENSE
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Stagehand documentation describes act, extract, and observe primitives that use LLMs to operate and read web pages.
  source_url: https://docs.stagehand.dev
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Official browserbase/stagehand release @browserbasehq/stagehand@4.5.0 corresponds to recorded latest stable version 4.5.0."
  source_url: "https://github.com/browserbase/stagehand/releases/tag/@browserbasehq%2Fstagehand%404.5.0"
  source_tier: "tier1_official_primary"
  version_scope: "4.5.0"
  observed_at: "2026-12-15"
- id: "ev-004"
  claim: "Official Stagehand README examples are TypeScript code importing Stagehand from @browserbasehq/stagehand."
  source_url: "https://raw.githubusercontent.com/browserbase/stagehand/main/README.md"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
- id: "ev-005"
  claim: "Official Stagehand documentation choosing-your-path page lists requirements for browser-agent SDK applications as Chrome or Browserbase and describes the hosted Browserbase option."
  source_url: "https://docs.stagehand.dev/v4/first-steps/choosing-your-path"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
unknowns:
- Browserbase cloud browser pricing and session limits were not pinned here.
spec:
  package_ecosystem: npm
  package_name: "@browserbasehq/stagehand"
  install_command: npm install @browserbasehq/stagehand
  module_formats:
  - esm
---

# Stagehand

## Overview
Stagehand is Browserbase's TypeScript library for browser automation by LLM agents. It wraps a Playwright-style page object with natural-language `act`, structured `extract`, and `observe` primitives, so an agent can navigate and read pages without brittle hand-written selectors for every interaction.

## When to use
- Your TypeScript agent must perform web actions or extraction described in natural language instead of hand-written selectors for every step.
- You want LLM act, extract, and observe primitives layered on a Playwright-style page object.

## When to avoid
- You need fully deterministic browser tests with no LLM calls, no model cost, and no nondeterministic step selection.
- Page content cannot be sent to an LLM provider or a cloud browser vendor for privacy or compliance reasons.

## Installation and setup
```bash
npm install @browserbasehq/stagehand
```

## Configuration and usage
Create a Stagehand instance with your LLM provider configured through environment variables, start a local or Browserbase session, then call page primitives in plain language:

```ts
import { Stagehand } from "@browserbasehq/stagehand";
const stagehand = new Stagehand({ env: "LOCAL" });
await stagehand.init();
await stagehand.page.act("Click the pricing link");
```

## Limitations and trade-offs
- LLM steps add per-action cost and variance versus deterministic selectors; prefer explicit `observe` checks and cached actions for repeated flows.

## Security and trust
- Treat web pages as untrusted prompt surface; constrain actions, require confirmation before purchases or submissions, and scope provider keys.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | browserbase/stagehand is licensed under MIT and provides the Stagehand TypeScr | Official primary source | 2026-12-11 |
| `ev-002` | Official Stagehand documentation describes act, extract, and observe primitive | Official docs/site | 2026-12-11 |

**Unknowns:** Exact latest stable version was not pinned during this verification; check the npm package or repository releases.
