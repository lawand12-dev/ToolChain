---
schema_version: "2.0.0"
id: "tech:class-validator"
record_revision: 5
kind: "library"
name: "class-validator"
aliases: []
summary: "Decorator-based validation for classes and objects, commonly paired with class-transformer."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: [open-source]
external_ids: {npm_package: "class-validator", github_repo: "typestack/class-validator"}
links:
  official_site: null
  documentation: "https://github.com/typestack/class-validator/blob/HEAD/README.md"
  repository: "https://github.com/typestack/class-validator"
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
  note: "Listed on the npm registry at version 0.15.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.15.1", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2016-04-18"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Decorator-based validation for classes and objects, commonly paired with class-transformer."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "class-validator states it works on both browser and node.js platforms for decorator-based validation.", "status": "verified", "evidence_ids": ["ev-003"]}
  - target_id: tech:libphonenumber-js
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:validator
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official typestack/class-validator package.json lists class-validator version 0.15.1 under the MIT license.", source_url: "https://github.com/typestack/class-validator/blob/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: "0.15.1", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official class-validator README describes decorator and non-decorator based validation working on browser and Node.js platforms.", source_url: "https://github.com/typestack/class-validator/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "works_with tie to tech:nodejs documented: class-validator states it works on both browser and node.js platforms for decorator-based validation.", "source_url": "https://github.com/typestack/class-validator", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official typestack/class-validator package.json defines CJS and ESM entry points for class-validator through its main ./cjs/index.js and module ./esm5/index.js fields.", source_url: "https://github.com/typestack/class-validator/blob/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: "0.15.1", observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official typestack/class-validator repository contains the class-validator source and documentation."
    source_url: "https://github.com/typestack/class-validator"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official typestack/class-validator package.json lists libphonenumber-js ^1.11.1 as a dependency of class-validator."
    source_url: "https://github.com/typestack/class-validator/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official typestack/class-validator package.json lists validator ^13.15.22 as a dependency of class-validator."
    source_url: "https://github.com/typestack/class-validator/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "class-validator"
  install_command: "npm install class-validator"
  module_formats: ["esm", "cjs"]
maintainer:
  name: nonameprovided
  type: unknown
---

# class-validator

## Overview
Decorator-based validation for classes and objects, commonly paired with class-transformer.

## When to use
- You are working on a npm project and need: Decorator-based validation for classes and objects, commonly paired with class-transformer.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install class-validator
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
- Latest stable recorded at creation: 0.15.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists class-validator version 0.15.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/class-validator | 2026-12-12 |
| `ev-002` | Demand evidence: 19,657,630 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/class-validator | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
