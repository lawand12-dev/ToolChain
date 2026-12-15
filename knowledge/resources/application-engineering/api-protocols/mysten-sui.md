---
schema_version: "2.0.0"
id: "tech:mysten-sui"
record_revision: 3
kind: "library"
name: "Sui TS SDK"
aliases: []
summary: "Mysten Sui TypeScript SDK for the Sui blockchain."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {npm_package: "@mysten/sui", github_repo: "MystenLabs/ts-sdks"}
links:
  official_site: "https://sdk.mystenlabs.com"
  documentation: "https://sdk.mystenlabs.com/typescript"
  repository: "https://github.com/MystenLabs/ts-sdks"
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
  note: "Listed on the npm registry at version 3.1.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "3.1.2", lts: null, tracked_majors: [{major: "1", status: "unknown", released_at: "2024-05-29"}, {major: "2", status: "unknown", released_at: "2026-01-29"}, {major: "3", status: "current", released_at: "2026-11-19"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Mysten Sui TypeScript SDK for the Sui blockchain."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:valibot
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: "tech:viem"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "@mysten/sui is the TypeScript client for Sui while Viem is a TypeScript-first Ethereum client; both are typed blockchain client libraries for different chains."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The @mysten/sui package.json description is 'Sui TypeScript API' for the TypeScript SDK."
    status: "verified"
    evidence_ids: ["ev-002"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official MystenLabs ts-sdks packages/sui LICENSE file contains Apache License 2.0 terms for the Sui TypeScript SDK.", source_url: "https://raw.githubusercontent.com/MystenLabs/ts-sdks/HEAD/packages/sui/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official packages/sui/package.json declares @mysten/sui with description 'Sui TypeScript API'.", source_url: "https://raw.githubusercontent.com/MystenLabs/ts-sdks/HEAD/packages/sui/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official packages/sui/package.json sets type module and exports entry points for @mysten/sui.", source_url: "https://raw.githubusercontent.com/MystenLabs/ts-sdks/HEAD/packages/sui/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official packages/sui/package.json lists author Mysten Labs for @mysten/sui."
    source_url: "https://raw.githubusercontent.com/MystenLabs/ts-sdks/HEAD/packages/sui/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official packages/sui/package.json declares dependency valibot ^1.4.2 for @mysten/sui."
    source_url: "https://raw.githubusercontent.com/MystenLabs/ts-sdks/HEAD/packages/sui/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Viem documentation presents Viem as a TypeScript-first Ethereum client library."
    source_url: "https://viem.sh/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@mysten/sui"
  install_command: "npm install @mysten/sui"
  module_formats: ["esm"]
maintainer:
  name: ebmifa
  type: unknown
---

# Sui TS SDK

## Overview
Mysten Sui TypeScript SDK for the Sui blockchain.

## When to use
- You are working on a npm project and need: Mysten Sui TypeScript SDK for the Sui blockchain.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @mysten/sui
```

## Configuration and usage
See the upstream documentation at https://sdk.mystenlabs.com; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.1.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @mysten/sui version 3.1.2 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/@mysten%2fsui | 2026-12-12 |
| `ev-002` | Demand evidence: 1,369,014 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@mysten/sui | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
