---
schema_version: "2.0.0"
id: "tech:espree"
record_revision: 3
kind: "library"
name: "espree"
aliases: []
summary: "An Esprima-compatible JavaScript parser built on Acorn."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "espree", github_repo: "eslint/js"}
links:
  official_site: null
  documentation: https://github.com/eslint/js/blob/main/packages/espree/README.md
  repository: "https://github.com/eslint/js"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD-2-Clause", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD-2-Clause licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 11.2.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"11.2.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2014-12-06"},{"major":"2","status":"eol","released_at":"2015-04-04","snapshot_path":"knowledge/versions/tech-espree/2.md","migration_url":"https://registry.npmjs.org/espree"},{"major":"3","status":"eol","released_at":"2016-01-20","snapshot_path":"knowledge/versions/tech-espree/3.md","migration_url":"https://registry.npmjs.org/espree"},{"major":"4","status":"eol","released_at":"2018-06-21","snapshot_path":"knowledge/versions/tech-espree/4.md","migration_url":"https://registry.npmjs.org/espree"},{"major":"5","status":"eol","released_at":"2018-12-05","snapshot_path":"knowledge/versions/tech-espree/5.md","migration_url":"https://registry.npmjs.org/espree"},{"major":"6","status":"eol","released_at":"2019-06-22","snapshot_path":"knowledge/versions/tech-espree/6.md","migration_url":"https://registry.npmjs.org/espree"},{"major":"7","status":"eol","released_at":"2020-05-07","snapshot_path":"knowledge/versions/tech-espree/7.md","migration_url":"https://registry.npmjs.org/espree"},{"major":"8","status":"eol","released_at":"2021-06-30","snapshot_path":"knowledge/versions/tech-espree/8.md","migration_url":"https://registry.npmjs.org/espree"},{"major":"9","status":"eol","released_at":"2021-09-10","snapshot_path":"knowledge/versions/tech-espree/9.md","migration_url":"https://registry.npmjs.org/espree"},{"major":"10","status":"unknown","released_at":"2024-01-26"},{"major":"11","status":"current","released_at":"2025-11-10"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: An Esprima-compatible JavaScript parser built on Acorn."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-2-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:acorn", "relation": "requires", "source_version_range": null, "target_version_range": null, "conditions": "Espree's documentation states espree is now built on top of Acorn.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:eslint", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Espree's FAQ explains ESLint relies on Esprima-compatible tokens and comment attachment that espree provides.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {target_id: "tech:esprima", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "Espree and Esprima are both ECMAScript parsers; espree is Esprima-compatible and built on Acorn.", status: "conditional", evidence_ids: ["ev-003", "ev-007"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official eslint/js packages/espree LICENSE file states the BSD 2-Clause License for espree.", source_url: "https://github.com/eslint/js/blob/main/packages/espree/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official espree package page describes espree as an Esprima-compatible JavaScript parser built on Acorn.", source_url: "https://github.com/eslint/js/tree/main/packages/espree", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "requires tie to tech:acorn documented: Espree's documentation states espree is now built on top of Acorn.", "source_url": "https://github.com/eslint/js/tree/main/packages/espree", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official espree package.json defines the espree npm package in the eslint/js monorepo.", source_url: "https://github.com/eslint/js/blob/main/packages/espree/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official eslint/js repository hosts the espree package under packages/espree."
    source_url: "https://github.com/eslint/js/tree/main/packages/espree"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official eslint/js releases page publishes the eslint/js monorepo release history."
    source_url: "https://github.com/eslint/js/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Esprima site presents Esprima as an ECMAScript parser."
    source_url: "https://esprima.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "espree"
  install_command: "npm install espree"
  module_formats: ["esm", "cjs"]
maintainer:
  name: openjsfoundation
  type: unknown
---

# espree

## Overview
An Esprima-compatible JavaScript parser built on Acorn.

## When to use
- You are working on a npm project and need: An Esprima-compatible JavaScript parser built on Acorn.

## When to avoid
- Your license policy cannot accept BSD-2-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install espree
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
- Latest stable recorded at creation: 11.2.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists espree version 11.2.0 under license BSD-2-Clause (accessed 2026-12-12). | registry.npmjs.org/espree | 2026-12-12 |
| `ev-002` | Demand evidence: 240,284,546 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/espree | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
