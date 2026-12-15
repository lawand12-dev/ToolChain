---
schema_version: "2.0.0"
id: "tech:bignumber-js"
record_revision: 4
kind: "library"
name: "bignumber.js"
aliases: []
summary: "A library for arbitrary-precision decimal and non-decimal arithmetic."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "bignumber.js", github_repo: "MikeMcl/bignumber"}
links:
  official_site: null
  documentation: https://github.com/MikeMcl/bignumber.js#readme
  repository: "https://github.com/MikeMcl/bignumber"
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
  note: "Listed on the npm registry at version 11.1.5 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"11.1.5","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2012-11-26"},{"major":"2","status":"eol","released_at":"2014-12-29","snapshot_path":"knowledge/versions/tech-bignumber-js/2.md","migration_url":"https://registry.npmjs.org/bignumber.js"},{"major":"3","status":"eol","released_at":"2016-11-09","snapshot_path":"knowledge/versions/tech-bignumber-js/3.md","migration_url":"https://registry.npmjs.org/bignumber.js"},{"major":"4","status":"eol","released_at":"2017-01-09","snapshot_path":"knowledge/versions/tech-bignumber-js/4.md","migration_url":"https://registry.npmjs.org/bignumber.js"},{"major":"5","status":"eol","released_at":"2017-11-27","snapshot_path":"knowledge/versions/tech-bignumber-js/5.md","migration_url":"https://registry.npmjs.org/bignumber.js"},{"major":"6","status":"eol","released_at":"2018-01-26","snapshot_path":"knowledge/versions/tech-bignumber-js/6.md","migration_url":"https://registry.npmjs.org/bignumber.js"},{"major":"7","status":"eol","released_at":"2018-04-26","snapshot_path":"knowledge/versions/tech-bignumber-js/7.md","migration_url":"https://registry.npmjs.org/bignumber.js"},{"major":"8","status":"eol","released_at":"2018-11-01","snapshot_path":"knowledge/versions/tech-bignumber-js/8.md","migration_url":"https://registry.npmjs.org/bignumber.js"},{"major":"9","status":"unknown","released_at":"2019-05-27"},{"major":"10","status":"unknown","released_at":"2026-02-23"},{"major":"11","status":"current","released_at":"2026-04-14"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: A library for arbitrary-precision decimal and non-decimal arithmetic."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: "tech:decimal-js", relation: "alternative_to", status: "conditional", conditions: "Bignumber.js supports arbitrary-precision decimal and non-decimal arithmetic, while Decimal.js provides an arbitrary-precision Decimal type for JavaScript.", evidence_ids: ["ev-001"]}
  - {target_id: "tech:big-js", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "Bignumber.js and big.js are both arbitrary-precision decimal libraries by the same author with different APIs.", status: "conditional", evidence_ids: ["ev-002", "ev-006"]}
  - {target_id: "tech:nodejs", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "bignumber.js is a JavaScript library used in Node.js applications for arbitrary-precision arithmetic.", status: "verified", evidence_ids: ["ev-002"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official MikeMcl/bignumber.js package.json declares the bignumber.js license as MIT.", source_url: "https://github.com/MikeMcl/bignumber.js/blob/master/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official MikeMcl/bignumber.js repository presents bignumber.js for arbitrary-precision decimal and non-decimal arithmetic.", source_url: "https://github.com/MikeMcl/bignumber.js", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official MikeMcl/bignumber.js release v11.1.5 confirms bignumber.js version 11.1.5.", source_url: "https://github.com/MikeMcl/bignumber.js/releases/tag/v11.1.5", source_tier: "tier1_official_primary", version_scope: "11.1.5", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official bignumber.js README documents the arbitrary-precision arithmetic API of bignumber.js."
    source_url: "https://github.com/MikeMcl/bignumber.js/blob/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official MikeMcl/bignumber.js releases page publishes the bignumber.js release history."
    source_url: "https://github.com/MikeMcl/bignumber.js/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official big.js repository presents big.js as an arbitrary-precision decimal arithmetic library."
    source_url: "https://github.com/MikeMcl/big.js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "bignumber.js"
  install_command: "npm install bignumber.js"
  module_formats: ["esm", "cjs"]
maintainer:
  name: mikemcl
  type: unknown
---

# bignumber.js

## Overview
A library for arbitrary-precision decimal and non-decimal arithmetic.

## When to use
- You are working on a npm project and need: A library for arbitrary-precision decimal and non-decimal arithmetic.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install bignumber.js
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
- Latest stable recorded at creation: 11.1.5 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists bignumber.js version 11.1.5 under license MIT (accessed 2026-12-12). | registry.npmjs.org/bignumber.js | 2026-12-12 |
| `ev-002` | Demand evidence: 108,532,754 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/bignumber.js | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
