---
schema_version: "2.0.0"
id: "tech:decimal-js"
record_revision: 3
kind: "library"
name: "decimal.js"
aliases: []
summary: "An arbitrary-precision Decimal type for JavaScript."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "decimal.js", github_repo: "MikeMcl/decimal"}
links:
  official_site: null
  documentation: https://github.com/MikeMcl/decimal.js#readme
  repository: "https://github.com/MikeMcl/decimal"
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
  note: "Listed on the npm registry at version 10.6.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"10.6.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2014-04-02"},{"major":"2","status":"eol","released_at":"2014-04-10","snapshot_path":"knowledge/versions/tech-decimal-js/2.md","migration_url":"https://registry.npmjs.org/decimal.js"},{"major":"3","status":"eol","released_at":"2014-06-04","snapshot_path":"knowledge/versions/tech-decimal-js/3.md","migration_url":"https://registry.npmjs.org/decimal.js"},{"major":"4","status":"eol","released_at":"2014-11-10","snapshot_path":"knowledge/versions/tech-decimal-js/4.md","migration_url":"https://registry.npmjs.org/decimal.js"},{"major":"5","status":"eol","released_at":"2016-01-25","snapshot_path":"knowledge/versions/tech-decimal-js/5.md","migration_url":"https://registry.npmjs.org/decimal.js"},{"major":"6","status":"eol","released_at":"2016-06-30","snapshot_path":"knowledge/versions/tech-decimal-js/6.md","migration_url":"https://registry.npmjs.org/decimal.js"},{"major":"7","status":"unknown","released_at":"2016-11-09"},{"major":"8","status":"unknown","released_at":"2017-12-10"},{"major":"9","status":"unknown","released_at":"2017-12-14"},{"major":"10","status":"current","released_at":"2018-03-10"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: An arbitrary-precision Decimal type for JavaScript."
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
  - target_id: tech:big-js
    relation: alternative_to
    conditions: "Both provide arbitrary-precision decimal arithmetic in JavaScript; decimal.js offers a fuller Decimal type while big.js is a smaller, simpler library."
    status: conditional
    evidence_ids: ["ev-003", "ev-007"]
  - target_id: tech:nodejs
    relation: works_with
    conditions: "decimal.js provides an arbitrary-precision Decimal type for JavaScript in Node.js and browser applications."
    status: verified
    evidence_ids: ["ev-003"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official MikeMcl/decimal.js LICENCE.md file states the MIT license terms for the project.", source_url: "https://raw.githubusercontent.com/MikeMcl/decimal.js/HEAD/LICENCE.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official MikeMcl/decimal.js release v10.6.0 confirms version 10.6.0 of decimal.js is published.", source_url: "https://github.com/MikeMcl/decimal.js/releases/tag/v10.6.0", source_tier: "tier1_official_primary", version_scope: "10.6.0", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official MikeMcl/decimal.js README presents decimal.js as an arbitrary-precision Decimal type for JavaScript.", source_url: "https://raw.githubusercontent.com/MikeMcl/decimal.js/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official MikeMcl/decimal.js repository is the source repository for the decimal.js library."
    source_url: "https://github.com/MikeMcl/decimal.js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official MikeMcl/decimal.js releases page publishes the 10.x release history for decimal.js."
    source_url: "https://github.com/MikeMcl/decimal.js/releases"
    source_tier: "tier1_official_primary"
    version_scope: "10.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official MikeMcl/decimal.js tags page lists the v10.6.0 tag for decimal.js."
    source_url: "https://github.com/MikeMcl/decimal.js/tags"
    source_tier: "tier1_official_primary"
    version_scope: "10.6.0"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official MikeMcl/big.js repository presents big.js as a small JavaScript library for arbitrary-precision decimal arithmetic."
    source_url: "https://github.com/MikeMcl/big.js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "decimal.js"
  install_command: "npm install decimal.js"
  module_formats: ["esm", "cjs"]
maintainer:
  name: mikemcl
  type: unknown
---

# decimal.js

## Overview
An arbitrary-precision Decimal type for JavaScript.

## When to use
- You are working on a npm project and need: An arbitrary-precision Decimal type for JavaScript.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install decimal.js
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
- Latest stable recorded at creation: 10.6.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists decimal.js version 10.6.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/decimal.js | 2026-12-12 |
| `ev-002` | Demand evidence: 156,807,916 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/decimal.js | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
