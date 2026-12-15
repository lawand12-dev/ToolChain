---
schema_version: "2.0.0"
id: "tech:superstruct"
record_revision: 3
kind: "library"
name: "Superstruct"
aliases: []
summary: "Superstruct runtime type validation and coercion library."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {npm_package: "superstruct", github_repo: "ianstormtaylor/superstruct"}
links:
  official_site: null
  documentation: https://docs.superstructjs.org
  repository: "https://github.com/ianstormtaylor/superstruct"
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
  note: "Listed on the npm registry at version 2.0.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2.0.2","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2017-11-25"},{"major":"1","status":"unknown","released_at":"2022-11-17"},{"major":"2","status":"current","released_at":"2024-07-03"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Superstruct runtime type validation and coercion library."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:typescript
    relation: works_with
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: "tech:zod"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Superstruct and Zod both validate data in TypeScript; Superstruct uses composable struct schemas while Zod uses TypeScript-first schema validation."
    status: "conditional"
    evidence_ids: ["ev-009"]
  - target_id: tech:typescript
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official ianstormtaylor/superstruct License.md file contains The MIT License text.", source_url: "https://raw.githubusercontent.com/ianstormtaylor/superstruct/HEAD/License.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official ianstormtaylor/superstruct release v2.0.2 is the superstruct 2.0.2 release recorded for this package.", source_url: "https://github.com/ianstormtaylor/superstruct/releases/tag/v2.0.2", source_tier: "tier1_official_primary", version_scope: "2.0.2", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official package.json at tag v2.0.2 sets license MIT, type module, main ./dist/index.cjs and module ./dist/index.mjs for superstruct.", source_url: "https://raw.githubusercontent.com/ianstormtaylor/superstruct/v2.0.2/package.json", source_tier: "tier1_official_primary", version_scope: "2.0.2", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official Superstruct documentation is published at docs.superstructjs.org."
    source_url: "https://docs.superstructjs.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Superstruct TypeScript guide describes using Superstruct with TypeScript guards and assertions."
    source_url: "https://docs.superstructjs.org/guides/06-using-typescript"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official ianstormtaylor/superstruct releases page lists the 2.x release history for this package."
    source_url: "https://github.com/ianstormtaylor/superstruct/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Superstruct docs state that with TypeScript, Superstruct ensures validated data has proper typings."
    source_url: "https://docs.superstructjs.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Superstruct TypeScript guide describes Superstruct as built with TypeScript and designed to integrate with its guards and assertions."
    source_url: "https://docs.superstructjs.org/guides/06-using-typescript"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official colinhacks/zod repository describes Zod as TypeScript-first schema validation with static type inference."
    source_url: "https://github.com/colinhacks/zod"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "superstruct"
  install_command: "npm install superstruct"
  module_formats: ["esm", "cjs"]
maintainer:
  name: ianstormtaylor
  type: unknown
---

# Superstruct

## Overview
Superstruct runtime type validation and coercion library.

## When to use
- You are working on a npm project and need: Superstruct runtime type validation and coercion library.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install superstruct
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
- Latest stable recorded at creation: 2.0.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists superstruct version 2.0.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/superstruct | 2026-12-12 |
| `ev-002` | Demand evidence: 9,988,628 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/superstruct | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
