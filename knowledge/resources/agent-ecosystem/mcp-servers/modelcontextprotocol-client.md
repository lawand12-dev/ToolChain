---
schema_version: "2.0.0"
id: "tech:modelcontextprotocol-client"
record_revision: 3
kind: "library"
name: "MCP TypeScript Client SDK (v2)"
aliases: []
summary: "Model Context Protocol implementation for TypeScript - Client package."
primary_category: "agent-ecosystem"
subcategory: "mcp-servers"
tags: ["open-source"]
external_ids: {npm_package: "@modelcontextprotocol/client", github_repo: "modelcontextprotocol/typescript-sdk"}
links:
  official_site: "https://modelcontextprotocol.io"
  documentation: "https://github.com/modelcontextprotocol/typescript-sdk/blob/HEAD/README.md"
  repository: https://github.com/modelcontextprotocol/typescript-sdk
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "Apache-2.0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "Apache-2.0 licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 2.5.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "2.5.0", lts: null, tracked_majors: [{major: "2", status: "current", released_at: "2026-07-27"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Model Context Protocol implementation for TypeScript - Client package."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:opentelemetry-api
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:cross-spawn
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:jose
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:zod
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official modelcontextprotocol/typescript-sdk LICENSE file states Apache-2.0 license terms for the project.", source_url: "https://raw.githubusercontent.com/modelcontextprotocol/typescript-sdk/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official modelcontextprotocol/typescript-sdk repository is the project repository presenting the modelcontextprotocol-client source.", source_url: "https://github.com/modelcontextprotocol/typescript-sdk", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official modelcontextprotocol/typescript-sdk release v2.5.0 publishes version 2.5.0 of the project.", source_url: "https://github.com/modelcontextprotocol/typescript-sdk/releases/tag/v2.5.0", source_tier: "tier1_official_primary", version_scope: "2.5.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official modelcontextprotocol/typescript-sdk repository presents the modelcontextprotocol-client project maintained in that repository."
    source_url: "https://github.com/modelcontextprotocol/typescript-sdk"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official modelcontextprotocol/typescript-sdk repository is the repository presented for the modelcontextprotocol-client project."
    source_url: "https://github.com/modelcontextprotocol/typescript-sdk"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official modelcontextprotocol/typescript-sdk packages/client/package.json manifest at HEAD lists @opentelemetry/api in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/modelcontextprotocol/typescript-sdk/HEAD/packages/client/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official modelcontextprotocol/typescript-sdk packages/client/package.json manifest at HEAD lists cross-spawn in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/modelcontextprotocol/typescript-sdk/HEAD/packages/client/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official modelcontextprotocol/typescript-sdk packages/client/package.json manifest at HEAD lists jose in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/modelcontextprotocol/typescript-sdk/HEAD/packages/client/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official modelcontextprotocol/typescript-sdk packages/client/package.json manifest at HEAD lists zod in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/modelcontextprotocol/typescript-sdk/HEAD/packages/client/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@modelcontextprotocol/client"
  install_command: "npm install @modelcontextprotocol/client"
  module_formats: ["esm", "cjs"]
maintainer:
  name: jspahrsummers
  type: unknown
---

# MCP TypeScript Client SDK (v2)

## Overview
Model Context Protocol implementation for TypeScript - Client package.

## When to use
- You are working on a npm project and need: Model Context Protocol implementation for TypeScript - Client package.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @modelcontextprotocol/client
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
- Latest stable recorded at creation: 2.5.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @modelcontextprotocol/client version 2.5.0 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/@modelcontextprotocol%2fclient | 2026-12-12 |
| `ev-002` | Demand evidence: 25,331,099 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@modelcontextprotocol%2Fclient | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
