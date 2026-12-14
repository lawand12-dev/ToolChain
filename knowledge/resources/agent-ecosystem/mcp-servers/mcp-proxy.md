---
schema_version: "2.0.0"
id: "tech:mcp-proxy"
record_revision: 1
kind: "developer_tool"
name: "mcp-proxy"
aliases: []
summary: "A TypeScript SSE proxy for MCP servers that use stdio transport."
primary_category: "agent-ecosystem"
subcategory: "mcp-servers"
tags: ["open-source"]
external_ids: {npm_package: "mcp-proxy", github_repo: "punkpeye/mcp-proxy"}
links:
  official_site: "https://glama.ai/mcp"
  documentation: https://glama.ai/mcp/servers
  repository: "https://github.com/punkpeye/mcp-proxy"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "MIT", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "MIT licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 6.11.8 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "6.11.8", lts: null, tracked_majors: [{major: "1", status: "unknown", released_at: "2024-12-29"}, {major: "2", status: "unknown", released_at: "2024-12-31"}, {major: "3", status: "unknown", released_at: "2025-05-21"}, {major: "4", status: "unknown", released_at: "2025-06-07"}, {major: "5", status: "unknown", released_at: "2025-06-10"}, {major: "6", status: "current", released_at: "2025-12-27"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: A TypeScript SSE proxy for MCP servers that use stdio transport."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:modelcontextprotocol-client
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:modelcontextprotocol-server
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists mcp-proxy version 6.11.8 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/mcp-proxy", "source_tier": "tier2_registry_advisory", "version_scope": "6.11.8", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 946,289 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/mcp-proxy", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:mcp-proxy: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/punkpeye/mcp-proxy).'
    source_url: https://github.com/punkpeye/mcp-proxy
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:modelcontextprotocol-client for tech:mcp-proxy: npm registry dependencies of mcp-proxy@6.11.8: @modelcontextprotocol/client ^2.4.0 (source: https://registry.npmjs.org/mcp-proxy).'
    source_url: https://registry.npmjs.org/mcp-proxy
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:modelcontextprotocol-server for tech:mcp-proxy: npm registry dependencies of mcp-proxy@6.11.8: @modelcontextprotocol/server ^2.4.0 (source: https://registry.npmjs.org/mcp-proxy).'
    source_url: https://registry.npmjs.org/mcp-proxy
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:mcp-proxy: versions.tracked_majors (source: https://github.com/punkpeye/mcp-proxy/releases).'
    source_url: https://github.com/punkpeye/mcp-proxy/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/punkpeye/mcp-proxy). README for punkpeye/mcp-proxy describes “A TypeScript SSE proxy for MCP servers that use stdio transport.” (heading: MCP Proxy); install token…'
    source_url: https://github.com/punkpeye/mcp-proxy
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: punkpeye
  type: unknown
  url: https://github.com/punkpeye
spec:
  interface: cli
  install_methods:
    - npm
    - npx
  primary_workflows:
    - stdio_to_sse_mcp_proxying
  config_files: []
  ci_integration: null
  offline_capable: false
  lsp_or_ide_support: false
---

# mcp-proxy

## Overview
A TypeScript SSE proxy for MCP servers that use stdio transport.

## When to use
- You are working on a npm project and need: A TypeScript SSE proxy for MCP servers that use stdio transport.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install mcp-proxy
```

## Configuration and usage
See the upstream documentation at https://glama.ai/mcp; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 6.11.8 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists mcp-proxy version 6.11.8 under license MIT (accessed 2026-12-12). | registry.npmjs.org/mcp-proxy | 2026-12-12 |
| `ev-002` | Demand evidence: 946,289 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/mcp-proxy | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
