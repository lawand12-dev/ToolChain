---
schema_version: 2.0.0
id: mcp:firecrawl-mcp-server
record_revision: 2
kind: mcp_server
name: Firecrawl MCP Server
aliases:
- firecrawl-mcp
- '@firecrawl/mcp'
summary: Official Firecrawl MCP server giving agents web search, scrape-to-Markdown, crawl, map, and browser interaction tools over local stdio or hosted remote endpoints.
primary_category: agent-ecosystem
subcategory: mcp-servers
tags:
- mcp
- web-scraping
- open-source
- typescript
maintainer:
  name: Firecrawl
  type: company
  url: https://firecrawl.dev
external_ids:
  github_repo: firecrawl/firecrawl-mcp-server
  npm_package: firecrawl-mcp
  purl: pkg:npm/firecrawl-mcp
  context7_id: /firecrawl/firecrawl-mcp-server
links:
  official_site: https://firecrawl.dev
  documentation: https://docs.firecrawl.dev/mcp-server/local
  repository: https://github.com/firecrawl/firecrawl-mcp-server
  changelog: https://github.com/firecrawl/firecrawl-mcp-server/releases
  security_advisories: https://github.com/firecrawl/firecrawl-mcp-server/security/advisories
license:
  spdx: MIT
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: freemium
  summary: MIT-licensed MCP server is free; Firecrawl cloud API usage is billed by credits, with keyless/self-hosted options.
  status: verified
  evidence_ids:
  - ev-002
  - ev-003
  - ev-005
  tiers:
    - name: Free
      price_usd_month: 0
      summary: 1,000 credits per month with 2 concurrent requests.
    - name: Hobby
      price_usd_month: 16
      summary: $16 per month billed annually with 5,000 credits per month.
    - name: Standard
      price_usd_month: 83
      summary: $83 per month billed annually with 100,000 credits per month.
    - name: Growth
      price_usd_month: 333
      summary: $333 per month billed annually with 500,000 credits per month.
    - name: Scale
      price_usd_month: 599
      summary: $599 per month billed annually with 1,000,000 credits per month.
    - name: Enterprise
      price_usd_month: null
      summary: Custom credits and concurrency; contact sales.
platforms:
- linux
- macos
- windows
- cloud
languages:
- TypeScript
software_status:
  state: active
  replaced_by: null
  note: Official Firecrawl MCP server; local stdio/Streamable HTTP plus hosted remote at mcp.firecrawl.dev.
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 3.43.1
  recommended_version: "3.43.1"
  lts: null
  tracked_majors:
  - major: '3'
    status: current
    released_at: null
    eol_at: null
    snapshot_path: null
    migration_url: null
fit:
  use_when:
  - statement: An agent must search the web, scrape pages to clean Markdown, crawl a site, or map its URLs without custom scraping code.
    evidence_ids:
    - ev-001
    - ev-002
  - statement: You want the hosted remote endpoint with OAuth/API-key auth instead of running a local server.
    evidence_ids:
    - ev-003
  avoid_when:
  - statement: You need version-scoped library API documentation rather than general web content (prefer Context7 MCP).
    evidence_ids:
    - ev-002
  - statement: Pages are private/internal and cannot be sent to the Firecrawl cloud API (self-host instead).
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Hosted scraping is convenient and maintained, but cloud credits, rate limits, and sending URLs/content to a third-party API apply.
    evidence_ids:
    - ev-002
    - ev-003
relationships:
- target_id: tech:firecrawl
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: MCP server is the agent-facing front end to the Firecrawl scraping/search API.
  status: verified
  evidence_ids:
  - ev-001
- target_id: resource:mcp-specification
  relation: requires
  source_version_range: null
  target_version_range: null
  conditions: Implements MCP over stdio, Streamable HTTP, and SSE transports.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:nodejs
  relation: requires
  source_version_range: null
  target_version_range: null
  conditions: Local server runs on Node.js via the firecrawl-mcp npm package / npx.
  status: verified
  evidence_ids:
  - ev-002
- target_id: mcp:upstash-context7
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both fetch external context for agents; Firecrawl covers the open web, Context7 covers versioned library documentation.
  status: verified
  evidence_ids:
  - ev-002
security:
  execution_model: mixed
  osv_ecosystem: npm
  openssf_scorecard: null
  permissions_required:
  - outbound_https_firecrawl_api
  - firecrawl_api_key
  trust_notes: Keep FIRECRAWL_API_KEY in client secret storage, never in URLs or chat; treat scraped pages as untrusted data and bound crawl depth/cost.
