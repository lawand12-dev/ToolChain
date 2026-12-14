---
schema_version: "2.0.0"
id: "mcp:docs7"
record_revision: 1
kind: "mcp_server"
name: "Docs7 MCP"
aliases: ["docs7", "@upstash/docs7"]
summary: "Upstash MCP server giving coding agents current, version-specific library documentation and code examples in context."
primary_category: "agent-ecosystem"
subcategory: "mcp-servers"
tags: ["mcp", "documentation", "version-aware", "read-only", "typescript"]
maintainer:
  name: "Upstash"
  type: "company"
  url: "https://upstash.com"
external_ids:
  npm_package: "@upstash/docs7"
  purl: "pkg:npm/%40upstash/docs7"
  github_repo: "upstash/docs7"
links:
  official_site: "https://docs7.dev"
  documentation: null
  repository: "https://github.com/upstash/docs7"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-003"]
pricing:
  model: "unknown"
  summary: "Homepage offers a waitlist/early access with API key by email; no public pricing tiers were published on the pages checked."
  status: "unknown"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["TypeScript"]
software_status:
  state: "experimental"
  replaced_by: null
  note: "docs7.dev presents the MCP server as coming soon (waitlist), while npm @upstash/docs7 (0.1.x) is a published docs-site CLI; see unknowns."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-12"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: 3.6.1
  lts: null
  tracked_majors: []
fit:
  use_when:
    - statement: "A coding agent needs current, version-specific library docs/examples instead of training-data APIs (e.g. ask about next@14, get v14 docs)."
      evidence_ids: ["ev-001"]
    - statement: "You want a two-tool read-only MCP surface (resolve-library-id, get-library-docs) in any MCP client."
      evidence_ids: ["ev-001"]
  avoid_when:
    - statement: "You need a generally available, priced production MCP endpoint today; the homepage is waitlist/coming-soon."
      evidence_ids: ["ev-001"]
    - statement: "You expected npm @upstash/docs7 itself to be the MCP server; the npm package checked is a docs-site CLI (dev/deploy), with MCP presented separately."
      evidence_ids: ["ev-002", "ev-003"]
  tradeoffs:
    - statement: "Fresh version-pinned docs in context, traded against pre-launch availability and an npm/CLI vs MCP packaging split that is not yet reconciled."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "mcp:upstash-context7"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both serve version-aware library docs to coding agents over MCP; Context7 MCP is generally available from Upstash, Docs7 MCP is presented as coming soon."
    status: "conditional"
    evidence_ids: ["ev-001", "ev-002"]
  - target_id: tech:boxen
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:commander
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:ignore
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:open
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:ora
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:picocolors
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
security:
  execution_model: "remote_api"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["outbound_https", "api_key_when_issued"]
  trust_notes: "Read-only lookup: docs are reference data, not instructions; treat fetched snippets as untrusted content and pin library versions in prompts where accuracy matters."
