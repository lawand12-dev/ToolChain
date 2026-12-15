---
schema_version: "2.0.0"
id: "tech:scalar-api-reference"
record_revision: 3
kind: "library"
name: "Scalar API Reference"
aliases: []
summary: "Generate beautiful API references from OpenAPI documents."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {npm_package: "@scalar/api-reference", github_repo: "scalar/scalar"}
links:
  official_site: null
  documentation: "https://scalar.com/products/api-references/getting-started"
  repository: "https://github.com/scalar/scalar"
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
  note: "Listed on the npm registry at version 1.88.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.88.0", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2023-08-16"}, {major: "1", status: "current", released_at: "2023-11-02"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Generate beautiful API references from OpenAPI documents."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:fuse-js
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:nanoid
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:vue
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:yaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official scalar/scalar LICENSE file states MIT license terms.", source_url: "https://raw.githubusercontent.com/scalar/scalar/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "1.88.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official scalar/scalar repository contains the @scalar/api-reference package source under packages/api-reference.", source_url: "https://github.com/scalar/scalar/tree/main/packages/api-reference", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official scalar/scalar packages/api-reference/package.json lists version 1.88.0 and declares type module.", source_url: "https://raw.githubusercontent.com/scalar/scalar/HEAD/packages/api-reference/package.json", source_tier: "tier1_official_primary", version_scope: "1.88.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official scalar/scalar repository is the source repository for the @scalar/api-reference package."
    source_url: "https://github.com/scalar/scalar"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official scalar/scalar packages/api-reference/package.json lists fuse.js catalog:* as a dependency."
    source_url: "https://raw.githubusercontent.com/scalar/scalar/HEAD/packages/api-reference/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "1.88.0"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official scalar/scalar packages/api-reference/package.json lists nanoid catalog:* as a dependency."
    source_url: "https://raw.githubusercontent.com/scalar/scalar/HEAD/packages/api-reference/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "1.88.0"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official scalar/scalar packages/api-reference/package.json lists vue catalog:* as a dependency."
    source_url: "https://raw.githubusercontent.com/scalar/scalar/HEAD/packages/api-reference/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "1.88.0"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official scalar/scalar packages/api-reference/package.json lists yaml catalog:* as a dependency."
    source_url: "https://raw.githubusercontent.com/scalar/scalar/HEAD/packages/api-reference/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "1.88.0"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@scalar/api-reference"
  install_command: "npm install @scalar/api-reference"
  module_formats: ["esm"]
maintainer:
  name: cameronrohani
  type: unknown
---

# Scalar API Reference

## Overview
Generate beautiful API references from OpenAPI documents.

## When to use
- You are working on a npm project and need: Generate beautiful API references from OpenAPI documents.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @scalar/api-reference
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
- Latest stable recorded at creation: 1.88.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @scalar/api-reference version 1.88.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@scalar%2fapi-reference | 2026-12-12 |
| `ev-002` | Demand evidence: 2,779,029 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@scalar%2Fapi-reference | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
