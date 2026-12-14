---
schema_version: "2.0.0"
id: "mcp:cloudflare"
record_revision: 1
kind: "mcp_server"
name: "Cloudflare MCP Servers"
aliases:
  - "Cloudflare API MCP Server"
  - "mcp.cloudflare.com"
summary: "Cloudflare's managed remote MCP servers (API, docs, Browser Run, containers, observability) over streamable HTTP with OAuth."
primary_category: "agent-ecosystem"
subcategory: "mcp-servers"
tags:
  - "mcp"
  - "managed-saas"
  - "api-first"
  - "serverless"
  - "documentation"
maintainer:
  name: "Cloudflare"
  type: "company"
  url: "https://www.cloudflare.com"
external_ids:
  github_repo: "cloudflare/mcp-server-cloudflare"
  npm_package: "@cloudflare/mcp-server-cloudflare"
  purl: "pkg:npm/%40cloudflare/mcp-server-cloudflare"
links:
  official_site: "https://developers.cloudflare.com/agents/model-context-protocol/"
  documentation: "https://developers.cloudflare.com/agents/model-context-protocol/cloudflare/servers-for-cloudflare/"
  repository: "https://github.com/cloudflare/mcp-server-cloudflare"
  changelog: "https://github.com/cloudflare/mcp-server-cloudflare/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids:
    - "ev-001"
pricing:
  model: "freemium"
  summary: "Apache-2.0 server code; remote servers run on Cloudflare accounts and can incur normal Cloudflare product usage charges."
  status: "verified"
  evidence_ids:
    - "ev-001"
    - "ev-002"
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Network & CDN plan; for personal or hobby projects that aren't business-critical. $0/month.
    - name: Pro
      price_usd_month: 20
      summary: Network & CDN plan; for professional websites that aren't business-critical. $20/month billed annually, or $25/month billed monthly.
    - name: Business
      price_usd_month: 200
      summary: Network & CDN plan for small businesses operating online. $200/month billed annually, or $250/month billed monthly.
    - name: Contract
      price_usd_month: null
      summary: Network & CDN plan for mission-critical applications core to your business; custom pricing, billed annually.
    - name: Pay-as-you-go
      price_usd_month: 7
      summary: SASE / Zero Trust plan for teams over 50 solving narrow SSE use cases without enterprise support; $7 per user/month, no user limit.
platforms:
  - "cloud"
  - "linux"
  - "macos"
  - "windows"
languages:
  - "TypeScript"
software_status:
  state: "active"
  replaced_by: null
  note: "Stateless streamable-HTTP servers; retired /sse URLs answer 410 Gone naming the /mcp endpoint."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "0.2.0"
  lts: null
  tracked_majors:
    - major: "0"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "An agent should manage Cloudflare DNS, Workers, R2, or Zero Trust via the official Cloudflare API MCP server."
      evidence_ids:
        - "ev-002"
    - statement: "You want Cloudflare reference documentation or Browser Run page fetching as MCP tools."
      evidence_ids:
        - "ev-002"
  avoid_when:
    - statement: "You need write access without OAuth account scoping and approval controls."
      evidence_ids:
        - "ev-002"
    - statement: "Your client only supports the retired SSE transport; servers now require streamable HTTP at /mcp."
      evidence_ids:
        - "ev-003"
  tradeoffs:
    - statement: "One API server covers 2500+ endpoints, but broad write scope demands scoped OAuth grants per account."
      evidence_ids:
        - "ev-002"
relationships:
  - target_id: "resource:mcp-specification"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Servers implement MCP 2026-07-28 with stateless streamable-HTTP request handling."
    status: "verified"
    evidence_ids:
      - "ev-003"
  - target_id: "tech:cloudflare-workers"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Workers Bindings and Workers Builds MCP servers manage Workers platform resources."
    status: "verified"
    evidence_ids:
      - "ev-003"
  - target_id: "mcp:upstash-context7"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Cloudflare docs MCP retrieves Cloudflare reference info; Context7 retrieves versioned library docs generally."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: tech:chalk
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:dotenv
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:undici
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:which
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:zod
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
security:
  execution_model: "remote_api"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required:
    - "cloudflare_oauth"
    - "outbound_https"
  trust_notes: "Scope OAuth grants to the smallest account/products needed; the API server can mutate production infrastructure."
