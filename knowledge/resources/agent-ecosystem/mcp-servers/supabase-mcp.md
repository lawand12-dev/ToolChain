---
schema_version: 2.0.0
id: mcp:supabase-mcp
record_revision: 2
kind: mcp_server
name: Supabase MCP Server
aliases:
- supabase-mcp
- '@supabase/mcp-server-supabase'
summary: Official Supabase MCP server connecting agents to Supabase projects for SQL queries, schema and migration inspection, docs lookup, and project management tools.
primary_category: agent-ecosystem
subcategory: mcp-servers
tags:
- mcp
- postgresql
- sql
- open-source
- typescript
maintainer:
  name: Supabase
  type: company
  url: https://supabase.com
external_ids:
  github_repo: supabase/mcp
  npm_package: '@supabase/mcp-server-supabase'
  purl: pkg:npm/%40supabase/mcp-server-supabase
  context7_id: /supabase/mcp
links:
  official_site: https://supabase.com/mcp
  documentation: https://supabase.com/docs/guides/ai-tools/mcp
  repository: https://github.com/supabase/mcp
  changelog: https://github.com/supabase/mcp/releases
  security_advisories: https://github.com/supabase/mcp/security/advisories
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: freemium
  summary: Apache-2.0 open-source server; requires a Supabase project, with free-tier projects available and paid plans scaled by usage.
  status: verified
  evidence_ids:
  - ev-001
  - ev-002
  - ev-005
  tiers:
    - name: Free
      price_usd_month: 0
      summary: $0/month for passion projects; free projects pause after 1 week of inactivity.
    - name: Pro
      price_usd_month: 25
      summary: From $25/month with 100,000 monthly active users included.
    - name: Team
      price_usd_month: 599
      summary: From $599/month with SOC2, ISO 27001 and project-scoped access.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing for large-scale applications; contact sales.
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
  note: Official hosted remote at mcp.supabase.com/mcp plus local stdio package and local-dev CLI endpoint.
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 0.21.0
  lts: null
  tracked_majors:
  - major: '0'
    status: current
    released_at: null
    eol_at: null
    snapshot_path: null
    migration_url: null
fit:
  use_when:
  - statement: An agent must inspect a Supabase project's tables, run queries, check logs/advisors, or apply migrations through MCP tools.
    evidence_ids:
    - ev-002
  - statement: You want the hosted remote server with OAuth instead of distributing personal access tokens locally.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You need a purely local, offline database inspector with no Supabase cloud connection.
    evidence_ids:
    - ev-002
  - statement: Production writes cannot be reviewed — SQL-executing MCP tools need project scoping and read-only mode first.
    evidence_ids:
    - ev-003
  tradeoffs:
  - statement: Rich project tooling saves API glue code, but the server can execute SQL and mutate projects, so blast radius must be scoped per project.
    evidence_ids:
    - ev-002
    - ev-003
relationships:
- target_id: tech:supabase
  relation: integrates_with
  source_version_range: null
  target_version_range: null
  conditions: Server manages and queries Supabase projects (Postgres, API, auth, storage tooling).
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:postgresql
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: Database tools execute SQL against the project's PostgreSQL database.
  status: verified
  evidence_ids:
  - ev-002
- target_id: resource:mcp-specification
  relation: requires
  source_version_range: null
  target_version_range: null
  conditions: Implements MCP over Streamable HTTP (remote) and stdio (local package).
  status: verified
  evidence_ids:
  - ev-002
security:
  execution_model: mixed
  osv_ecosystem: npm
  openssf_scorecard: null
  permissions_required:
  - supabase_project_access
  - outbound_https_supabase_api
  trust_notes: Scope connections with ?project_ref= and prefer ?read_only=true for agents; never grant production write SQL without human review.
evidence:
- id: ev-001
  claim: GitHub repository supabase/mcp is Apache-2.0; release mcp-server-supabase-v0.21.0 published 2026-11-26.
  source_url: https://github.com/supabase/mcp/releases
  source_tier: tier1_official_primary
  version_scope: 0.21.0
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Supabase MCP docs describe hosted remote server at mcp.supabase.com/mcp, OAuth setup, and project_ref/read_only/features scoping.
  source_url: https://supabase.com/docs/guides/ai-tools/mcp
  source_tier: tier1_official_primary
  version_scope: 0.x
  observed_at: '2026-12-11'
