---
schema_version: "2.0.0"
id: "tech:p-retry"
record_revision: 3
kind: "library"
name: "p-retry"
aliases: []
summary: "Retry a promise-returning or async function."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "p-retry", github_repo: "sindresorhus/p-retry"}
links:
  official_site: null
  documentation: "https://github.com/sindresorhus/p-retry/blob/HEAD/readme.md"
  repository: "https://github.com/sindresorhus/p-retry"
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
  note: "Listed on the npm registry at version 9.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"9.0.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2016-10-21"},{"major":"2","status":"eol","released_at":"2018-04-26","snapshot_path":"knowledge/versions/tech-p-retry/2.md","migration_url":"https://registry.npmjs.org/p-retry"},{"major":"3","status":"eol","released_at":"2018-12-12","snapshot_path":"knowledge/versions/tech-p-retry/3.md","migration_url":"https://registry.npmjs.org/p-retry"},{"major":"4","status":"eol","released_at":"2019-03-11","snapshot_path":"knowledge/versions/tech-p-retry/4.md","migration_url":"https://registry.npmjs.org/p-retry"},{"major":"5","status":"eol","released_at":"2021-11-03","snapshot_path":"knowledge/versions/tech-p-retry/5.md","migration_url":"https://registry.npmjs.org/p-retry"},{"major":"6","status":"unknown","released_at":"2023-08-24"},{"major":"7","status":"unknown","released_at":"2025-08-21"},{"major":"8","status":"unknown","released_at":"2026-03-26"},{"major":"9","status":"current","released_at":"2026-11-02"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Retry a promise-returning or async function."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:uppy-core
    relation: works_with
    status: conditional
    evidence_ids: ["ev-006"]
  - target_id: tech:webpack-dev-server
    relation: works_with
    status: conditional
    evidence_ids: ["ev-007"]
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "p-retry is a Node runtime package for retrying promise-returning and async functions."
    status: "conditional"
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official sindresorhus/p-retry package.json manifest at HEAD lists MIT as the license for p-retry.", source_url: "https://raw.githubusercontent.com/sindresorhus/p-retry/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official sindresorhus/p-retry release v9.0.0 confirms p-retry version 9.0.0.", source_url: "https://github.com/sindresorhus/p-retry/releases/tag/v9.0.0", source_tier: "tier1_official_primary", version_scope: "9.0.0", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official sindresorhus/p-retry package.json manifest at HEAD identifies the p-retry package.", source_url: "https://raw.githubusercontent.com/sindresorhus/p-retry/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official sindresorhus/p-retry repository is published under the sindresorhus GitHub account and hosts the p-retry source."
    source_url: "https://github.com/sindresorhus/p-retry"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official sindresorhus/p-retry releases page lists versioned p-retry releases with their publication history."
    source_url: "https://github.com/sindresorhus/p-retry/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official sindresorhus/p-retry README describes p-retry as retrying a promise-returning or async function."
    source_url: "https://raw.githubusercontent.com/sindresorhus/p-retry/HEAD/readme.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official sindresorhus/p-retry release v9.0.0 confirms p-retry version 9.0.0."
    source_url: "https://github.com/sindresorhus/p-retry/releases/tag/v9.0.0"
    source_tier: "tier1_official_primary"
    version_scope: "9.0.0"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Node.js site describes Node.js as a cross-platform JavaScript runtime."
    source_url: "https://nodejs.org/en/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "p-retry"
  install_command: "npm install p-retry"
  module_formats: ["esm"]
maintainer:
  name: sindresorhus
  type: unknown
---

# p-retry

## Overview
Retry a promise-returning or async function.

## When to use
- You are working on a npm project and need: Retry a promise-returning or async function.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install p-retry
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
- Latest stable recorded at creation: 9.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists p-retry version 9.0.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/p-retry | 2026-12-12 |
| `ev-002` | Demand evidence: 87,175,381 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/p-retry | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
