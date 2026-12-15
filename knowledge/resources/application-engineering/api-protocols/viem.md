---
schema_version: "2.0.0"
id: "tech:viem"
record_revision: 4
kind: "library"
name: "Viem"
aliases: []
summary: "Viem TypeScript-first Ethereum client library."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {npm_package: "viem", github_repo: "wevm/viem"}
links:
  official_site: "https://viem.sh"
  documentation: "https://viem.sh/docs/getting-started"
  repository: "https://github.com/wevm/viem"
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
  note: "Listed on the npm registry at version 2.58.13 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "2.58.13", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2022-06-11"}, {major: "1", status: "unknown", released_at: "2023-06-06"}, {major: "2", status: "current", released_at: "2024-01-03"}, {major: "3", status: "unknown", released_at: "2026-07-28"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Viem TypeScript-first Ethereum client library."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: "tech:ethers", relation: "alternative_to", status: "conditional", conditions: "Viem is a TypeScript-first Ethereum client library, while Ethers.js is a complete Ethereum wallet and contract library.", evidence_ids: ["ev-001"]}
  - target_id: tech:ws
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Viem is a TypeScript interface for Ethereum that applications write clients against."
    status: "verified"
    evidence_ids: ["ev-004"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official wevm/viem src/LICENSE file is the MIT license text for viem.", source_url: "https://github.com/wevm/viem/blob/HEAD/src/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official wevm/viem release tag viem@2.58.13 confirms version 2.58.13 of viem.", source_url: "https://github.com/wevm/viem/releases/tag/viem@2.58.13", source_tier: "tier1_official_primary", version_scope: "2.58.13", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official package manifest at tag viem@2.58.13 declares type module for viem.", source_url: "https://github.com/wevm/viem/blob/viem@2.58.13/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official package manifest at tag viem@2.58.13 declares the package name viem with type module."
    source_url: "https://github.com/wevm/viem/blob/viem@2.58.13/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "2.58.13"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official viem documentation describes the webSocket transport connecting a client to a JSON-RPC API over WebSocket."
    source_url: "https://viem.sh/docs/clients/transports/websocket"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "viem"
  install_command: "npm install viem"
  module_formats: ["esm", "cjs"]
maintainer:
  name: awkweb
  type: unknown
---

# Viem

## Overview
Viem TypeScript-first Ethereum client library.

## When to use
- You are working on a npm project and need: Viem TypeScript-first Ethereum client library.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install viem
```

## Configuration and usage
See the upstream documentation at https://viem.sh; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 2.58.13 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists viem version 2.58.13 under license MIT (accessed 2026-12-12). | registry.npmjs.org/viem | 2026-12-12 |
| `ev-002` | Demand evidence: 10,419,009 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/viem | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
