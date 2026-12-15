---
schema_version: "2.0.0"
id: "tech:ignore"
record_revision: 2
kind: "library"
name: "ignore"
aliases: []
summary: "Ignore is a manager and filter for .gitignore rules, the one used by eslint, gitbook and many others."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "ignore", github_repo: "kaelzhang/node-ignore"}
links:
  official_site: null
  documentation: "https://github.com/kaelzhang/node-ignore/blob/HEAD/README.md"
  repository: "https://github.com/kaelzhang/node-ignore"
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
  note: "Listed on the npm registry at version 7.0.17 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"7.0.17","lts":null,"tracked_majors":[{"major":"4","status":"eol","released_at":"2018-08-13"},{"major":"5","status":"unknown","released_at":"2018-08-13"},{"major":"6","status":"unknown","released_at":"2024-09-28"},{"major":"7","status":"current","released_at":"2024-12-23"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Ignore is a manager and filter for .gitignore rules, the one used by eslint, gitbook and many others."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:eslint", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "The node-ignore README states ignore is used by eslint as the manager and filter for .gitignore rules.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:prettier", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "The node-ignore README states ignore is the .gitignore rules manager used by prettier among others.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "ignore runs in Node.js as a manager and filter for .gitignore rules.", "status": "verified", "evidence_ids": ["ev-003"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official kaelzhang/node-ignore LICENSE-MIT file provides the MIT license terms for ignore.", source_url: "https://github.com/kaelzhang/node-ignore/blob/HEAD/LICENSE-MIT", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official kaelzhang/node-ignore release tag 7.0.17 confirms version 7.0.17 of ignore.", source_url: "https://github.com/kaelzhang/node-ignore/releases/tag/7.0.17", source_tier: "tier1_official_primary", version_scope: "7.0.17", observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "works_with tie to tech:eslint documented: The node-ignore README states ignore is used by eslint as the manager and filter for .gitignore rules.", "source_url": "https://github.com/kaelzhang/node-ignore", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official repository README presents ignore as a manager and filter for .gitignore rules in Node.js."
    source_url: "https://github.com/kaelzhang/node-ignore/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official package manifest at tag 7.0.17 declares ignore version 7.0.17 under the MIT license with a types entry of index.d.ts."
    source_url: "https://github.com/kaelzhang/node-ignore/blob/7.0.17/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "7.0.17"
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/kaelzhang/node-ignore). npm registry ignore@7.0.17 (main/types/exports inspected) plus README for kaelzhang/node-ignore describing “Ignore is a manager and filter…'
    source_url: https://github.com/kaelzhang/node-ignore
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-007"
    claim: "The official repository README at tag 7.0.17 is titled ignore."
    source_url: "https://github.com/kaelzhang/node-ignore/blob/7.0.17/README.md"
    source_tier: "tier1_official_primary"
    version_scope: "7.0.17"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: kaelzhang
  type: unknown
  url: https://github.com/kaelzhang
spec:
  package_ecosystem: npm
  package_name: ignore
  install_command: npm install ignore
  module_formats:
    - cjs
  runtime_requirements: null
  tree_shakeable: null
  typescript_types: bundled
  zero_dependencies: true
---

# ignore

## Overview
Ignore is a manager and filter for .gitignore rules, the one used by eslint, gitbook and many others.

## When to use
- You are working on a npm project and need: Ignore is a manager and filter for .gitignore rules, the one used by eslint, gitbook and many others.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install ignore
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
- Latest stable recorded at creation: 7.0.17 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists ignore version 7.0.17 under license MIT (accessed 2026-12-12). | registry.npmjs.org/ignore | 2026-12-12 |
| `ev-002` | Demand evidence: 476,016,542 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/ignore | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