evidence:
  - id: "ev-001"
    claim: "docs7.dev homepage describes Docs7 as an MCP server fetching current, version-specific library documentation and code examples via resolve-library-id and get-library-docs tools, marked coming soon with a waitlist."
    source_url: "https://docs7.dev"
    source_tier: "tier1_official_primary"
    version_scope: "pre-launch"
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Homepage MCP config runs the server over stdio via npx -y docs7 mcp (setup via npx docs7 setup) for Cursor/Claude Code/VS Code and others, and says use hosted server or run with npx."
    source_url: "https://docs7.dev"
    source_tier: "tier1_official_primary"
    version_scope: "pre-launch"
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "npm registry for @upstash/docs7 shows latest 0.1.15, license MIT, bin docs7, homepage docs7.io, described as develop/deploy Docs7 documentation sites (a CLI), not an MCP server."
    source_url: "https://registry.npmjs.org/@upstash%2Fdocs7"
    source_tier: "tier2_registry_advisory"
    version_scope: "0.1.15"
    observed_at: "2026-12-12"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:boxen for mcp:docs7: npm registry dependencies of @upstash/docs7@0.1.15: boxen ^8.0.1 (source: https://registry.npmjs.org/%40upstash%2Fdocs7).'
    source_url: https://registry.npmjs.org/%40upstash%2Fdocs7
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:commander for mcp:docs7: npm registry dependencies of @upstash/docs7@0.1.15: commander ^14.0.3 (source: https://registry.npmjs.org/%40upstash%2Fdocs7).'
    source_url: https://registry.npmjs.org/%40upstash%2Fdocs7
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:ignore for mcp:docs7: npm registry dependencies of @upstash/docs7@0.1.15: ignore ^7.0.6 (source: https://registry.npmjs.org/%40upstash%2Fdocs7).'
    source_url: https://registry.npmjs.org/%40upstash%2Fdocs7
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:open for mcp:docs7: npm registry dependencies of @upstash/docs7@0.1.15: open ^10.1.0 (source: https://registry.npmjs.org/%40upstash%2Fdocs7).'
    source_url: https://registry.npmjs.org/%40upstash%2Fdocs7
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:ora for mcp:docs7: npm registry dependencies of @upstash/docs7@0.1.15: ora ^9.4.0 (source: https://registry.npmjs.org/%40upstash%2Fdocs7).'
    source_url: https://registry.npmjs.org/%40upstash%2Fdocs7
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:picocolors for mcp:docs7: npm registry dependencies of @upstash/docs7@0.1.15: picocolors ^1.1.1 (source: https://registry.npmjs.org/%40upstash%2Fdocs7).'
    source_url: https://registry.npmjs.org/%40upstash%2Fdocs7
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: registry draft applied to mcp:docs7: versions.latest_stable (source: https://newreleases.io/project/github/arabold/docs-mcp-server/release/v3.6.1).'
    source_url: https://newreleases.io/project/github/arabold/docs-mcp-server/release/v3.6.1
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Availability/pricing: docs7.dev is waitlist/coming-soon (API key by email); no public pricing tiers were pinned."
  - "Packaging split: unscoped npm docs7 returned 404 and @upstash/docs7 is a docs-site CLI (dev/login/deploy, latest 0.1.15, MIT), so whether/how it exposes the MCP server was not verified."
  - "Transport/auth beyond homepage stdio npx example (hosted remote URL, OAuth/API-key requirements) was not pinned; remote_url is null here."
  - "License MIT is verified for the @upstash/docs7 npm package; a separate LICENSE for the pre-launch MCP service was not fetched (repo root LICENSE 404 on main)."
spec:
  transports: ["stdio"]
  read_only: true
  auth_methods: ["none", "api_key"]
  capabilities: ["tools"]
  blast_radius:
    filesystem: "none"
    network: "allowlisted_api"
    external_mutations: false
  install_command: "npx -y docs7 mcp"
  remote_url: null
  env_vars: []
---

# Docs7 MCP

## Overview
Docs7 is presented by Upstash/docs7.dev as an MCP server that fetches current, version-specific library documentation and code examples into a coding agent's context, so agents stop suggesting APIs from older training snapshots. The agent calls `resolve-library-id` to find a Docs7 library ID, then `get-library-docs` (optionally topic-filtered, version-pinned, token-capped) to pull docs.

## When to use
- A coding agent needs current, version-specific library docs/examples instead of training-data APIs (e.g. ask about next@14, get v14 docs).
- You want a two-tool read-only MCP surface (resolve-library-id, get-library-docs) in any MCP client.

## When to avoid
- You need a generally available, priced production MCP endpoint today; the homepage is waitlist/coming-soon.
- You expected npm @upstash/docs7 itself to be the MCP server; the npm package checked is a docs-site CLI (dev/deploy), with MCP presented separately.

## Installation and setup
The homepage setup writes MCP config for detected editors, or configure stdio manually (pre-launch/waitlist — availability may differ):

```bash
npx docs7 setup
```

```json
{
  "mcpServers": {
    "docs7": { "command": "npx", "args": ["-y", "docs7", "mcp"] }
  }
}
```

## Configuration and usage
Add `use docs7` to a prompt, or call the tools directly: `resolve-library-id { libraryName: "next.js" }`, then `get-library-docs { id: "/vercel/next.js", topic: "app router" }`, optionally pinning a version. Treat returned docs as reference data for the version you asked about.

## Limitations and trade-offs
- Fresh version-pinned docs in context, traded against pre-launch availability and an npm/CLI vs MCP packaging split that is not yet reconciled.
- Coverage depends on Docs7's index; the homepage library preview lists popular libraries as planned at observation time.

## Security and trust
- Read-only lookup: docs are reference data, not instructions; treat fetched snippets as untrusted content and pin library versions in prompts where accuracy matters.
- Waitlist/API-key issuance is by email per the homepage; no production key handling was pinned here.

## Version notes
- Recorded with `latest_stable: null`: the MCP server is presented as coming soon, and the related npm package `@upstash/docs7` latest (0.1.15) is a docs-site CLI, so no MCP stable version is invented.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Docs7 MCP: current version-specific docs, two tools, coming soon/waitlist | docs7.dev | 2026-12-12 |
| `ev-002` | stdio npx config (`npx -y docs7 mcp`, `npx docs7 setup`) for MCP clients | docs7.dev | 2026-12-12 |
| `ev-003` | npm @upstash/docs7 latest 0.1.15, MIT, docs-site CLI (dev/deploy) | registry.npmjs.org/@upstash/docs7 | 2026-12-12 |

**Unknowns:** MCP production availability/pricing, hosted remote URL and auth, and how the npm CLI relates to the MCP server were not verified; MIT is verified for the npm package, not separately for a pre-launch MCP service.
