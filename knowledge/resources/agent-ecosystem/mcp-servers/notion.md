---
schema_version: "2.0.0"
id: "mcp:notion"
record_revision: 1
kind: "mcp_server"
name: "Notion MCP Server"
aliases:
  - "Remote Notion MCP"
  - "@notionhq/notion-mcp-server"
summary: "Official Notion MCP: hosted remote server (OAuth, semantic search, Markdown pages) plus the self-hosted local server at npm 2.6.2."
primary_category: "agent-ecosystem"
subcategory: "mcp-servers"
tags:
  - "mcp"
  - "managed-saas"
  - "api-first"
  - "documentation"
maintainer:
  name: "Notion"
  type: "company"
  url: "https://www.notion.com"
external_ids:
  github_repo: "makenotion/notion-mcp-server"
  npm_package: "@notionhq/notion-mcp-server"
  purl: "pkg:npm/%40notionhq/notion-mcp-server"
links:
  official_site: "https://developers.notion.com/guides/mcp/overview"
  documentation: "https://developers.notion.com/guides/mcp/get-started-with-mcp"
  repository: "https://github.com/makenotion/notion-mcp-server"
  changelog: "https://github.com/makenotion/notion-mcp-server/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids:
    - "ev-001"
pricing:
  model: "freemium"
  summary: "MIT-licensed local server; hosted Remote Notion MCP is included with Notion plans subject to workspace limits in Notion terms."
  status: "verified"
  evidence_ids:
    - "ev-001"
    - "ev-002"
  tiers:
    - name: Free
      price_usd_month: 0
      summary: $0 per seat/month; for individuals to organize personal projects and life; limited storage, with files up to 5 MB each.
    - name: Plus
      price_usd_month: 10
      summary: $10 per seat/month; for small teams and professionals to work together; 256 GB file storage, files up to 5 GB each, 30-day page history, and 10 external guests.
    - name: Business
      price_usd_month: 20
      summary: $20 per seat/month; for growing businesses to streamline teamwork; 512 GB file storage plus 5 GB per added seat, files up to 5 GB each, 90-day page history, 1,500 Standard credits and 500 Select credits per seat/month.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing; for organizations to operate with scalability, control, and security; custom file storage, page history, and AI credit amounts.
platforms:
  - "cloud"
  - "linux"
  - "macos"
  - "windows"
languages:
  - "TypeScript"
software_status:
  state: "maintenance"
  replaced_by: null
  note: "Local repo is no longer actively maintained per its README; Notion directs users to the hosted Remote Notion MCP."
verification:
  status: "verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "2.6.2"
  recommended_version: "2.6.2"
  lts: null
  tracked_majors:
    - major: "2"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: "https://github.com/makenotion/notion-mcp-server/blob/main/README.md"
fit:
  use_when:
    - statement: "An agent must search Notion workspace content semantically and read or edit pages as Markdown."
      evidence_ids:
        - "ev-002"
    - statement: "You need the self-hosted local server with an internal-integration token (NOTION_TOKEN) in stdio mode."
      evidence_ids:
        - "ev-003"
  avoid_when:
    - statement: "You expect active maintenance of the local repository; Notion directs users to Remote Notion MCP instead."
      evidence_ids:
        - "ev-003"
    - statement: "Pages are not shared with your Notion integration, so tools cannot see them."
      evidence_ids:
        - "ev-003"
  tradeoffs:
    - statement: "Remote MCP is token-efficient and permission-aware but vendor-hosted; local stdio is self-run but basic and unmaintained."
      evidence_ids:
        - "ev-003"
relationships:
  - target_id: "resource:mcp-specification"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Both hosted and local servers expose Notion tools over MCP transports."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "mcp:linear-mcp"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are official OAuth SaaS workspace MCP servers; Notion covers docs/wikis, Linear covers issues."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "mcp:github-mcp-server"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Both are official SaaS MCP servers (Notion docs, GitHub repos) commonly composed behind one agent client."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: tech:modelcontextprotocol-sdk
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:axios
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:express
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:node-fetch
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:which
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:yargs
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:zod
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
security:
  execution_model: "remote_api"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required:
    - "notion_oauth_or_token"
    - "outbound_https"
  trust_notes: "Prefer Remote MCP OAuth so per-user Notion permissions apply; for local tokens use least-privilege read-only integrations."
