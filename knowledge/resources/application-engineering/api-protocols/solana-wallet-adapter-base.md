---
schema_version: "2.0.0"
id: "tech:solana-wallet-adapter-base"
record_revision: 3
kind: "library"
name: "Solana Wallet Adapter Base"
aliases: []
summary: "Solana wallet adapter base interfaces for dApps."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {npm_package: "@solana/wallet-adapter-base", github_repo: "anza-xyz/wallet-adapter"}
links:
  official_site: null
  documentation: "https://github.com/anza-xyz/wallet-adapter/blob/HEAD/README.md"
  repository: "https://github.com/anza-xyz/wallet-adapter"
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
  note: "Listed on the npm registry at version 0.9.28 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.9.28", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2021-07-24"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Solana wallet adapter base interfaces for dApps."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:eventemitter3
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: "tech:solana-web3-js"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Wallet Adapter Base provides base adapter interfaces used with Solana Web3.js applications."
    status: "conditional"
    evidence_ids: ["ev-003", "ev-006"]
  - target_id: "tech:typescript"
    relation: "integrates_with"
    source_version_range: null
    target_version_range: null
    conditions: "Wallet Adapter provides modular TypeScript wallet adapters for Solana applications."
    status: "verified"
    evidence_ids: ["ev-003"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official wallet-adapter LICENSE file states Apache License 2.0 terms for the repository.", source_url: "https://raw.githubusercontent.com/anza-xyz/wallet-adapter/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official anza-xyz/wallet-adapter release @solana/wallet-adapter-base@0.9.28 confirms @solana/wallet-adapter-base version 0.9.28.", source_url: "https://github.com/anza-xyz/wallet-adapter/releases/tag/@solana/wallet-adapter-base@0.9.28", source_tier: "tier1_official_primary", version_scope: "0.9.28", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official wallet-adapter README.md describes modular TypeScript wallet adapters and components for Solana applications.", source_url: "https://raw.githubusercontent.com/anza-xyz/wallet-adapter/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official anza-xyz/wallet-adapter repository publishes the wallet-adapter source code."
    source_url: "https://github.com/anza-xyz/wallet-adapter"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official @solana/wallet-adapter-base package.json at HEAD lists eventemitter3 among its dependencies."
    source_url: "https://raw.githubusercontent.com/anza-xyz/wallet-adapter/HEAD/packages/core/base/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Solana Web3.js repository describes solana-web3.js as a JavaScript API for the Solana blockchain."
    source_url: "https://github.com/solana-foundation/solana-web3.js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@solana/wallet-adapter-base"
  install_command: "npm install @solana/wallet-adapter-base"
  module_formats: ["esm", "cjs"]
maintainer:
  name: solana-devs
  type: unknown
---

# Solana Wallet Adapter Base

## Overview
Solana wallet adapter base interfaces for dApps.

## When to use
- You are working on a npm project and need: Solana wallet adapter base interfaces for dApps.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @solana/wallet-adapter-base
```

## Configuration and usage
See the upstream documentation; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 0.9.28 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @solana/wallet-adapter-base version 0.9.28 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/@solana%2fwallet-adapter-base | 2026-12-12 |
| `ev-002` | Demand evidence: 1,559,369 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@solana/wallet-adapter-base | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
