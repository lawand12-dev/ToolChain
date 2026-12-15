---
schema_version: "2.0.0"
id: tech:steel-browser
record_revision: 2
kind: developer_tool
name: Steel
aliases:
- steel-browser
- Steel Browser
summary: Open-source browser API that provides session-based Chromium browsers for AI agents, compatible with Playwright and Puppeteer clients over CDP.
primary_category: agent-ecosystem
subcategory: agent-browsers
tags:
- open-source
- self-hosted
- typescript
- browser-automation
- api-first
maintainer:
  name: Steel
  type: company
  url: https://steel.dev
external_ids:
  github_repo: steel-dev/steel-browser
links:
  official_site: https://steel.dev
  documentation: https://docs.steel.dev
  repository: https://github.com/steel-dev/steel-browser
  changelog: https://github.com/steel-dev/steel-browser/releases
  pricing: null
  security_advisories: null
license:
  spdx: MIT
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: MIT-licensed open-source browser API is free to self-host; hosted Steel cloud terms are separate.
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
  note: Open-source self-hostable browser API with a hosted cloud offering; cloud pricing was not pinned here.
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "0.5.7-beta"
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
  - statement: Your agents need throwaway hosted browser sessions but you must self-host the browser infrastructure.
    evidence_ids:
    - ev-002
  - statement: You want Playwright or Puppeteer clients to connect to Steel sessions over the Chrome DevTools Protocol.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You need a fully managed vendor browser fleet and cannot operate Docker services for sessions.
    evidence_ids:
    - ev-002
  - statement: Your task needs LLM-level page understanding rather than raw browser sessions your own agent drives.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Self-hosting keeps data control but leaves session scaling, cleanup, and proxy operations to your team.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:playwright
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: Steel exposes Chromium sessions over CDP so existing Playwright or Puppeteer automation code can connect to them.
  status: conditional
  evidence_ids:
  - ev-002
- target_id: "tech:browserbase"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Steel and Browserbase both provide hosted browser sessions for agents; Steel is open source while Browserbase is a managed cloud."
  status: "conditional"
  evidence_ids: ["ev-002", "ev-004"]
- target_id: "tech:puppeteer"
  relation: "works_with"
  source_version_range: null
  target_version_range: null
  conditions: "Steel sessions can be driven by Puppeteer over CDP."
  status: "conditional"
  evidence_ids: ["ev-002", "ev-005"]
security:
  execution_model: mixed
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
  - outbound_https_to_target_sites
  - browser_session_access
  trust_notes: Sessions run untrusted web content; isolate the API, expire sessions promptly, and never reuse credentials meant for production sites.
evidence:
- id: ev-001
  claim: steel-dev/steel-browser is licensed under MIT and provides the Steel open-source browser API.
  source_url: https://github.com/steel-dev/steel-browser/blob/main/LICENSE
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Steel documentation describes session-based browser APIs that agents control with Playwright or Puppeteer.
  source_url: https://docs.steel.dev
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Official steel-dev/steel-browser release v0.5.7-beta confirms latest stable version 0.5.7-beta published 2026-12-04."
  source_url: "https://github.com/steel-dev/steel-browser/releases/tag/v0.5.7-beta"
  source_tier: "tier1_official_primary"
  version_scope: "0.5.7"
  observed_at: "2026-12-15"
- id: "ev-004"
  claim: "Official Browserbase documentation describes cloud browser infrastructure for AI agents."
  source_url: "https://docs.browserbase.com/"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
- id: "ev-005"
  claim: "Official Puppeteer documentation describes browser automation over the Chrome DevTools Protocol."
  source_url: "https://pptr.dev/"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
unknowns:
- Hosted Steel cloud pricing, limits, and regions were not pinned here.
spec:
  interface: daemon
  install_methods:
  - docker
  primary_workflows:
  - browser_sessions
  - playwright_over_cdp
  - puppeteer_over_cdp
  config_files: []
  ci_integration: true
  offline_capable: null
  lsp_or_ide_support: null
---

# Steel

## Overview
Steel is an open-source browser API for AI agents. It serves ephemeral Chromium sessions through a simple API and WebSocket/CDP endpoints, letting Playwright or Puppeteer code drive hosted browsers whether the Steel service runs on your own Docker hosts or in Steel Cloud.

## When to use
- Your agents need throwaway hosted browser sessions but you must self-host the browser infrastructure.
- You want Playwright or Puppeteer clients to connect to Steel sessions over the Chrome DevTools Protocol.

## When to avoid
- You need a fully managed vendor browser fleet and cannot operate Docker services for sessions.
- Your task needs LLM-level page understanding rather than raw browser sessions your own agent drives.

## Installation and setup
Clone the repository and bring up the services with Docker Compose per the official docs:

```bash
git clone https://github.com/steel-dev/steel-browser.git
cd steel-browser
docker compose up
```

## Configuration and usage
Create a session through the Steel API, point your Playwright or Puppeteer client at the returned CDP endpoint, and release the session when the task ends:

```text
Steel API base URL and session endpoint come from your local or cloud Steel deployment
```

## Limitations and trade-offs
- Steel provides browsers, not agent reasoning, so planning, extraction, and error recovery remain your agent framework's job.

## Security and trust
- Sessions run untrusted web content; isolate the API, expire sessions promptly, and never reuse credentials meant for production sites.

## Version notes
`latest_stable` is pinned to 0.5.7-beta from the official steel-dev/steel-browser release tag.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | steel-dev/steel-browser is licensed under MIT and provides the Steel open-sour | Official primary source | 2026-12-11 |
| `ev-002` | Official Steel documentation describes session-based browser APIs that agents c | Official docs/site | 2026-12-11 |
