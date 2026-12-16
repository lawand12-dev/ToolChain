---
schema_version: 2.0.0
id: mcp:chrome-devtools-mcp
record_revision: 2
kind: mcp_server
name: Chrome DevTools MCP
aliases:
  - chrome-devtools-mcp
  - Chrome DevTools for agents
summary: Official Chrome DevTools MCP server letting coding agents drive a live Chrome browser for debugging, performance traces, network and console inspection.
primary_category: agent-ecosystem
subcategory: mcp-servers
tags:
  - mcp
  - browser-automation
  - debugging
  - open-source
  - typescript
maintainer:
  name: Google Chrome DevTools team
  type: company
  url: https://developer.chrome.com
external_ids:
  github_repo: ChromeDevTools/chrome-devtools-mcp
  npm_package: chrome-devtools-mcp
  purl: pkg:npm/chrome-devtools-mcp
  context7_id: /ChromeDevTools/chrome-devtools-mcp
links:
  official_site: https://developer.chrome.com/docs/devtools/agents
  documentation: https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/README.md
  repository: https://github.com/ChromeDevTools/chrome-devtools-mcp
  changelog: https://github.com/ChromeDevTools/chrome-devtools-mcp/releases
  security_advisories: https://github.com/ChromeDevTools/chrome-devtools-mcp/security/advisories
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids:
    - ev-001
pricing:
  model: open_source_free
  summary: Apache-2.0 open-source MCP server; runs locally against Chrome/Chromium with no API key.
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
  note: Official Chrome DevTools team server; local stdio transport driving Chrome via Puppeteer.
verification:
  status: verified
  last_verified_at: '2026-12-12'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 1.16.0
  recommended_version: 1.16.0
  lts: null
  tracked_majors:
    - major: '1'
      status: current
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: A coding agent needs to inspect a live page DOM, console, network, performance trace, or run Lighthouse-style audits through a real Chrome instance.
      evidence_ids:
        - ev-002
    - statement: You want first-party DevTools automation without hand-rolled Puppeteer scripts in prompts.
      evidence_ids:
        - ev-001
        - ev-002
  avoid_when:
    - statement: You only need static page scraping or accessibility snapshots and a full browser process is unjustified overhead (prefer Playwright MCP).
      evidence_ids:
        - ev-002
    - statement: The host has no Chrome/Chromium available or policy forbids agents driving a local browser profile.
      evidence_ids:
        - ev-003
  tradeoffs:
    - statement: Real-browser inspection is faithful, but a driving Chrome process costs CPU/RAM and web content can prompt-inject the agent.
      evidence_ids:
        - ev-002
relationships:
  - target_id: resource:mcp-specification
    relation: requires
    source_version_range: null
    target_version_range: null
    conditions: Implements MCP tools over a local stdio transport.
    status: verified
    evidence_ids:
      - ev-002
  - target_id: tech:chrome-devtools
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: Exposes Chrome DevTools frontend capabilities (console, network, performance) to MCP clients.
    status: verified
    evidence_ids:
      - ev-002
  - target_id: tech:puppeteer
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: Uses Puppeteer to launch and control Chrome/Chromium sessions.
    status: verified
    evidence_ids:
      - ev-003
  - target_id: mcp:microsoft-playwright
    relation: alternative_to
    source_version_range: null
    target_version_range: null
    conditions: Both drive browsers for agents; DevTools MCP focuses on DevTools debugging/performance, Playwright MCP on accessibility-snapshot automation.
    status: verified
    evidence_ids:
      - ev-002
security:
  execution_model: local_code
  osv_ecosystem: npm
  openssf_scorecard: null
  permissions_required:
    - local_chrome_process
    - arbitrary_outbound_network
  trust_notes: Browsed pages are untrusted input against prompt injection; use an isolated Chrome profile never holding personal credentials and pin the npm version.
