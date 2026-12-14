---
schema_version: "2.0.0"
id: "tech:crypto-js"
record_revision: 2
kind: "library"
name: "CryptoJS"
aliases: []
summary: "CryptoJS JavaScript cryptographic library with many algorithms."
primary_category: "application-engineering"
subcategory: "auth-identity"
tags: ["open-source"]
external_ids: {npm_package: "crypto-js", github_repo: "brix/crypto-js"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/brix/crypto-js"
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
  note: "Listed on the npm registry at version 4.2.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "4.2.0", lts: null, tracked_majors: [{major: "3", status: "unknown", released_at: "2013-05-07"}, {major: "4", status: "current", released_at: "2020-02-12"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: CryptoJS JavaScript cryptographic library with many algorithms."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:nodejs
    relation: alternative_to
    status: conditional
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists crypto-js version 4.2.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/crypto-js", "source_tier": "tier2_registry_advisory", "version_scope": "4.2.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 28,838,583 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/crypto-js", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms crypto-js module formats cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/crypto-js","source_tier":"tier2_registry_advisory","version_scope":"4.2.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:crypto-js: maintainer.name, maintainer.type (source: https://registry.npmjs.org/crypto-js).'
    source_url: https://registry.npmjs.org/crypto-js
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship alternative_to tech:nodejs for tech:crypto-js: Source-side README (Discontinued): ''Active development of CryptoJS has been discontinued.'' + ''Nowadays, NodeJS and modern browsers have a native Crypto module.'' + ''it is time…'
    source_url: https://github.com/brix/crypto-js
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "crypto-js"
  install_command: "npm install crypto-js"
  module_formats: ["cjs"]
maintainer:
  name: evanvosberg
  type: unknown
---

# CryptoJS

## Overview
CryptoJS JavaScript cryptographic library with many algorithms.

## When to use
- You are working on a npm project and need: CryptoJS JavaScript cryptographic library with many algorithms.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install crypto-js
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
- Latest stable recorded at creation: 4.2.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists crypto-js version 4.2.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/crypto-js | 2026-12-12 |
| `ev-002` | Demand evidence: 28,838,583 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/crypto-js | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
