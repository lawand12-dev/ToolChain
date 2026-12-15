---
schema_version: "2.0.0"
id: "tech:rainbow-me-rainbowkit"
record_revision: 4
kind: "library"
name: "@rainbow-me/rainbowkit"
aliases: []
summary: RainbowKit is a React library that makes it easy to add wallet connection to your dapp, with out-of-the-box wallet management.
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {npm_package: "@rainbow-me/rainbowkit", github_repo: "rainbow-me/rainbowkit"}
links:
  official_site: null
  documentation: "https://www.rainbowkit.com/docs/introduction"
  repository: "https://github.com/rainbow-me/rainbowkit"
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
  note: "Listed on the npm registry at version 2.2.11 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "2.2.11", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2022-03-10"}, {major: "1", status: "unknown", released_at: "2023-05-10"}, {major: "2", status: "current", released_at: "2024-02-11"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: The best way to connect a wallet."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:wagmi", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "The RainbowKit repository states that it is built on top of wagmi and viem and scaffolds RainbowKit with wagmi apps.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:viem", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "The RainbowKit repository states that it is built on top of wagmi and viem for wallet connection in React dapps.", "status": "verified", "evidence_ids": ["ev-003"]}
  - target_id: tech:clsx
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official rainbow-me/rainbowkit packages/rainbowkit/package.json lists @rainbow-me/rainbowkit version 2.2.11 under the MIT license.", source_url: "https://github.com/rainbow-me/rainbowkit/blob/HEAD/packages/rainbowkit/package.json", source_tier: "tier1_official_primary", version_scope: "2.2.11", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official rainbow-me/rainbowkit release @rainbow-me/rainbowkit@2.2.11 confirms @rainbow-me/rainbowkit version 2.2.11.", source_url: "https://github.com/rainbow-me/rainbowkit/releases/tag/@rainbow-me/rainbowkit@2.2.11", source_tier: "tier1_official_primary", version_scope: "2.2.11", observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "works_with tie to tech:wagmi documented: The RainbowKit repository states that it is built on top of wagmi and viem and scaffolds RainbowKit with wagmi apps.", "source_url": "https://github.com/rainbow-me/rainbowkit", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official rainbow-me/rainbowkit packages/rainbowkit/package.json defines ESM entry points for @rainbow-me/rainbowkit through its type module setting and main ./dist/index.js field.", source_url: "https://github.com/rainbow-me/rainbowkit/blob/HEAD/packages/rainbowkit/package.json", source_tier: "tier1_official_primary", version_scope: "2.2.11", observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official rainbow-me/rainbowkit repository contains the @rainbow-me/rainbowkit source and documentation."
    source_url: "https://github.com/rainbow-me/rainbowkit"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official rainbow-me/rainbowkit packages/rainbowkit/package.json lists clsx 2.1.1 as a dependency of @rainbow-me/rainbowkit."
    source_url: "https://github.com/rainbow-me/rainbowkit/blob/HEAD/packages/rainbowkit/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/rainbow-me/rainbowkit). README: ''RainbowKit is a React library that makes it easy to add wallet connection to your dapp.'' and ''Out-of-the-box wallet management''.'
    source_url: https://github.com/rainbow-me/rainbowkit
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@rainbow-me/rainbowkit"
  install_command: "npm install @rainbow-me/rainbowkit"
  module_formats: ["esm"]
maintainer:
  name: jinchung
  type: unknown
---

# @rainbow-me/rainbowkit

## Overview
The best way to connect a wallet.

## When to use
- You are working on a npm project and need: The best way to connect a wallet.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @rainbow-me/rainbowkit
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
- Latest stable recorded at creation: 2.2.11 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @rainbow-me/rainbowkit version 2.2.11 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@rainbow-me%2frainbowkit | 2026-12-12 |
| `ev-002` | Demand evidence: 200,814 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@rainbow-me%2Frainbowkit | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
