---
schema_version: "2.0.0"
id: "tech:solana-web3-js"
record_revision: 2
kind: "library"
name: "Solana Web3.js"
aliases: []
summary: "Solana web3.js JavaScript API for Solana blockchain."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {npm_package: "@solana/web3.js", github_repo: "solana-foundation/solana-web3"}
links:
  official_site: "https://solana.com/"
  documentation: null
  repository: "https://github.com/solana-foundation/solana-web3"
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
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
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @solana/web3.js version 3.2.1 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@solana%2fweb3.js", "source_tier": "tier2_registry_advisory", "version_scope": "3.2.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 3,766,951 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@solana/web3.js", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms @solana/web3.js module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40solana%2Fweb3.js","source_tier":"tier2_registry_advisory","version_scope":"3.2.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:solana-web3-js: maintainer.name, maintainer.type (source: https://registry.npmjs.org/%40solana%2Fweb3.js).'
    source_url: https://registry.npmjs.org/%40solana%2Fweb3.js
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/%40solana%2Fweb3.js). npm time: major 0 last published 2022-12-07; major 3 first published 2026-05-21; zero publishes since'
    source_url: https://registry.npmjs.org/%40solana%2Fweb3.js
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:nodejs for tech:solana-web3-js: Docs heading ''# @solana/web3.js'' + ''### For use in Node.js or a web application'' + ''$ npm install @solana/web3.js'' (source:…'
    source_url: https://solana-foundation.github.io/solana-web3.js/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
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
