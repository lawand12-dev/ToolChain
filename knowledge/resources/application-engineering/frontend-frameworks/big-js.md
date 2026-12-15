---
schema_version: "2.0.0"
id: "tech:big-js"
record_revision: 3
kind: "library"
name: "Big.js"
aliases: []
summary: "Big.js small arbitrary precision decimal arithmetic library."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "big.js", github_repo: "MikeMcl/big"}
links:
  official_site: null
  documentation: https://github.com/MikeMcl/big.js#readme
  repository: "https://github.com/MikeMcl/big"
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
  note: "Listed on the npm registry at version 7.0.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"7.0.1","lts":null,"tracked_majors":[{"major":"2","status":"eol","released_at":"2013-05-13"},{"major":"3","status":"eol","released_at":"2014-12-10","snapshot_path":"knowledge/versions/tech-big-js/3.md","migration_url":"https://registry.npmjs.org/big.js"},{"major":"4","status":"eol","released_at":"2017-09-27","snapshot_path":"knowledge/versions/tech-big-js/4.md","migration_url":"https://registry.npmjs.org/big.js"},{"major":"5","status":"eol","released_at":"2017-10-13","snapshot_path":"knowledge/versions/tech-big-js/5.md","migration_url":"https://registry.npmjs.org/big.js"},{"major":"6","status":"unknown","released_at":"2020-09-25"},{"major":"7","status":"current","released_at":"2025-04-21"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Big.js small arbitrary precision decimal arithmetic library."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:bignumber-js
    relation: alternative_to
    status: conditional
    evidence_ids: ["ev-006"]
  - target_id: tech:decimal-js
    relation: alternative_to
    conditions: "Both provide arbitrary-precision decimal arithmetic in JavaScript; big.js is a smaller, simpler library while decimal.js offers a fuller Decimal type."
    status: conditional
    evidence_ids: ["ev-003", "ev-007"]
  - target_id: tech:nodejs
    relation: works_with
    conditions: "big.js is a JavaScript library for arbitrary-precision decimal arithmetic used in Node.js and browser applications."
    status: verified
    evidence_ids: ["ev-003"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official MikeMcl/big.js LICENCE.md file states the MIT license terms for the project.", source_url: "https://raw.githubusercontent.com/MikeMcl/big.js/HEAD/LICENCE.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official MikeMcl/big.js release v7.0.1 confirms version 7.0.1 of big.js is published.", source_url: "https://github.com/MikeMcl/big.js/releases/tag/v7.0.1", source_tier: "tier1_official_primary", version_scope: "7.0.1", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official MikeMcl/big.js README presents big.js as a small, fast JavaScript library for arbitrary-precision decimal arithmetic.", source_url: "https://raw.githubusercontent.com/MikeMcl/big.js/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official MikeMcl/big.js repository is the source repository for the big.js library."
    source_url: "https://github.com/MikeMcl/big.js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official MikeMcl/big.js releases page publishes the 7.x release history for big.js."
    source_url: "https://github.com/MikeMcl/big.js/releases"
    source_tier: "tier1_official_primary"
    version_scope: "7.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official MikeMcl/big.js tags page lists the v7.0.1 tag for big.js."
    source_url: "https://github.com/MikeMcl/big.js/tags"
    source_tier: "tier1_official_primary"
    version_scope: "7.0.1"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official MikeMcl/decimal.js repository presents decimal.js as an arbitrary-precision Decimal type for JavaScript."
    source_url: "https://github.com/MikeMcl/decimal.js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "big.js"
  install_command: "npm install big.js"
  module_formats: ["esm", "cjs"]
maintainer:
  name: mikemcl
  type: unknown
---

# Big.js

## Overview
Big.js small arbitrary precision decimal arithmetic library.

## When to use
- You are working on a npm project and need: Big.js small arbitrary precision decimal arithmetic library.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install big.js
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
- Latest stable recorded at creation: 7.0.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists big.js version 7.0.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/big.js | 2026-12-12 |
| `ev-002` | Demand evidence: 45,786,817 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/big.js | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
