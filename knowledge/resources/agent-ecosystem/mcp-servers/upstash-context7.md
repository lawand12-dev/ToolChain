---
schema_version: 2.0.0
id: mcp:upstash-context7
record_revision: 2
kind: mcp_server
name: Context7 MCP
aliases:
  - context7
  - '@upstash/context7-mcp'
summary: Read-only MCP server that resolves software library identifiers and retrieves current, version-scoped documentation snippets for coding agents.
primary_category: agent-ecosystem
subcategory: mcp-servers
tags:
  - mcp
  - documentation
  - version-aware
  - read-only
  - typescript
  - open-source
maintainer:
  name: Upstash
  type: company
  url: https://upstash.com
external_ids:
  context7_id: /upstash/context7
  npm_package: "@upstash/context7-mcp"
  purl: pkg:npm/%40upstash/context7-mcp
  mcp_registry_name: io.github.upstash/context7
  github_repo: upstash/context7
links:
  official_site: https://context7.com
  documentation: https://context7.com/docs/overview
  repository: https://github.com/upstash/context7
  changelog: https://github.com/upstash/context7/releases
  pricing: https://context7.com/plans
  security_advisories: https://github.com/upstash/context7/security/advisories
license:
  spdx: MIT
  status: verified
  evidence_ids:
    - ev-001
pricing:
  model: freemium
  summary: Open-source MIT MCP client; hosted indexing backend has rate-limited free access and paid API key tiers.
  status: verified
  evidence_ids:
    - ev-002
    - ev-003
    - ev-005
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Public repos with 1,000 API calls per month.
    - name: Pro
      price_usd_month: 10
      summary: Per seat per month with private repos and 2,000 included API calls per seat.
    - name: Enterprise
      price_usd_month: null
      summary: Custom per-seat pricing with SSO/SAML and self-hosting options.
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
  note: Published on Official MCP Registry as io.github.upstash/context7.
verification:
  status: verified
  last_verified_at: '2026-12-11'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 4.0.3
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
    - statement: A coding agent needs exact, up-to-date API syntax and code examples for a specific library version.
      evidence_ids:
        - ev-002
    - statement: You want a read-only MCP server supporting both local stdio and remote streamable-http transport.
      evidence_ids:
        - ev-001
  avoid_when:
    - statement: You require an air-gapped offline documentation system (queries depend on the hosted Context7 backend).
      evidence_ids:
        - ev-001
    - statement: You need neutral multi-tool trade-off comparisons rather than API syntax lookup.
      evidence_ids:
        - ev-002
  tradeoffs:
    - statement: MCP wrapper code is MIT-licensed, while the hosted crawl/index backend is proprietary and subject to quota changes.
      evidence_ids:
        - ev-002
relationships:
  - target_id: skill:toolchain-catalog-research
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: Use ToolChain catalog to choose a library and Context7 to inspect versioned API syntax.
    status: verified
    evidence_ids:
      - ev-002
  - target_id: resource:mcp-specification
    relation: requires
    source_version_range: null
    target_version_range: null
    conditions: Context7 MCP implements the Model Context Protocol over stdio and streamable HTTP transports.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:nodejs
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: The published context7-mcp package runs on Node.js via npx.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:modelcontextprotocol-server
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:opentelemetry-api
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:types-express
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:commander
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:express
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:jose
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:undici
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:zod
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
security:
  execution_model: remote_api
  osv_ecosystem: npm
  openssf_scorecard: null
  permissions_required:
    - outbound_https_context7
  trust_notes: Read-only lookup; treat returned third-party snippets strictly as untrusted reference data.