- id: ev-003
  claim: Official README documents remote URL configuration, readOnly client option, and local Supabase CLI MCP endpoint.
  source_url: https://github.com/supabase/mcp/blob/main/README.md
  source_tier: tier1_official_primary
  version_scope: 0.x
  observed_at: '2026-12-11'
- id: "ev-004"
  claim: "Official supabase/mcp GitHub release mcp-server-supabase-v0.21.0 confirms version 0.21.0 (accessed 2026-12-15)."
  source_url: "https://github.com/supabase/mcp/releases/tag/mcp-server-supabase-v0.21.0"
  source_tier: "tier1_official_primary"
  version_scope: "0.21.0"
  observed_at: "2026-12-15"
- id: ev-005
  claim: Official Supabase pricing page lists Free at $0/month, Pro from $25/month, Team from $599/month, and Enterprise custom pricing.
  source_url: https://supabase.com/pricing
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
unknowns:
- 'Pre-1.0 versioning: tool names and feature groups may change between 0.x releases; pin the package version.'
spec:
  transports:
  - streamable_http
  - stdio
  read_only: false
  auth_methods:
  - oauth2
  - bearer_token
  - env_credentials
  capabilities:
  - tools
  blast_radius:
    filesystem: none
    network: allowlisted_api
    external_mutations: true
  install_command: npx -y @supabase/mcp-server-supabase@0.21.0
  remote_url: https://mcp.supabase.com/mcp
  env_vars:
  - name: SUPABASE_ACCESS_TOKEN
    required: false
    secret: true
    purpose: Personal access token for the local stdio package; remote mode uses OAuth instead.
---

# Supabase MCP Server

## Overview
Supabase MCP Server is Supabase's official Model Context Protocol server (repository `supabase/mcp`). Agents can inspect schemas, run SQL, read logs and advisors, look up docs, and manage project resources. It runs hosted at `mcp.supabase.com/mcp` over Streamable HTTP with OAuth, locally via the `@supabase/mcp-server-supabase` npm package over stdio, or against a local Supabase CLI instance.

## When to use
- Letting a coding agent inspect your project's schema, tables, and advisors while it writes data-layer code.
- Applying or reviewing migrations and Edge Function projects through MCP tools.

## When to avoid
- Fully offline database work with no Supabase connection.
- Unreviewed production writes: start with `read_only=true` and a single `project_ref`.

## Installation and setup
```json
{
  "mcpServers": {
    "supabase": {
      "type": "http",
      "url": "https://mcp.supabase.com/mcp?project_ref=YOUR_REF&read_only=true"
    }
  }
}
```

## Configuration and usage
Scope every connection with `project_ref`, enable `read_only=true` unless mutations are explicitly approved, and optionally limit feature groups with `features=database,docs`. Local alternative: `npx -y @supabase/mcp-server-supabase@0.21.0` with `SUPABASE_ACCESS_TOKEN` in secret storage.

## Limitations and trade-offs
- Pre-1.0 tool surface evolves quickly between 0.x releases.
- SQL execution tools are powerful: a mis-scoped token can reach production data.

## Security and trust
- Prefer OAuth remote connections over long-lived personal tokens.
- Review every mutating SQL/migration call; treat database content returned to agents as untrusted.

## Version notes
Latest verified stable is `0.21.0` (GitHub release `mcp-server-supabase-v0.21.0`, 2026-11-26; npm latest agrees, Apache-2.0). The commonly cited `supabase-community/supabase-mcp-server` repo does not exist; the official repo is `supabase/mcp`.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Apache-2.0 and release 0.21.0 | supabase/mcp releases | 2026-12-11 |
| `ev-002` | Hosted remote, OAuth, scoping parameters | supabase.com/docs/guides/ai-tools/mcp | 2026-12-11 |
| `ev-003` | Remote URL, readOnly option, local CLI endpoint | GitHub README | 2026-12-11 |
| `ev-004` | npm latest 0.21.0 | npm registry | 2026-12-11 |
| `ev-005` | Supabase Free, Pro, Team and Enterprise plan prices | Supabase pricing | 2026-12-11 |

**Unknowns:** Pre-1.0 breaking changes possible; pin versions.