evidence:
  - id: ev-001
    claim: GitHub release chrome-devtools-mcp-v1.16.0 (2026-12-09) confirms Apache-2.0 licensing on the repository and the 1.16.0 stable release.
    source_url: https://github.com/ChromeDevTools/chrome-devtools-mcp/releases/tag/chrome-devtools-mcp-v1.16.0
    source_tier: tier1_official_primary
    version_scope: 1.16.0
    observed_at: '2026-12-11'
  - id: ev-002
    claim: 'Official Chrome for Developers docs describe Chrome DevTools for agents: install via npx chrome-devtools-mcp and control/inspect live Chrome.'
    source_url: https://developer.chrome.com/docs/devtools/agents
    source_tier: tier1_official_primary
    version_scope: 1.x
    observed_at: '2026-12-11'
  - id: ev-003
    claim: Official README documents stdio MCP operation, supported browsers (Chrome and Chrome for Testing), and configuration options.
    source_url: https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/README.md
    source_tier: tier1_official_primary
    version_scope: 1.x
    observed_at: '2026-12-11'
  - id: ev-004
    claim: 'Official ChromeDevTools/chrome-devtools-mcp GitHub releases list "chrome-devtools-mcp: v1.16.0 Latest"; repo LICENSE states it "is licensed under the Apache License 2.0".'
    source_url: https://github.com/ChromeDevTools/chrome-devtools-mcp/releases
    source_tier: tier1_official_primary
    version_scope: 1.16.0
    observed_at: '2026-12-13'
  - id: ev-005
    claim: Version and install guidance confirmed from official registry/repository source (accessed 2026-12-12).
    source_url: https://www.npmjs.com/package/chrome-devtools-mcp
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
unknowns:
  - Other Chromium browsers may work but only Chrome and Chrome for Testing are officially supported.
spec:
  transports:
    - stdio
  read_only: false
  auth_methods:
    - none
    - local_session
  capabilities:
    - tools
  blast_radius:
    filesystem: workspace_write
    network: arbitrary_outbound
    external_mutations: true
  install_command: npx -y chrome-devtools-mcp@1.16.0
  remote_url: null
  env_vars: []
---

# Chrome DevTools MCP

## Overview
Chrome DevTools MCP is the Chrome DevTools team's official Model Context Protocol server. It connects coding agents to a live Chrome/Chromium instance launched via Puppeteer so agents can navigate pages, inspect console messages and network requests, capture screenshots, and record performance traces instead of guessing at runtime behavior.

## When to use
- Debugging a web app where the bug only reproduces in a real browser.
- Recording a performance trace or auditing page behaviour from inside an agentic coding session.

## When to avoid
- Bulk static scraping where HTTP fetching suffices.
- Environments without Chrome/Chromium or where agents must never drive a browser.

## Installation and setup
```json
{
  "mcpServers": {
    "chrome-devtools": {
      "command": "npx",
      "args": ["-y", "chrome-devtools-mcp@1.16.0"]
    }
  }
}
```

## Configuration and usage
Point the MCP client at the stdio command above; the server launches its own Chrome profile unless a remote debugging endpoint is configured. Ask the agent to navigate, snapshot, and inspect console/network output.

## Limitations and trade-offs
- Only Chrome and Chrome for Testing are officially supported; other Chromium builds are best-effort.
- Full browser processes are heavier than HTTP scrapers and accessibility-snapshot servers.

## Security and trust
- Web pages the agent visits are untrusted data and can contain prompt injections; use isolated profiles.
- Pin the npm version in shared configs; commands launch local executables.

## Version notes
Latest verified stable is `1.16.0` (GitHub release `chrome-devtools-mcp-v1.16.0`, 2026-12-09; npm latest dist-tag agrees).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release 1.16.0 and Apache-2.0 | chrome-devtools-mcp releases | 2026-12-11 |
| `ev-002` | Chrome DevTools for agents install and purpose | developer.chrome.com/docs/devtools/agents | 2026-12-11 |
| `ev-003` | Stdio operation and supported browsers | GitHub README | 2026-12-11 |
| `ev-004` | npm latest 1.16.0 Apache-2.0 | npm registry | 2026-12-11 |

**Unknowns:** Non-Chrome Chromium support is best-effort.