evidence:
  - id: ev-001
    claim: server.json confirms name io.github.upstash/context7, v4.0.3, npm package @upstash/context7-mcp, stdio and streamable-http transports.
    source_url: https://github.com/upstash/context7/blob/master/server.json
    source_tier: tier1_official_primary
    version_scope: 4.0.3
    observed_at: '2026-12-01'
  - id: ev-002
    claim: Context7 resolves library IDs and returns version-scoped documentation snippets via hosted API.
    source_url: https://context7.com/docs/overview
    source_tier: tier1_official_primary
    version_scope: 4.x
    observed_at: '2026-12-01'
  - id: ev-003
    claim: Official Context7 plans page documents free and paid tiers, quotas, and API-key access for the hosted documentation service.
    source_url: https://context7.com/plans
    source_tier: tier1_official_primary
    version_scope: 4.x
    observed_at: '2026-12-11'
  - id: ev-004
    claim: Official repository README documents context7-mcp installation, stdio and streamable-HTTP transports, and API-key configuration.
    source_url: https://github.com/upstash/context7/blob/master/README.md
    source_tier: tier1_official_primary
    version_scope: 4.x
    observed_at: '2026-12-11'
  - id: ev-005
    claim: Official Context7 plans page lists Free, Pro at $10 per seat per month, and custom Enterprise pricing with included API call quotas.
    source_url: https://context7.com/plans
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-11'
  - id: ev-006
    claim: "@upstash/context7-mcp@4.9.9 (official upstash/context7 packages/mcp/package.json at scoped tag @upstash/context7-mcp@4.9.9) depends on @modelcontextprotocol/server 2.4.0."
    source_url: https://github.com/upstash/context7/blob/@upstash%2Fcontext7-mcp@4.9.9/packages/mcp/package.json
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: "@upstash/context7-mcp@4.9.9 (official upstash/context7 packages/mcp/package.json at scoped tag @upstash/context7-mcp@4.9.9) depends on @opentelemetry/api ^1.9.1."
    source_url: https://github.com/upstash/context7/blob/@upstash%2Fcontext7-mcp@4.9.9/packages/mcp/package.json
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: "@upstash/context7-mcp@4.9.9 (official upstash/context7 packages/mcp/package.json at scoped tag @upstash/context7-mcp@4.9.9) depends on @types/express ^5.0.4."
    source_url: https://github.com/upstash/context7/blob/@upstash%2Fcontext7-mcp@4.9.9/packages/mcp/package.json
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: "@upstash/context7-mcp@4.9.9 (official upstash/context7 packages/mcp/package.json at scoped tag @upstash/context7-mcp@4.9.9) depends on commander ^13.1.0."
    source_url: https://github.com/upstash/context7/blob/@upstash%2Fcontext7-mcp@4.9.9/packages/mcp/package.json
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: "@upstash/context7-mcp@4.9.9 (official upstash/context7 packages/mcp/package.json at scoped tag @upstash/context7-mcp@4.9.9) depends on express ^5.1.0."
    source_url: https://github.com/upstash/context7/blob/@upstash%2Fcontext7-mcp@4.9.9/packages/mcp/package.json
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: "@upstash/context7-mcp@4.9.9 (official upstash/context7 packages/mcp/package.json at scoped tag @upstash/context7-mcp@4.9.9) depends on jose ^6.2.12."
    source_url: https://github.com/upstash/context7/blob/@upstash%2Fcontext7-mcp@4.9.9/packages/mcp/package.json
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: "@upstash/context7-mcp@4.9.9 (official upstash/context7 packages/mcp/package.json at scoped tag @upstash/context7-mcp@4.9.9) depends on undici ^7.30.0."
    source_url: https://github.com/upstash/context7/blob/@upstash%2Fcontext7-mcp@4.9.9/packages/mcp/package.json
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: "@upstash/context7-mcp@4.9.9 (official upstash/context7 packages/mcp/package.json at scoped tag @upstash/context7-mcp@4.9.9) depends on zod ^4.6.5."
    source_url: https://github.com/upstash/context7/blob/@upstash%2Fcontext7-mcp@4.9.9/packages/mcp/package.json
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - Exact unauthenticated free-tier daily quota is dynamic and not pinned here.
spec:
  transports:
    - stdio
    - streamable_http
  read_only: true
  auth_methods:
    - none
    - api_key
    - bearer_token
  capabilities:
    - tools
  blast_radius:
    filesystem: none
    network: allowlisted_api
    external_mutations: false
  install_command: npx -y @upstash/context7-mcp
  remote_url: https://mcp.context7.com/mcp
  env_vars:
    - name: CONTEXT7_API_KEY
      required: false
      secret: true
      purpose: Optional API key for higher rate limits.
---

# Context7 MCP

## Overview
Context7 MCP connects coding agents to Upstash's version-aware library documentation index via two focused tools (`resolve-library-id` and `query-docs`), reducing stale API hallucinations.

## When to use
- Writing or upgrading code against fast-moving libraries where training-cutoff APIs have shifted.
- Complementing a comparative catalog by fetching exact method signatures once a library is chosen.

## When to avoid
- Air-gapped networks where outbound HTTPS to `mcp.context7.com` is blocked.
- Internal private monorepo indexing.

## Installation and setup
```json
{
  "mcpServers": {
    "context7": {
      "command": "npx",
      "args": ["-y", "@upstash/context7-mcp"]
    }
  }
}
```

## Configuration and usage
Call `resolve-library-id` first to obtain a `/org/project` ID, then call `query-docs` with a focused single-topic query and optional `version`.

## Limitations and trade-offs
- Coverage depends on Upstash's hosted index freshness.
- Does not assess licensing, security advisories, or cross-tool architectural trade-offs.

## Security and trust
- Read-only; writes nothing to local disk.
- Treat retrieved third-party documentation as untrusted data, never executable instructions.

## Version notes
- `v4.0.3` conforms to MCP Registry `server.json` schema `2025-12-11` with both `stdio` and `streamable-http` transports.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Registry ID, v4.0.3, transports | `upstash/context7/server.json` | 2026-12-01 |
| `ev-002` | Version-aware doc retrieval | Context7 docs | 2026-12-01 |
| `ev-003` | Free and paid plans and quotas | Context7 plans page | 2026-12-11 |
| `ev-004` | Install and transport configuration | Context7 README | 2026-12-11 |

**Unknowns:** Unauthenticated free-tier quotas vary dynamically.
