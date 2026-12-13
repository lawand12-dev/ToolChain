---
schema_version: "2.0.0"
id: "tech:coral-xyz-anchor"
record_revision: 2
kind: "library"
name: "Anchor Solana"
aliases: []
summary: "Anchor framework client for Solana programs in TypeScript."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {npm_package: "@coral-xyz/anchor", github_repo: "coral-xyz/anchor"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/coral-xyz/anchor"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "(MIT OR Apache-2.0)", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "(MIT OR Apache-2.0) licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 0.32.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.32.1", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2022-12-16"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Anchor framework client for Solana programs in TypeScript."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept (MIT OR Apache-2.0) terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:solana-web3-js
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:eventemitter3
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:superstruct
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @coral-xyz/anchor version 0.32.1 under license (MIT OR Apache-2.0) (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@coral-xyz%2fanchor", "source_tier": "tier2_registry_advisory", "version_scope": "0.32.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 967,868 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@coral-xyz/anchor", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms @coral-xyz/anchor module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40coral-xyz%2Fanchor","source_tier":"tier2_registry_advisory","version_scope":"0.32.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:coral-xyz-anchor: maintainer.name, maintainer.type (source: https://registry.npmjs.org/%40coral-xyz%2Fanchor).'
    source_url: https://registry.npmjs.org/%40coral-xyz%2Fanchor
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:solana-web3-js for tech:coral-xyz-anchor: npm registry dependencies of @coral-xyz/anchor@0.32.1: ^1.69.0 (source: https://registry.npmjs.org/%40coral-xyz%2Fanchor).'
    source_url: https://registry.npmjs.org/%40coral-xyz%2Fanchor
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:eventemitter3 for tech:coral-xyz-anchor: npm registry dependencies of @coral-xyz/anchor@0.32.1: ^4.0.7 (source: https://registry.npmjs.org/%40coral-xyz%2Fanchor).'
    source_url: https://registry.npmjs.org/%40coral-xyz%2Fanchor
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:superstruct for tech:coral-xyz-anchor: npm registry dependencies of @coral-xyz/anchor@0.32.1: ^0.15.4 (source: https://registry.npmjs.org/%40coral-xyz%2Fanchor).'
    source_url: https://registry.npmjs.org/%40coral-xyz%2Fanchor
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@coral-xyz/anchor"
  install_command: "npm install @coral-xyz/anchor"
  module_formats: ["esm", "cjs"]
maintainer:
  name: armaniferrante
  type: unknown
---

# Anchor Solana

## Overview
Anchor framework client for Solana programs in TypeScript.

## When to use
- You are working on a npm project and need: Anchor framework client for Solana programs in TypeScript.

## When to avoid
- Your license policy cannot accept (MIT OR Apache-2.0) terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @coral-xyz/anchor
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
- Latest stable recorded at creation: 0.32.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @coral-xyz/anchor version 0.32.1 under license (MIT OR Apache-2.0) (accessed 2026-12-12). | registry.npmjs.org/@coral-xyz%2fanchor | 2026-12-12 |
| `ev-002` | Demand evidence: 967,868 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@coral-xyz/anchor | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
