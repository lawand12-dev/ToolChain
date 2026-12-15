---
schema_version: "2.0.0"
id: "tech:class-transformer"
record_revision: 3
kind: "library"
name: "Class Transformer"
aliases: []
summary: "ClassTransformer transforming plain objects to class instances."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {npm_package: "class-transformer", github_repo: "typestack/class-transformer"}
links:
  official_site: null
  documentation: "https://github.com/typestack/class-transformer/blob/HEAD/README.md"
  repository: "https://github.com/typestack/class-transformer"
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
  note: "Listed on the npm registry at version 0.5.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.5.1", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2016-07-28"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: ClassTransformer transforming plain objects to class instances."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:angular
    relation: works_with
    status: conditional
    evidence_ids: ["ev-005"]
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Class-transformer transforms plain objects to class instances in TypeScript applications."
    status: "verified"
    evidence_ids: ["ev-005"]
  - target_id: "tech:class-validator"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Class-transformer transforms plain objects to class instances, commonly paired with class-validator in TypeScript applications."
    status: "verified"
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official typestack/class-transformer LICENSE file is the MIT license text for class-transformer.", source_url: "https://github.com/typestack/class-transformer/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official typestack/class-transformer release tag v0.5.1 confirms version 0.5.1 of class-transformer.", source_url: "https://github.com/typestack/class-transformer/releases/tag/v0.5.1", source_tier: "tier1_official_primary", version_scope: "0.5.1", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official package manifest at tag v0.5.1 declares main entry ./cjs/index.js and module entry ./esm5/index.js.", source_url: "https://github.com/typestack/class-transformer/blob/v0.5.1/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official package manifest at tag v0.5.1 declares class-transformer version 0.5.1 under the MIT license."
    source_url: "https://github.com/typestack/class-transformer/blob/v0.5.1/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "0.5.1"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official repository README states class-transformer allows transforming a plain object to an instance of a class and vice versa."
    source_url: "https://github.com/typestack/class-transformer/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "class-transformer"
  install_command: "npm install class-transformer"
  module_formats: ["esm", "cjs"]
maintainer:
  name: nonameprovided
  type: unknown
---

# Class Transformer

## Overview
ClassTransformer transforming plain objects to class instances.

## When to use
- You are working on a npm project and need: ClassTransformer transforming plain objects to class instances.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install class-transformer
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
- Latest stable recorded at creation: 0.5.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists class-transformer version 0.5.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/class-transformer | 2026-12-12 |
| `ev-002` | Demand evidence: 19,894,107 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/class-transformer | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
