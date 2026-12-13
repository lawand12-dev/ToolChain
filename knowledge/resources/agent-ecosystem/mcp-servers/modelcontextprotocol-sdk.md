---
schema_version: "2.0.0"
id: "tech:modelcontextprotocol-sdk"
record_revision: 2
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
  documentation: null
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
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
  - {"id": "ev-001", "claim": "npm registry lists @modelcontextprotocol/sdk version 1.32.2 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@modelcontextprotocol%2fsdk", "source_tier": "tier2_registry_advisory", "version_scope": "1.32.2", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 101,081,057 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@modelcontextprotocol%2Fsdk", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms @modelcontextprotocol/sdk module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40modelcontextprotocol%2Fsdk","source_tier":"tier2_registry_advisory","version_scope":"1.32.2","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:modelcontextprotocol-sdk: maintainer.name, maintainer.type (source: https://registry.npmjs.org/%40modelcontextprotocol%2Fsdk).'
    source_url: https://registry.npmjs.org/%40modelcontextprotocol%2Fsdk
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:hono-node-server for tech:modelcontextprotocol-sdk: npm registry dependencies of @modelcontextprotocol/sdk@1.32.2: ^1.19.9 || ^2.0.5 (source: https://registry.npmjs.org/%40modelcontextprotocol%2Fsdk).'
    source_url: https://registry.npmjs.org/%40modelcontextprotocol%2Fsdk
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:ajv for tech:modelcontextprotocol-sdk: npm registry dependencies of @modelcontextprotocol/sdk@1.32.2: ^8.17.1 (source: https://registry.npmjs.org/%40modelcontextprotocol%2Fsdk).'
    source_url: https://registry.npmjs.org/%40modelcontextprotocol%2Fsdk
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:ajv-formats for tech:modelcontextprotocol-sdk: npm registry dependencies of @modelcontextprotocol/sdk@1.32.2: ^3.0.1 (source: https://registry.npmjs.org/%40modelcontextprotocol%2Fsdk).'
    source_url: https://registry.npmjs.org/%40modelcontextprotocol%2Fsdk
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:cors for tech:modelcontextprotocol-sdk: npm registry dependencies of @modelcontextprotocol/sdk@1.32.2: ^2.8.5 (source: https://registry.npmjs.org/%40modelcontextprotocol%2Fsdk).'
    source_url: https://registry.npmjs.org/%40modelcontextprotocol%2Fsdk
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:cross-spawn for tech:modelcontextprotocol-sdk: npm registry dependencies of @modelcontextprotocol/sdk@1.32.2: ^7.0.5 (source: https://registry.npmjs.org/%40modelcontextprotocol%2Fsdk).'
    source_url: https://registry.npmjs.org/%40modelcontextprotocol%2Fsdk
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:express for tech:modelcontextprotocol-sdk: npm registry dependencies of @modelcontextprotocol/sdk@1.32.2: ^5.2.1 (source: https://registry.npmjs.org/%40modelcontextprotocol%2Fsdk).'
    source_url: https://registry.npmjs.org/%40modelcontextprotocol%2Fsdk
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:express-rate-limit for tech:modelcontextprotocol-sdk: npm registry dependencies of @modelcontextprotocol/sdk@1.32.2: ^8.2.1 (source: https://registry.npmjs.org/%40modelcontextprotocol%2Fsdk).'
    source_url: https://registry.npmjs.org/%40modelcontextprotocol%2Fsdk
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:hono for tech:modelcontextprotocol-sdk: npm registry dependencies of @modelcontextprotocol/sdk@1.32.2: ^4.11.4 (source: https://registry.npmjs.org/%40modelcontextprotocol%2Fsdk).'
    source_url: https://registry.npmjs.org/%40modelcontextprotocol%2Fsdk
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:jose for tech:modelcontextprotocol-sdk: npm registry dependencies of @modelcontextprotocol/sdk@1.32.2: ^6.1.3 (source: https://registry.npmjs.org/%40modelcontextprotocol%2Fsdk).'
    source_url: https://registry.npmjs.org/%40modelcontextprotocol%2Fsdk
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:zod for tech:modelcontextprotocol-sdk: npm registry dependencies of @modelcontextprotocol/sdk@1.32.2: ^3.25 || ^4.0 (source: https://registry.npmjs.org/%40modelcontextprotocol%2Fsdk).'
    source_url: https://registry.npmjs.org/%40modelcontextprotocol%2Fsdk
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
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