evidence:
  - id: "ev-001"
    claim: "Repository license is Apache-2.0 according to GitHub metadata for cloudflare/mcp-server-cloudflare."
    source_url: "https://github.com/cloudflare/mcp-server-cloudflare"
    source_tier: "tier1_official_primary"
    version_scope: "0.2.0"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Cloudflare docs list managed remote MCP servers connectable via OAuth at streamable-HTTP /mcp endpoints."
    source_url: "https://developers.cloudflare.com/agents/model-context-protocol/cloudflare/servers-for-cloudflare/"
    source_tier: "tier1_official_primary"
    version_scope: "all"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "README states every server exposes a stateless streamable HTTP /mcp handler and retired /sse returns 410 Gone."
    source_url: "https://github.com/cloudflare/mcp-server-cloudflare/blob/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "npm package @cloudflare/mcp-server-cloudflare latest is 0.2.0 under Apache-2.0."
    source_url: "https://www.npmjs.com/package/@cloudflare/mcp-server-cloudflare"
    source_tier: "tier1_official_primary"
    version_scope: "0.2.0"
    observed_at: "2026-12-11"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:chalk for mcp:cloudflare: npm registry dependencies of @cloudflare/mcp-server-cloudflare@0.2.0: chalk ^5.3.0 (source: https://registry.npmjs.org/%40cloudflare%2Fmcp-server-cloudflare).'
    source_url: https://registry.npmjs.org/%40cloudflare%2Fmcp-server-cloudflare
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:dotenv for mcp:cloudflare: npm registry dependencies of @cloudflare/mcp-server-cloudflare@0.2.0: dotenv ^16.4.5 (source: https://registry.npmjs.org/%40cloudflare%2Fmcp-server-cloudflare).'
    source_url: https://registry.npmjs.org/%40cloudflare%2Fmcp-server-cloudflare
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:undici for mcp:cloudflare: npm registry dependencies of @cloudflare/mcp-server-cloudflare@0.2.0: undici ^5.28.4 (source: https://registry.npmjs.org/%40cloudflare%2Fmcp-server-cloudflare).'
    source_url: https://registry.npmjs.org/%40cloudflare%2Fmcp-server-cloudflare
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:which for mcp:cloudflare: npm registry dependencies of @cloudflare/mcp-server-cloudflare@0.2.0: which ^5.0.0 (source: https://registry.npmjs.org/%40cloudflare%2Fmcp-server-cloudflare).'
    source_url: https://registry.npmjs.org/%40cloudflare%2Fmcp-server-cloudflare
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:zod for mcp:cloudflare: npm registry dependencies of @cloudflare/mcp-server-cloudflare@0.2.0: zod ^3.23.8 (source: https://registry.npmjs.org/%40cloudflare%2Fmcp-server-cloudflare).'
    source_url: https://registry.npmjs.org/%40cloudflare%2Fmcp-server-cloudflare
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: context draft applied to mcp:cloudflare: pricing.tiers (source: https://www.cloudflare.com/plans/).'
    source_url: https://www.cloudflare.com/plans/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "The recommended Cloudflare API MCP server is maintained in the separate cloudflare/mcp repository; track both for changes."
spec:
  transports:
    - "streamable_http"
  read_only: false
  auth_methods:
    - "oauth2"
  capabilities:
    - "tools"
  blast_radius:
    filesystem: "none"
    network: "allowlisted_api"
    external_mutations: true
  install_command: "npx -y @cloudflare/mcp-server-cloudflare@0.2.0"
  remote_url: "https://mcp.cloudflare.com/mcp"
  env_vars: []
---

# Cloudflare MCP Servers

## Overview
Cloudflare MCP Servers are Cloudflare's managed remote MCP catalog: the Cloudflare API MCP server (recommended, broad API access at `https://mcp.cloudflare.com/mcp`, maintained in the separate `cloudflare/mcp` repo), a documentation server, Browser Run, containers/sandbox, DEX, and domain servers (Workers Bindings, observability) developed in `cloudflare/mcp-server-cloudflare`. Every server exposes a stateless streamable-HTTP handler at `/mcp` supporting MCP 2026-07-28 clients and stateless 2025 clients; the retired `/sse` URL returns 410 Gone.

## When to use
- Letting an agent read and apply changes across Cloudflare DNS, Workers, R2, and Zero Trust via OAuth-scoped access.
- Retrieving current Cloudflare reference documentation or fetching pages through Browser Run as MCP tools.

## When to avoid
- Unscoped write access: the API server reaches 2,500+ endpoints, so grant least-privilege OAuth.
- Clients limited to legacy SSE transport.

## Installation and setup
Remote (recommended) — add the server URL in your MCP client and complete OAuth:

```json
{
  "mcpServers": {
    "cloudflare": {
      "url": "https://mcp.cloudflare.com/mcp"
    }
  }
}
```

Local development servers from npm (pinned):

```bash
npx -y @cloudflare/mcp-server-cloudflare@0.2.0
```

## Configuration and usage
Connect any streamable-HTTP MCP client to the `/mcp` URL of the specific server (API, docs at `https://docs.mcp.cloudflare.com/mcp`, Browser Run, containers). OAuth, account selection, and credentials remain application state on the server side.

## Limitations and trade-offs
- Broad API surface means blast radius is account-wide unless OAuth scopes are narrowed.
- The recommended API server lives in a different repository (`cloudflare/mcp`) than the domain servers in this repo.

## Security and trust
- Use OAuth with per-account, per-product scopes; review suggested changes before applying.
- Treat returned account data as sensitive; avoid sending secrets through prompts.

## Version notes
- Local npm package `0.2.0` verified 2026-12-11; remote servers are continuously deployed by Cloudflare.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Apache-2.0 license | GitHub repository | 2026-12-11 |
| `ev-002` | Managed servers catalog, OAuth, /mcp endpoints | Cloudflare docs | 2026-12-11 |
| `ev-003` | Stateless streamable HTTP, /sse retired 410 | GitHub README | 2026-12-11 |
| `ev-004` | npm 0.2.0 Apache-2.0 | npm registry | 2026-12-11 |

**Unknowns:** The recommended Cloudflare API MCP server is maintained in the separate cloudflare/mcp repository; track both for changes.
