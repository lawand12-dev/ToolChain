---
schema_version: "2.0.0"
id: "tech:modelcontextprotocol-client"
record_revision: 1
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
  documentation: null
  repository: null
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "2.5.0", lts: null, tracked_majors: []}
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
relationships: []
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @modelcontextprotocol/client version 2.5.0 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@modelcontextprotocol%2fclient", "source_tier": "tier2_registry_advisory", "version_scope": "2.5.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 25,331,099 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@modelcontextprotocol%2Fclient", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms @modelcontextprotocol/client module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40modelcontextprotocol%2Fclient","source_tier":"tier2_registry_advisory","version_scope":"2.5.0","observed_at":"2026-12-12"}
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@modelcontextprotocol/client"
  install_command: "npm install @modelcontextprotocol/client"
  module_formats: ["esm", "cjs"]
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
