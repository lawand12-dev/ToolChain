---
schema_version: "2.0.0"
id: "tech:cropperjs"
record_revision: 3
kind: "library"
name: "Cropperjs"
aliases: []
summary: "Cropper.js image cropping library for browsers."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "cropperjs", github_repo: "fengyuanchen/cropperjs"}
links:
  official_site: "https://github.com/fengyuanchen/cropperjs/tree/main/packages/cropperjs/#readme"
  documentation: https://fengyuanchen.github.io/cropperjs/
  repository: "https://github.com/fengyuanchen/cropperjs"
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
  note: "Listed on the npm registry at version 2.3.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2.3.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2015-08-25"},{"major":"1","status":"unknown","released_at":"2017-09-03"},{"major":"2","status":"current","released_at":"2025-03-01"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Cropper.js image cropping library for browsers."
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
    evidence_ids: ["ev-006"]
  - target_id: tech:react
    relation: works_with
    status: conditional
    evidence_ids: ["ev-007"]
  - target_id: tech:vue
    relation: works_with
    status: conditional
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official cropperjs LICENSE at tag v2.3.1 states MIT license terms for cropperjs 2.3.1.", source_url: "https://github.com/fengyuanchen/cropperjs/blob/v2.3.1/LICENSE", source_tier: "tier1_official_primary", version_scope: "2.3.1", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official fengyuanchen/cropperjs GitHub repository page shows 13,930 stars, demand evidence for cropperjs.", source_url: "https://github.com/fengyuanchen/cropperjs", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official cropperjs package.json at tag v2.3.1 is the package manifest for cropperjs 2.3.1.", source_url: "https://github.com/fengyuanchen/cropperjs/blob/v2.3.1/package.json", source_tier: "tier1_official_primary", version_scope: "2.3.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official fengyuanchen/cropperjs repository is the project repository for Cropperjs."
    source_url: "https://github.com/fengyuanchen/cropperjs"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official fengyuanchen/cropperjs repository contains the Cropperjs source and documentation."
    source_url: "https://github.com/fengyuanchen/cropperjs"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Cropperjs README Related projects lists the angular-cropperjs wrapper for Angular."
    source_url: "https://raw.githubusercontent.com/fengyuanchen/cropperjs/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Cropperjs README Related projects lists cropperjs-react-wrapper (compatible with v2) for React."
    source_url: "https://raw.githubusercontent.com/fengyuanchen/cropperjs/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Cropperjs README Related projects lists the vue-cropperjs wrapper for Vue."
    source_url: "https://raw.githubusercontent.com/fengyuanchen/cropperjs/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official fengyuanchen/cropperjs releases page publishes the release history used for lifecycle status of tracked majors."
    source_url: "https://github.com/fengyuanchen/cropperjs/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "cropperjs"
  install_command: "npm install cropperjs"
  module_formats: ["esm", "cjs"]
maintainer:
  name: chenfengyuan
  type: unknown
---

# Cropperjs

## Overview
Cropper.js image cropping library for browsers.

## When to use
- You are working on a npm project and need: Cropper.js image cropping library for browsers.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install cropperjs
```

## Configuration and usage
See the upstream documentation at https://github.com/fengyuanchen/cropperjs/tree/main/packages/cropperjs/#readme; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 2.3.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists cropperjs version 2.3.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/cropperjs | 2026-12-12 |
| `ev-002` | Demand evidence: 2,870,073 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/cropperjs | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
