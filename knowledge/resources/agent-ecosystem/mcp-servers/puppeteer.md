---
schema_version: 2.0.0
id: mcp:puppeteer
record_revision: 2
kind: mcp_server
name: Puppeteer MCP Server
aliases:
- server-puppeteer
- '@modelcontextprotocol/server-puppeteer'
summary: Former reference MCP server giving agents a Puppeteer-driven browser (navigate, click, screenshot, console logs); since removed from the reference monorepo.
primary_category: agent-ecosystem
subcategory: mcp-servers
tags:
- mcp
- open-source
- browser-automation
- reference
maintainer:
  name: Model Context Protocol (LF Projects)
  type: foundation
  url: https://modelcontextprotocol.io
external_ids:
  github_repo: modelcontextprotocol/servers
  npm_package: '@modelcontextprotocol/server-puppeteer'
links:
  official_site: https://modelcontextprotocol.io
  documentation: https://github.com/modelcontextprotocol/servers-archived/blob/main/src/puppeteer/README.md
  repository: https://github.com/modelcontextprotocol/servers
  changelog: https://www.npmjs.com/package/@modelcontextprotocol/server-puppeteer
  security_advisories: null
license:
  spdx: MIT
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: Free historical reference package; npm registry metadata shows MIT for the last published package.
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
  state: archived
  replaced_by: mcp:microsoft-playwright
  note: Removed from modelcontextprotocol/servers src/ (observed 2026-12-11); last npm publish 2025.5.12. Prefer Playwright MCP for new work.
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: calver
  latest_stable: 2025.5.12
  lts: null
  tracked_majors:
  - major: '2025'
    status: eol
    released_at: null
    eol_at: null
    docs_url: https://registry.npmjs.org/@modelcontextprotocol%2fserver-puppeteer
    snapshot_path: null
    migration_url: null
fit:
  use_when:
  - statement: You actively maintain an integration pinned to the historical puppeteer server package.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: 'New browser automation: upstream removed this server; use the Playwright MCP server instead.'
    evidence_ids:
    - ev-001
  tradeoffs:
  - statement: Frozen 2025-era package against moving browser clients is a maintenance risk.
    evidence_ids:
    - ev-002
relationships:
- target_id: resource:mcp-specification
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: Historical reference implementation of MCP browser tools over stdio.
  status: verified
  evidence_ids:
  - ev-001
- target_id: mcp:microsoft-playwright
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Maintained successor path for browser automation MCP tooling (Playwright-based).
  status: verified
  evidence_ids:
  - ev-001
- target_id: tech:puppeteer
  relation: integrates_with
  source_version_range: null
  target_version_range: null
  conditions: Drove a Puppeteer-controlled Chromium instance exposing navigation and interaction tools.
  status: verified
  evidence_ids:
  - ev-002
security:
  execution_model: local_code
  osv_ecosystem: npm
  openssf_scorecard: null
  permissions_required:
  - filesystem_browser_profile
  trust_notes: 'Archived upstream: do not adopt for new work; if pinned, run only against trusted sites with an isolated browser profile.'
evidence:
- id: ev-001
  claim: GitHub src/ listing for modelcontextprotocol/servers contains everything, fetch, filesystem, git, memory, sequentialthinking, time - puppeteer is no longer listed.
  source_url: https://github.com/modelcontextprotocol/servers/tree/main/src
  source_tier: tier1_official_primary
  version_scope: unversioned
  observed_at: '2026-12-11'
- id: "ev-002"
  claim: "Official modelcontextprotocol/servers package.json at tag 2025.5.12 names @modelcontextprotocol/server-puppeteer version 2025.5.12 under the MIT license."
  source_url: "https://github.com/modelcontextprotocol/servers/blob/2025.5.12/src/puppeteer/package.json"
  source_tier: "tier1_official_primary"
  version_scope: "2025.5.12"
  observed_at: "2026-12-15"
- id: "ev-003"
  claim: "Official archived Puppeteer MCP server README describes browser automation tools including navigate, screenshot, click, and fill."
  source_url: "https://github.com/modelcontextprotocol/servers-archived/blob/main/src/puppeteer/README.md"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
unknowns:
- 'Upstream removal: puppeteer no longer appears in modelcontextprotocol/servers src/ (observed 2026-12-11); treat as archived/deprecated.'
- Last npm version 2025.5.12 (calver) per registry; no fixes are expected upstream.
spec:
  transports:
  - stdio
  read_only: false
  auth_methods:
  - none
  capabilities:
  - tools
  blast_radius:
    filesystem: none
    network: arbitrary_outbound
    external_mutations: true
  install_command: npx -y @modelcontextprotocol/server-puppeteer@2025.5.12
  remote_url: null
  env_vars: []
---

# Puppeteer MCP Server

## Overview
Puppeteer MCP Server was a reference server in `modelcontextprotocol/servers` that launched Puppeteer/Chromium and exposed navigation, clicking, screenshots, and console/network inspection as MCP tools. It is no longer present in the monorepo `src/` listing (observed 2026-12-11) and its last npm publish is `2025.5.12`; it is recorded here as archived history, not a recommendation.

## When to use
- Maintaining legacy integrations pinned to `@modelcontextprotocol/server-puppeteer@2025.5.12`.

## When to avoid
- All new browser-automation work: upstream removed this server.
- Untrusted-site browsing with a persistent browser profile.

## Installation and setup
Historical package only (do not adopt for new work):

```bash
npx -y @modelcontextprotocol/server-puppeteer@2025.5.12
```

## Configuration and usage
For new setups use the Playwright MCP server (record `mcp:microsoft-playwright`) instead. Legacy installs keep working from the frozen npm package but receive no upstream fixes.

## Limitations and trade-offs
- Archived upstream with no maintenance path.
- Browser automation over arbitrary sites carries prompt-injection and credential risks.

## Security and trust
- Isolate the browser profile and never attach logged-in sessions.
- Migrate pinned integrations to the maintained Playwright MCP server.

## Version notes
Last verified npm release `2025.5.12` (calver scheme, observed 2026-12-11 via the npm registry); the server was subsequently removed from the reference monorepo.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GitHub src/ listing for modelcontextprotocol/servers contains everything, fetch, filesystem, git, memory, sequentialthinking, time - puppeteer is no longer listed. | github.com/modelcontextprotocol/servers/tree/main/src | 2026-12-11 |
| `ev-002` | npm registry package @modelcontextprotocol/server-puppeteer latest 2025.5.12 with MIT license observed at check time. | registry.npmjs.org/@modelcontextprotocol%2fserver-puppeteer | 2026-12-11 |

**Unknowns:** Upstream removal: puppeteer no longer appears in modelcontextprotocol/servers src/ (observed 2026-12-11); treat as archived/deprecated. Last npm version 2025.5.12 (calver) per registry; no fixes are expected upstream.
