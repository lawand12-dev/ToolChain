---
schema_version: 2.0.0
id: mcp:sentry-mcp
record_revision: 3
kind: mcp_server
name: Sentry MCP Server
aliases:
  - sentry-mcp
  - '@sentry/mcp-server'
  - mcp.sentry.dev
summary: Official Sentry MCP server giving agents OAuth-authenticated access to issues, errors, traces, and Seer root-cause analysis, hosted remotely or self-hosted over stdio.
primary_category: agent-ecosystem
subcategory: mcp-servers
tags:
  - mcp
  - observability
  - error-tracking
  - typescript
maintainer:
  name: Sentry (Functional Software, Inc.)
  type: company
  url: https://sentry.io
external_ids:
  github_repo: getsentry/sentry-mcp
  npm_package: '@sentry/mcp-server'
  purl: pkg:npm/%40sentry%2Fmcp-server
  context7_id: /getsentry/sentry-mcp
links:
  official_site: https://mcp.sentry.dev
  documentation: https://cli.sentry.dev/commands/mcp/
  repository: https://github.com/getsentry/sentry-mcp
  changelog: https://github.com/getsentry/sentry-mcp/releases
  security_advisories: https://github.com/getsentry/sentry-mcp/security/advisories
license:
  spdx: FSL-1.1-ALv2
  status: verified
  evidence_ids:
    - ev-001
pricing:
  model: freemium
  summary: Source available under FSL-1.1-ALv2 and hosted remote is free to connect; a Sentry account/project (paid plans scale with events) is required.
  status: verified
  evidence_ids:
    - ev-001
    - ev-002
    - ev-005
  tiers:
    - name: Developer
      price_usd_month: 0
      summary: Free for solo devs with one user, error monitoring and CLI and MCP access.
    - name: Team
      price_usd_month: 29
      summary: $29/mo with unlimited users and 20 custom dashboards.
    - name: Business
      price_usd_month: 89
      summary: $89/mo with 90-day insights lookback and unlimited custom dashboards.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing for organizations with advanced needs.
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
  note: 'Official Sentry server: hosted remote at mcp.sentry.dev/mcp (OAuth) plus stdio mode via the Sentry CLI for self-hosted Sentry.'
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 4.8.0
  recommended_version: 4.8.0
  lts: null
  tracked_majors:
    - major: '4'
      status: current
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: A coding agent must search Sentry issues/stack traces or get Seer root-cause analysis while fixing a production error.
      evidence_ids:
        - ev-002
    - statement: You want the hosted OAuth remote (`mcp.sentry.dev/mcp`) with no local server process to maintain.
      evidence_ids:
        - ev-002
        - ev-003
  avoid_when:
    - statement: You only need local log/trace inspection with no Sentry project connected.
      evidence_ids:
        - ev-002
    - statement: Your Sentry instance forbids third-party OAuth apps or agents must never see issue contents.
      evidence_ids:
        - ev-003
  tradeoffs:
    - statement: Remote-first design removes setup friction, but the monorepo publishes several version streams (cli, wizard, spotlight), so pin the MCP package version.
      evidence_ids:
        - ev-001
        - ev-004
relationships:
  - target_id: tech:sentry
    relation: integrates_with
    source_version_range: null
    target_version_range: null
    conditions: Tools query Sentry issues, events, and traces through the authenticated Sentry API surface.
    status: verified
    evidence_ids:
      - ev-002
  - target_id: resource:mcp-specification
    relation: requires
    source_version_range: null
    target_version_range: null
    conditions: Implements MCP over Streamable HTTP (remote) and stdio (self-hosted).
    status: verified
    evidence_ids:
      - ev-003
  - target_id: tech:nodejs
    relation: requires
    source_version_range: null
    target_version_range: null
    conditions: Stdio/self-hosted mode runs as a Node.js/TypeScript service (Node >=22.15 per package engines).
    status: verified
    evidence_ids:
      - ev-003
security:
  execution_model: mixed
  osv_ecosystem: npm
  openssf_scorecard: null
  permissions_required:
    - outbound_https_sentry_api
    - sentry_oauth_token
  trust_notes: Authenticate remote via OAuth; error payloads are untrusted input against prompt injection. Scope tokens to the project being debugged.
