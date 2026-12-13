---
schema_version: "2.0.0"
id: "tech:solana-wallet-adapter-base"
record_revision: 2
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
  documentation: null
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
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
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @solana/wallet-adapter-base version 0.9.28 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@solana%2fwallet-adapter-base", "source_tier": "tier2_registry_advisory", "version_scope": "0.9.28", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 1,559,369 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@solana/wallet-adapter-base", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms @solana/wallet-adapter-base module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40solana%2Fwallet-adapter-base","source_tier":"tier2_registry_advisory","version_scope":"0.9.28","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:solana-wallet-adapter-base: maintainer.name, maintainer.type (source: https://registry.npmjs.org/%40solana%2Fwallet-adapter-base).'
    source_url: https://registry.npmjs.org/%40solana%2Fwallet-adapter-base
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:eventemitter3 for tech:solana-wallet-adapter-base: npm registry dependencies of @solana/wallet-adapter-base@0.9.28: ^5.0.1 (source: https://registry.npmjs.org/%40solana%2Fwallet-adapter-base).'
    source_url: https://registry.npmjs.org/%40solana%2Fwallet-adapter-base
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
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
