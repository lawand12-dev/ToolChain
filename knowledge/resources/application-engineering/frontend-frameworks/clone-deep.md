---
schema_version: "2.0.0"
id: "tech:clone-deep"
record_revision: 3
kind: "library"
name: "clone-deep"
aliases: []
summary: "Recursively (deep) clone JavaScript native types, like Object, Array, RegExp, Date as well as primitives."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "clone-deep", github_repo: "jonschlinkert/clone-deep"}
links:
  official_site: null
  documentation: https://github.com/jonschlinkert
  repository: "https://github.com/jonschlinkert/clone-deep"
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
  note: "Listed on the npm registry at version 4.0.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "4.0.1", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2014-10-02"}, {major: "1", status: "unknown", released_at: "2017-07-16"}, {major: "2", status: "unknown", released_at: "2017-11-17"}, {major: "3", status: "unknown", released_at: "2018-01-19"}, {major: "4", status: "current", released_at: "2018-04-10"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Recursively (deep) clone JavaScript native types, like Object, Array, RegExp, Date as well as primitives."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:superstruct
    relation: works_with
    status: conditional
    evidence_ids: ["ev-006"]
  - target_id: tech:lodash
    relation: alternative_to
    conditions: "Both deep-clone JavaScript values; lodash cloneDeep is part of a general utility library while clone-deep focuses on recursive cloning of native types."
    status: conditional
    evidence_ids: ["ev-003", "ev-007"]
  - target_id: tech:nodejs
    relation: works_with
    conditions: "clone-deep is a JavaScript library for recursively cloning native types in Node.js and browser code."
    status: verified
    evidence_ids: ["ev-003"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official jonschlinkert/clone-deep LICENSE file states the MIT license terms for the project.", source_url: "https://raw.githubusercontent.com/jonschlinkert/clone-deep/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official jonschlinkert/clone-deep release 4.0.1 confirms version 4.0.1 of clone-deep is published.", source_url: "https://github.com/jonschlinkert/clone-deep/releases/tag/4.0.1", source_tier: "tier1_official_primary", version_scope: "4.0.1", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official jonschlinkert/clone-deep README presents clone-deep as a library for recursively cloning JavaScript native types and values.", source_url: "https://raw.githubusercontent.com/jonschlinkert/clone-deep/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official jonschlinkert/clone-deep repository is the source repository for the clone-deep library."
    source_url: "https://github.com/jonschlinkert/clone-deep"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official jonschlinkert/clone-deep releases page publishes the 4.x release history for clone-deep."
    source_url: "https://github.com/jonschlinkert/clone-deep/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official jonschlinkert/clone-deep tags page lists the 4.0.1 tag for clone-deep."
    source_url: "https://github.com/jonschlinkert/clone-deep/tags"
    source_tier: "tier1_official_primary"
    version_scope: "4.0.1"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official lodash/lodash repository presents Lodash as a JavaScript utility library including deep cloning functions such as cloneDeep."
    source_url: "https://github.com/lodash/lodash"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "clone-deep"
  install_command: "npm install clone-deep"
  module_formats: ["cjs"]
maintainer:
  name: doowb
  type: unknown
---

# clone-deep

## Overview
Recursively (deep) clone JavaScript native types, like Object, Array, RegExp, Date as well as primitives.

## When to use
- You are working on a npm project and need: Recursively (deep) clone JavaScript native types, like Object, Array, RegExp, Date as well as primitives.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install clone-deep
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
- Latest stable recorded at creation: 4.0.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists clone-deep version 4.0.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/clone-deep | 2026-12-12 |
| `ev-002` | Demand evidence: 34,174,622 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/clone-deep | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
