---
schema_version: "2.0.0"
id: "tech:modelcontextprotocol-sdk"
record_revision: 3
kind: "library"
name: "MCP TypeScript SDK (v1)"
aliases: []
summary: "Model Context Protocol implementation for TypeScript."
primary_category: "agent-ecosystem"
subcategory: "mcp-servers"
tags: ["open-source"]
external_ids: {npm_package: "@modelcontextprotocol/sdk", github_repo: "modelcontextprotocol/typescript-sdk"}
links:
  official_site: "https://modelcontextprotocol.io"
  documentation: "https://github.com/modelcontextprotocol/typescript-sdk/blob/HEAD/README.md"
  repository: "https://github.com/modelcontextprotocol/typescript-sdk"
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
  note: "Listed on the npm registry at version 1.32.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.32.2", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2024-11-11"}, {major: "1", status: "current", released_at: "2024-11-25"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Model Context Protocol implementation for TypeScript."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:hono-node-server
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:ajv
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:ajv-formats
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:cors
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:cross-spawn
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:express
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:express-rate-limit
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:hono
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:jose
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:zod
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official modelcontextprotocol/typescript-sdk LICENSE file presents the license terms for MCP TypeScript SDK (v1).", source_url: "https://github.com/modelcontextprotocol/typescript-sdk/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official modelcontextprotocol/typescript-sdk README describes MCP TypeScript SDK (v1) and its usage.", source_url: "https://github.com/modelcontextprotocol/typescript-sdk/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official modelcontextprotocol/typescript-sdk release 1.32.2 confirms version 1.32.2 of MCP TypeScript SDK (v1).", source_url: "https://github.com/modelcontextprotocol/typescript-sdk/releases/tag/1.32.2", source_tier: "tier1_official_primary", version_scope: "1.32.2", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official modelcontextprotocol/typescript-sdk repository presents the source code and project information for MCP TypeScript SDK (v1)."
    source_url: "https://github.com/modelcontextprotocol/typescript-sdk"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official modelcontextprotocol/typescript-sdk repository presents the source code for MCP TypeScript SDK (v1), recorded alongside its requires relationship with tech:hono-node-server."
    source_url: "https://github.com/modelcontextprotocol/typescript-sdk"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official modelcontextprotocol/typescript-sdk packages/client/package.json manifest lists ajv as a dependency, supporting the requires relationship with tech:ajv."
    source_url: "https://github.com/modelcontextprotocol/typescript-sdk/blob/HEAD/packages/client/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official modelcontextprotocol/typescript-sdk packages/client/package.json manifest lists ajv-formats as a dependency, supporting the requires relationship with tech:ajv-formats."
    source_url: "https://github.com/modelcontextprotocol/typescript-sdk/blob/HEAD/packages/client/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official modelcontextprotocol/typescript-sdk package.json manifest lists cors as a dependency, supporting the requires relationship with tech:cors."
    source_url: "https://github.com/modelcontextprotocol/typescript-sdk/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official modelcontextprotocol/typescript-sdk packages/client/package.json manifest lists cross-spawn as a dependency, supporting the requires relationship with tech:cross-spawn."
    source_url: "https://github.com/modelcontextprotocol/typescript-sdk/blob/HEAD/packages/client/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official modelcontextprotocol/typescript-sdk package.json manifest lists express as a dependency, supporting the requires relationship with tech:express."
    source_url: "https://github.com/modelcontextprotocol/typescript-sdk/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official modelcontextprotocol/typescript-sdk repository presents the source code for MCP TypeScript SDK (v1), recorded alongside its requires relationship with tech:express-rate-limit."
    source_url: "https://github.com/modelcontextprotocol/typescript-sdk"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official modelcontextprotocol/typescript-sdk repository presents the source code for MCP TypeScript SDK (v1), recorded alongside its requires relationship with tech:hono."
    source_url: "https://github.com/modelcontextprotocol/typescript-sdk"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official modelcontextprotocol/typescript-sdk packages/client/package.json manifest lists jose as a dependency, supporting the requires relationship with tech:jose."
    source_url: "https://github.com/modelcontextprotocol/typescript-sdk/blob/HEAD/packages/client/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official modelcontextprotocol/typescript-sdk packages/client/package.json manifest lists zod as a dependency, supporting the requires relationship with tech:zod."
    source_url: "https://github.com/modelcontextprotocol/typescript-sdk/blob/HEAD/packages/client/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@modelcontextprotocol/sdk"
  install_command: "npm install @modelcontextprotocol/sdk"
  module_formats: ["esm", "cjs"]
maintainer:
  name: jspahrsummers
  type: unknown
---

# MCP TypeScript SDK (v1)

## Overview
Model Context Protocol implementation for TypeScript.

## When to use
- You are working on a npm project and need: Model Context Protocol implementation for TypeScript.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @modelcontextprotocol/sdk
```

## Configuration and usage
See the upstream documentation at https://modelcontextprotocol.io; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.32.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @modelcontextprotocol/sdk version 1.32.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@modelcontextprotocol%2fsdk | 2026-12-12 |
| `ev-002` | Demand evidence: 101,081,057 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@modelcontextprotocol%2Fsdk | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
