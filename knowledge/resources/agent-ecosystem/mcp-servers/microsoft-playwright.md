---
schema_version: "2.0.0"
id: "mcp:microsoft-playwright"
record_revision: 1
kind: "mcp_server"
name: "Playwright MCP"
aliases: ["@playwright/mcp", "playwright-mcp"]
summary: "Official Microsoft MCP server enabling coding agents to automate Chromium, Firefox, and WebKit via structured accessibility snapshots."
primary_category: "agent-ecosystem"
subcategory: "mcp-servers"
tags: ["open-source", "mcp", "browser-automation", "testing", "typescript"]
maintainer:
  name: "Microsoft"
  type: "company"
  url: "https://playwright.dev"
external_ids:
  context7_id: "/microsoft/playwright-mcp"
  npm_package: "@playwright/mcp"
  purl: "pkg:npm/%40playwright/mcp"
  github_repo: "microsoft/playwright-mcp"
links:
  official_site: "https://playwright.dev"
  documentation: https://playwright.dev/mcp/introduction
  repository: "https://github.com/microsoft/playwright-mcp"
  changelog: "https://github.com/microsoft/playwright-mcp/releases"
  security_advisories: "https://github.com/microsoft/playwright-mcp/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source MCP server."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Requires Node.js 20+ as of v0.0.86; supports Linux ARM64 Chrome installer."
verification:
  status: "verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "0.0.86"
  tracked_majors: [{"major": "0", "status": "current", "released_at": "2025-03-21"}]
  lts: null
fit:
  use_when:
    - statement: "A coding agent needs deterministic browser interaction, accessibility-tree snapshots, form verification, and screenshot capture."
      evidence_ids: ["ev-001", "ev-002"]
  avoid_when:
    - statement: "You only need read-only static HTML/Markdown scraping without live DOM interaction."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Accessibility-tree snapshots save tokens vs raw screenshots while running a full local browser carries higher CPU/RAM overhead."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "resource:mcp-specification"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Runs over standard MCP stdio or HTTP transports."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:playwright"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The MCP server drives the same Chromium, Firefox, and WebKit browsers as the Playwright framework."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "tech:nodejs"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Playwright MCP runs as a Node.js server and recent releases require Node.js 20 or newer."
    status: "verified"
    evidence_ids:
      - "ev-001"
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["browser_process", "outbound_network", "optional_file_download"]
  trust_notes: "Web pages visited in automated sessions can contain prompt injections; isolate browser profiles from personal credentials."
evidence:
  - id: "ev-001"
    claim: "GitHub release v0.0.86 published 2026-11-18 requires Node.js >= 20 and adds Linux ARM64 Chrome install support."
    source_url: "https://github.com/microsoft/playwright-mcp/releases/tag/v0.0.86"
    source_tier: "tier1_official_primary"
    version_scope: "0.0.86"
    observed_at: "2026-12-01"
  - id: "ev-002"
    claim: "Official repository documents accessibility-snapshot browser automation over MCP under Apache-2.0."
    source_url: "https://github.com/microsoft/playwright-mcp"
    source_tier: "tier1_official_primary"
    version_scope: "0.0.x"
    observed_at: "2026-12-01"
  - id: "ev-003"
    claim: "Official repository README documents browser backends, headless and isolated options, and MCP client configuration for Playwright MCP."
    source_url: "https://github.com/microsoft/playwright-mcp/blob/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: "0.0.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Microsoft Playwright official site documents cross-browser automation for Chromium, Firefox, and WebKit used by the MCP server."
    source_url: "https://playwright.dev/"
    source_tier: "tier1_official_primary"
    version_scope: "0.0.x"
    observed_at: "2026-12-11"
  - id: ev-005
    claim: "Tracked majors (0) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://registry.npmjs.org/%40playwright%2Fmcp
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-006
    claim: "Tracked majors (0) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://registry.npmjs.org/%40playwright%2Fmcp
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-007
    claim: "Official playwright.dev Playwright MCP introduction page (https://playwright.dev/mcp/introduction) documents the MCP server for Playwright browser automation."
    source_url: https://playwright.dev/mcp/introduction
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Pre-1.0 CLI flags and extension capabilities may change between 0.0.x releases."
spec:
  transports: ["stdio", "streamable_http"]
  read_only: false
  auth_methods: ["none", "local_session"]
  capabilities: ["tools"]
  blast_radius:
    filesystem: "workspace_write"
    network: "arbitrary_outbound"
    external_mutations: true
  install_command: "npx -y @playwright/mcp@0.0.86"
  remote_url: null
  env_vars: []
---

# Playwright MCP

## Overview
Playwright MCP is Microsoft's Apache-2.0 Model Context Protocol server that lets AI coding agents navigate web apps, inspect structured accessibility trees, click controls, fill forms, and verify live UI behavior.

## When to use
- End-to-end UI verification, click-through QA gates, and browser automation directly from coding agents.

## When to avoid
- Bulk static page scraping where a lightweight HTTP scraper avoids browser memory overhead.

## Installation and setup
```json
{
  "mcpServers": {
    "playwright": {
      "command": "npx",
      "args": ["-y", "@playwright/mcp@0.0.86"]
    }
  }
}
```

## Configuration and usage
Use `browser_navigate`, `browser_snapshot`, `browser_click`, and `browser_console_messages` to verify rendered DOM and interactive flows.

## Limitations and trade-offs
- Pre-1.0 (`0.0.x`) versions evolve rapidly; pin an explicit package version in shared team configs.

## Security and trust
- Runs a real browser with arbitrary network access and optional file downloads; never attach authenticated personal profiles when browsing untrusted sites.

## Version notes
- `v0.0.86` (2026-11-18) requires Node.js 20+ and adds Linux ARM64 Chrome support.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `v0.0.86`, Node 20+, ARM64 | GitHub release | 2026-12-01 |
| `ev-002` | Accessibility-snapshot MCP design | GitHub repository | 2026-12-01 |
| `ev-003` | Browser backends and client config | Playwright MCP README | 2026-12-11 |
| `ev-004` | Microsoft Playwright official site | playwright.dev | 2026-12-11 |

**Unknowns:** Pre-1.0 flag stability across upcoming 0.0.x releases.