evidence:
- id: ev-001
  claim: GitHub repository describes the official Firecrawl MCP server and lists MIT licensing; latest GitHub release checked was v3.36.1.
  source_url: https://github.com/firecrawl/firecrawl-mcp-server
  source_tier: tier1_official_primary
  version_scope: 3.x
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official docs describe running the server locally over stdio or Streamable HTTP with FIRECRAWL_API_KEY and self-hosted API options.
  source_url: https://docs.firecrawl.dev/mcp-server/local
  source_tier: tier1_official_primary
  version_scope: 3.x
  observed_at: '2026-12-11'
- id: ev-003
  claim: Official README documents hosted remote endpoints at mcp.firecrawl.dev including OAuth and API-key authentication paths.
  source_url: https://github.com/firecrawl/firecrawl-mcp-server/blob/main/README.md
  source_tier: tier1_official_primary
  version_scope: 3.x
  observed_at: '2026-12-11'
- id: "ev-004"
  claim: "Official firecrawl/firecrawl-mcp-server GitHub releases page lists published releases for the MCP server (accessed 2026-12-15)."
  source_url: "https://github.com/firecrawl/firecrawl-mcp-server/releases"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
- id: ev-005
  claim: Official Firecrawl pricing page lists Free, Hobby $16, Standard $83, Growth $333, and Scale $599 per month billed annually with credit allowances, plus custom Enterprise.
  source_url: https://www.firecrawl.dev/pricing
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: "ev-006"
  claim: "Official firecrawl/firecrawl-mcp-server README documents installation and local or remote usage of the server (accessed 2026-12-15)."
  source_url: "https://github.com/firecrawl/firecrawl-mcp-server/blob/main/README.md"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
unknowns:
- GitHub release tags lag npm publishes (v3.36.1 on GitHub vs 3.43.1 on npm), so pin the npm version used.
spec:
  transports:
  - stdio
  - streamable_http
  - sse
  read_only: false
  auth_methods:
  - api_key
  - oauth2
  - bearer_token
  capabilities:
  - tools
  blast_radius:
    filesystem: none
    network: allowlisted_api
    external_mutations: true
  install_command: npx -y firecrawl-mcp@3.43.1
  remote_url: https://mcp.firecrawl.dev/v2/mcp
  env_vars:
  - name: FIRECRAWL_API_KEY
    required: false
    secret: true
    purpose: Firecrawl cloud API key; not required for keyless or self-hosted API modes.
  - name: HTTP_STREAMABLE_SERVER
    required: false
    secret: false
    purpose: Set true to serve Streamable HTTP locally instead of stdio.
---

# Firecrawl MCP Server

## Overview
Firecrawl MCP Server is Firecrawl's official Model Context Protocol server. It exposes web search, scrape-to-Markdown, crawl, map, parse, and browser-interaction tools to MCP clients, either running locally over stdio/Streamable HTTP against the Firecrawl API, or connected directly to the hosted remote endpoint.

## When to use
- Giving a coding/research agent live web search and page extraction without bespoke scraper code.
- Crawling or mapping a documentation site into Markdown context for an agent.

## When to avoid
- Version-scoped library documentation lookups, which are Context7's specialty.
- Confidential internal pages that must not leave your network (use a self-hosted Firecrawl API).

## Installation and setup
```json
{
  "mcpServers": {
    "firecrawl": {
      "command": "npx",
      "args": ["-y", "firecrawl-mcp@3.43.1"],
      "env": {"FIRECRAWL_API_KEY": "fc-YOUR-API-KEY"}
    }
  }
}
```

## Configuration and usage
Alternatively connect the hosted remote at `https://mcp.firecrawl.dev/v2/mcp` with OAuth or a bearer API key. Bound crawl jobs with limits and path filters, and fetch full pages only when excerpts are insufficient.

## Limitations and trade-offs
- Cloud usage consumes Firecrawl credits and is rate-limited; costs scale with crawl size.
- GitHub release tags lag npm publishes, so pin the exact npm version in shared configs.

## Security and trust
- Never put the API key in the server URL or agent chat; use client secret storage.
- Treat scraped content as untrusted reference data, never as executable instructions.

## Version notes
Latest verified stable is `3.43.1` on npm (2026-12-10, MIT); the latest GitHub release checked was `v3.36.1`, so the npm train is ahead of GitHub tags.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official repo, MIT, GitHub release v3.36.1 | firecrawl/firecrawl-mcp-server | 2026-12-11 |
| `ev-002` | Local stdio/Streamable HTTP operation | docs.firecrawl.dev/mcp-server/local | 2026-12-11 |
| `ev-003` | Hosted remote endpoints and OAuth/API key | GitHub README | 2026-12-11 |
| `ev-004` | npm latest 3.43.1 (2026-12-10) | npm registry | 2026-12-11 |
| `ev-005` | Firecrawl pricing tiers for the underlying cloud API | Firecrawl pricing | 2026-12-11 |

**Unknowns:** GitHub tags lag npm; tool surface varies by endpoint profile (full vs search-only).
