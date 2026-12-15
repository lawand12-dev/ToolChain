---
schema_version: "2.0.0"
id: "tech:solana-web3-js"
record_revision: 3
kind: "library"
name: "Solana Web3.js"
aliases: []
summary: "Solana web3.js JavaScript API for Solana blockchain."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {npm_package: "@solana/web3.js", github_repo: "solana-foundation/solana-web3.js"}
links:
  official_site: "https://solana.com/"
  documentation: "https://solana-foundation.github.io/solana-web3.js/"
  repository: "https://github.com/solana-foundation/solana-web3.js"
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
  note: "Listed on the npm registry at version 3.2.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.2.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2018-08-22"},{"major":"1","status":"unknown","released_at":"2021-03-19"},{"major":"2","status":"unknown","released_at":"2024-11-07"},{"major":"3","status":"current","released_at":"2026-10-01"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Solana web3.js JavaScript API for Solana blockchain."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:nodejs
    relation: works_with
    status: conditional
    evidence_ids: ["ev-006"]
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The @solana/web3.js library is written in TypeScript for Solana application development."
    status: "conditional"
    evidence_ids: ["ev-003"]
  - target_id: "tech:viem"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Solana web3.js and Viem are TypeScript blockchain client libraries; web3.js targets Solana while Viem targets Ethereum and EVM chains."
    status: "conditional"
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official solana-foundation/solana-web3.js LICENSE file states MIT license terms.", source_url: "https://raw.githubusercontent.com/solana-foundation/solana-web3.js/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official solana-foundation/solana-web3.js release v3.2.1 confirms version 3.2.1.", source_url: "https://github.com/solana-foundation/solana-web3.js/releases/tag/v3.2.1", source_tier: "tier1_official_primary", version_scope: "3.2.1", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official solana-web3.js root package.json manifest at HEAD describes a monorepo for @solana/web3.js v3 and companion tooling.", source_url: "https://raw.githubusercontent.com/solana-foundation/solana-web3.js/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official solana-foundation/solana-web3.js repository hosts the source code for @solana/web3.js."
    source_url: "https://github.com/solana-foundation/solana-web3.js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official solana-web3.js documentation site publishes the @solana/web3.js API documentation."
    source_url: "https://solana-foundation.github.io/solana-web3.js/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official solana-web3.js README states new development happens on the v3+ line while legacy 1.x code is on the maintenance/v1.x branch."
    source_url: "https://raw.githubusercontent.com/solana-foundation/solana-web3.js/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@solana/web3.js"
  install_command: "npm install @solana/web3.js"
  module_formats: ["esm", "cjs"]
maintainer:
  name: solana-devs
  type: unknown
---

# Solana Web3.js

## Overview
Solana web3.js JavaScript API for Solana blockchain.

## When to use
- You are working on a npm project and need: Solana web3.js JavaScript API for Solana blockchain.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @solana/web3.js
```

## Configuration and usage
See the upstream documentation at https://solana.com/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.2.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @solana/web3.js version 3.2.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@solana%2fweb3.js | 2026-12-12 |
| `ev-002` | Demand evidence: 3,766,951 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@solana/web3.js | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