evidence:
  - id: "ev-001"
    claim: "npm package @notionhq/notion-mcp-server latest 2.6.2 is MIT licensed."
    source_url: "https://www.npmjs.com/package/@notionhq/notion-mcp-server"
    source_tier: "tier1_official_primary"
    version_scope: "2.6.2"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Notion docs give remote server URL https://mcp.notion.com/mcp with OAuth over streamable HTTP."
    source_url: "https://developers.notion.com/guides/mcp/get-started-with-mcp"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Repo README says local server is no longer actively maintained, recommends Remote Notion MCP, and documents NOTION_TOKEN stdio setup."
    source_url: "https://github.com/makenotion/notion-mcp-server/blob/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: "2.6.2"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "README documents v2 breaking changes: 22 tools, data-source tools replacing database tools, Markdown page tools."
    source_url: "https://github.com/makenotion/notion-mcp-server/blob/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-11"
  - id: ev-005
    claim: "Version and install guidance confirmed from official registry/repository source (accessed 2026-12-12)."
    source_url: https://www.npmjs.com/package/@notionhq/notion-mcp-server
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:modelcontextprotocol-sdk for mcp:notion: npm registry dependencies of @notionhq/notion-mcp-server@2.6.2: @modelcontextprotocol/sdk ^1.32.2 (source: https://registry.npmjs.org/%40notionhq%2Fnotion-mcp-server).'
    source_url: https://registry.npmjs.org/%40notionhq%2Fnotion-mcp-server
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:axios for mcp:notion: npm registry dependencies of @notionhq/notion-mcp-server@2.6.2: axios ^1.21.0 (source: https://registry.npmjs.org/%40notionhq%2Fnotion-mcp-server).'
    source_url: https://registry.npmjs.org/%40notionhq%2Fnotion-mcp-server
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:express for mcp:notion: npm registry dependencies of @notionhq/notion-mcp-server@2.6.2: express ^4.22.3 (source: https://registry.npmjs.org/%40notionhq%2Fnotion-mcp-server).'
    source_url: https://registry.npmjs.org/%40notionhq%2Fnotion-mcp-server
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:node-fetch for mcp:notion: npm registry dependencies of @notionhq/notion-mcp-server@2.6.2: node-fetch ^3.3.2 (source: https://registry.npmjs.org/%40notionhq%2Fnotion-mcp-server).'
    source_url: https://registry.npmjs.org/%40notionhq%2Fnotion-mcp-server
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:which for mcp:notion: npm registry dependencies of @notionhq/notion-mcp-server@2.6.2: which ^5.0.0 (source: https://registry.npmjs.org/%40notionhq%2Fnotion-mcp-server).'
    source_url: https://registry.npmjs.org/%40notionhq%2Fnotion-mcp-server
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:yargs for mcp:notion: npm registry dependencies of @notionhq/notion-mcp-server@2.6.2: yargs ^17.7.3 (source: https://registry.npmjs.org/%40notionhq%2Fnotion-mcp-server).'
    source_url: https://registry.npmjs.org/%40notionhq%2Fnotion-mcp-server
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:zod for mcp:notion: npm registry dependencies of @notionhq/notion-mcp-server@2.6.2: zod ^4.6.7 (source: https://registry.npmjs.org/%40notionhq%2Fnotion-mcp-server).'
    source_url: https://registry.npmjs.org/%40notionhq%2Fnotion-mcp-server
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: context draft applied to mcp:notion: pricing.tiers (source: https://www.notion.com/pricing).'
    source_url: https://www.notion.com/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Local repository may be sunset by Notion; pin 2.6.2 if you depend on self-hosted stdio mode."
spec:
  transports:
    - "stdio"
    - "streamable_http"
  read_only: false
  auth_methods:
    - "oauth2"
    - "bearer_token"
  capabilities:
    - "tools"
  blast_radius:
    filesystem: "none"
    network: "allowlisted_api"
    external_mutations: true
  install_command: "npx -y @notionhq/notion-mcp-server@2.6.2"
  remote_url: "https://mcp.notion.com/mcp"
  env_vars:
    - name: "NOTION_TOKEN"
      required: false
      secret: true
      purpose: "Internal integration token for local stdio mode; not needed for hosted OAuth remote mode."
---

# Notion MCP Server

## Overview
Notion MCP is Notion's official Model Context Protocol integration, in two forms. Remote Notion MCP (hosted at `https://mcp.notion.com/mcp`) uses OAuth, respects each user's Notion permissions, searches semantically, and reads/edits pages as Markdown with far fewer tokens. The self-hosted local server (`@notionhq/notion-mcp-server`, 22 tools in v2 including data-source query/create/update and Markdown page tools) runs over stdio/HTTP with a `NOTION_TOKEN`, but its README states it is no longer actively maintained and may be sunset.

## When to use
- Agents that must find answers in a Notion workspace and create or edit pages/databases.
- Self-hosted stdio deployments pinned to 2.6.2 where hosted OAuth is not an option.

## When to avoid
- New deployments that can use Remote Notion MCP: prefer OAuth + semantic search.
- Workspaces where target pages are not shared with the integration (local mode).

## Installation and setup
Remote (recommended):

```json
{
  "mcpServers": {
    "notion": {
      "url": "https://mcp.notion.com/mcp"
    }
  }
}
```

Local stdio (pinned):

```bash
NOTION_TOKEN=ntn_replace_with_your_token npx -y @notionhq/notion-mcp-server@2.6.2 --transport stdio
```

## Configuration and usage
For local mode, create an internal integration, grant only needed capabilities (a read-only integration token exists), and share target pages/databases with the integration via Access settings. Remote mode needs no token or JSON secret: connect the client and complete OAuth.

## Limitations and trade-offs
- Local server is unmaintained and may be sunset; pin 2.6.2 and plan migration to remote.
- v2 renamed database tools to data-source tools (`database_id` becomes `data_source_id`); update hardcoded tool names.
- Local keyword search is weaker than remote semantic search across connected apps.

## Security and trust
- Prefer OAuth remote mode so workspace permissions apply per user.
- For local tokens, use least-privilege capabilities and never commit `NOTION_TOKEN`.

## Version notes
- Local package `2.6.2` verified 2026-12-11 via npm; hosted Remote Notion MCP is continuously deployed.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm 2.6.2, MIT | npm registry | 2026-12-11 |
| `ev-002` | Remote URL, OAuth, streamable HTTP | Notion developer docs | 2026-12-11 |
| `ev-003` | Local repo unmaintained; NOTION_TOKEN setup | GitHub README | 2026-12-11 |
| `ev-004` | v2 tools and breaking renames | GitHub README | 2026-12-11 |

**Unknowns:** Local repository may be sunset by Notion; pin 2.6.2 if you depend on self-hosted stdio mode.