evidence:
  - id: ev-001
    claim: Repository LICENSE.md is Functional Source License 1.1 (FSL-1.1-ALv2); npm @sentry/mcp-server latest 4.8.0 declares that license.
    source_url: https://github.com/getsentry/sentry-mcp/blob/main/LICENSE.md
    source_tier: tier1_official_primary
    version_scope: 4.8.0
    observed_at: '2026-12-11'
  - id: ev-002
    claim: Official Sentry MCP homepage describes the hosted remote MCP service at mcp.sentry.dev for issue search and analysis.
    source_url: https://mcp.sentry.dev
    source_tier: tier1_official_primary
    version_scope: remote
    observed_at: '2026-12-11'
  - id: ev-003
    claim: 'Official README documents stdio vs remote modes: Sentry CLI `sentry mcp` stdio transport and remote https://mcp.sentry.dev/mcp with OAuth.'
    source_url: https://github.com/getsentry/sentry-mcp/blob/main/README.md
    source_tier: tier1_official_primary
    version_scope: 4.x
    observed_at: '2026-12-11'
  - id: ev-004
    claim: GitHub releases include cli@4.8.0 (2026-12-10) among multiple package streams; npm latest dist-tag for @sentry/mcp-server is 4.8.0.
    source_url: https://github.com/getsentry/sentry-mcp/releases
    source_tier: tier1_official_primary
    version_scope: 4.8.0
    observed_at: '2026-12-11'
  - id: ev-005
    claim: Official Sentry pricing page lists Developer free, Team $29/mo, Business $89/mo, and Enterprise custom pricing, with usage beyond included volume billed per unit.
    source_url: https://sentry.io/pricing/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-11'
  - id: ev-006
    claim: Version and install guidance confirmed from official registry/repository source (accessed 2026-12-12).
    source_url: https://www.npmjs.com/package/@sentry/mcp-server
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
unknowns:
  - The monorepo version streams (cli@, wizard@, spotlight@) advance independently; the hosted remote version is not separately published.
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
  install_command: null
  remote_url: https://mcp.sentry.dev/mcp
  env_vars:
    - name: SENTRY_ACCESS_TOKEN
      required: false
      secret: true
      purpose: Access token for local stdio/self-hosted mode; remote mode uses OAuth interactively.
---

# Sentry MCP Server

## Overview
Sentry MCP Server (`getsentry/sentry-mcp`, source-available under FSL-1.1-ALv2) connects coding agents to Sentry. The recommended path is the hosted remote at `https://mcp.sentry.dev/mcp` over Streamable HTTP with OAuth 2.x sign-in, exposing issue search, stack traces, and Seer root-cause analysis. A stdio mode through the Sentry CLI (`sentry mcp`) supports self-hosted Sentry installs.

## When to use
- Debugging production errors from inside a coding agent with real issue/stack-trace context.
- Triaging Sentry issues (search, summarise, assign) without leaving the editor/agent session.

## When to avoid
- Projects that forbid OAuth-connected third-party agents or expose sensitive issue payloads.
- Offline log analysis with no Sentry project.

## Installation and setup
```json
{
  "mcpServers": {
    "sentry": {
      "url": "https://mcp.sentry.dev/mcp"
    }
  }
}
```

## Configuration and usage
Add the remote URL to your MCP client and complete the Sentry OAuth flow. For self-hosted Sentry, run the stdio transport via the Sentry CLI after `sentry auth login --url <your-instance>`, or supply `SENTRY_ACCESS_TOKEN` via secret storage.

## Limitations and trade-offs
- Monorepo packages version independently (`cli@`, `wizard@`, `spotlight@`); the hosted remote is not separately versioned for end users.
- FSL licensing converts to Apache-2.0 per the licence terms; check terms before redistribution.

## Security and trust
- Error messages and stack payloads are untrusted input; never auto-apply agent fixes without review.
- Scope OAuth/token access to the single project under investigation where possible.

## Version notes
Latest verified MCP package stable is `4.8.0` (npm `@sentry/mcp-server` latest; GitHub release `cli@4.8.0`, 2026-12-10). The remote service itself carries no separate user-facing version.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | FSL-1.1-ALv2 licence and npm 4.8.0 | getsentry/sentry-mcp LICENSE.md | 2026-12-11 |
| `ev-002` | Hosted remote service at mcp.sentry.dev | mcp.sentry.dev | 2026-12-11 |
| `ev-003` | Stdio vs remote operation, Sentry CLI | GitHub README | 2026-12-11 |
| `ev-004` | Release streams incl. cli@4.8.0 | GitHub releases | 2026-12-11 |
| `ev-005` | Sentry Developer, Team, Business and Enterprise plan prices | Sentry pricing | 2026-12-11 |

**Unknowns:** Hosted remote version not separately published; monorepo streams independent.
