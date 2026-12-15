---
schema_version: "2.0.0"
id: "tech:uppy-core"
record_revision: 3
kind: "library"
name: "Uppy Core"
aliases: []
summary: "Uppy core file uploader logic for resumable uploads."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "@uppy/core", github_repo: "transloadit/uppy"}
links:
  official_site: "https://uppy.io"
  documentation: "https://github.com/transloadit/uppy/blob/HEAD/README.md"
  repository: "https://github.com/transloadit/uppy"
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
  note: "Listed on the npm registry at version 6.3.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"6.3.2","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2018-06-28"},{"major":"1","status":"eol","released_at":"2019-04-25","snapshot_path":"knowledge/versions/tech-uppy-core/1.md","migration_url":"https://registry.npmjs.org/%40uppy%2Fcore"},{"major":"2","status":"eol","released_at":"2021-08-24","snapshot_path":"knowledge/versions/tech-uppy-core/2.md","migration_url":"https://registry.npmjs.org/%40uppy%2Fcore"},{"major":"3","status":"unknown","released_at":"2022-08-22"},{"major":"4","status":"unknown","released_at":"2024-07-10"},{"major":"5","status":"unknown","released_at":"2025-08-22"},{"major":"6","status":"current","released_at":"2026-08-26"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Uppy core file uploader logic for resumable uploads."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:classnames
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:lodash
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:nanoid
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:p-queue
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:p-retry
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:preact
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:type-fest
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official transloadit/uppy LICENSE file presents the license terms for Uppy Core.", source_url: "https://github.com/transloadit/uppy/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official transloadit/uppy README describes Uppy Core and its usage.", source_url: "https://github.com/transloadit/uppy/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official transloadit/uppy release @uppy/core@6.3.2 confirms version 6.3.2 of Uppy Core.", source_url: "https://github.com/transloadit/uppy/releases/tag/@uppy/core@6.3.2", source_tier: "tier1_official_primary", version_scope: "6.3.2", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official transloadit/uppy repository presents the source code and project information for Uppy Core."
    source_url: "https://github.com/transloadit/uppy"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official transloadit/uppy packages/@uppy/core/package.json manifest lists classnames as a dependency, supporting the requires relationship with tech:classnames."
    source_url: "https://github.com/transloadit/uppy/blob/HEAD/packages/@uppy/core/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official transloadit/uppy packages/@uppy/core/package.json manifest lists lodash as a dependency, supporting the requires relationship with tech:lodash."
    source_url: "https://github.com/transloadit/uppy/blob/HEAD/packages/@uppy/core/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official transloadit/uppy packages/@uppy/core/package.json manifest lists nanoid as a dependency, supporting the requires relationship with tech:nanoid."
    source_url: "https://github.com/transloadit/uppy/blob/HEAD/packages/@uppy/core/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official transloadit/uppy packages/@uppy/core/package.json manifest lists p-queue as a dependency, supporting the requires relationship with tech:p-queue."
    source_url: "https://github.com/transloadit/uppy/blob/HEAD/packages/@uppy/core/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official transloadit/uppy packages/@uppy/core/package.json manifest lists p-retry as a dependency, supporting the requires relationship with tech:p-retry."
    source_url: "https://github.com/transloadit/uppy/blob/HEAD/packages/@uppy/core/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official transloadit/uppy packages/@uppy/core/package.json manifest lists preact as a dependency, supporting the requires relationship with tech:preact."
    source_url: "https://github.com/transloadit/uppy/blob/HEAD/packages/@uppy/core/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official transloadit/uppy packages/@uppy/core/package.json manifest lists type-fest as a dependency, supporting the requires relationship with tech:type-fest."
    source_url: "https://github.com/transloadit/uppy/blob/HEAD/packages/@uppy/core/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official transloadit/uppy releases page lists versioned Uppy Core releases across its history."
    source_url: "https://github.com/transloadit/uppy/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@uppy/core"
  install_command: "npm install @uppy/core"
  module_formats: ["esm"]
maintainer:
  name: kvz
  type: unknown
---

# Uppy Core

## Overview
Uppy core file uploader logic for resumable uploads.

## When to use
- You are working on a npm project and need: Uppy core file uploader logic for resumable uploads.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @uppy/core
```

## Configuration and usage
See the upstream documentation at https://uppy.io; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 6.3.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @uppy/core version 6.3.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@uppy%2fcore | 2026-12-12 |
| `ev-002` | Demand evidence: 2,232,662 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@uppy/core | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
