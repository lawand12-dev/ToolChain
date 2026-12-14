---
schema_version: "2.0.0"
id: "tech:decimal-js"
record_revision: 2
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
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
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists decimal.js version 10.6.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/decimal.js", "source_tier": "tier2_registry_advisory", "version_scope": "10.6.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 156,807,916 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/decimal.js", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms decimal.js module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/decimal.js","source_tier":"tier2_registry_advisory","version_scope":"10.6.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:decimal-js: maintainer.name, maintainer.type, links.documentation (source: https://registry.npmjs.org/decimal.js).'
    source_url: https://registry.npmjs.org/decimal.js
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/decimal.js). npm time: major 1 last published 2014-04-07; major 5 first published 2016-01-25; zero publishes since || npm time: major 2 last publ…'
    source_url: https://registry.npmjs.org/decimal.js
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-006
    claim: 'Staging draft evidence: relationship alternative_to tech:bignumber-js for tech:decimal-js: Target-side (bignumber.js README): ''See also decimal.js, which among other things adds support for non-integer powers, and performs all operations to a specified…'
    source_url: https://github.com/MikeMcl/bignumber.js/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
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
