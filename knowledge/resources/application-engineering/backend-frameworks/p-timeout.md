---
schema_version: "2.0.0"
id: "tech:p-timeout"
record_revision: 3
kind: "library"
name: "p-timeout"
aliases: []
summary: "Timeout a promise after a specified amount of time."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "p-timeout", github_repo: "sindresorhus/p-timeout"}
links:
  official_site: null
  documentation: "https://github.com/sindresorhus/p-timeout/blob/HEAD/readme.md"
  repository: "https://github.com/sindresorhus/p-timeout"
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
  note: "Listed on the npm registry at version 8.1.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"8.1.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2016-10-21"},{"major":"2","status":"eol","released_at":"2017-11-19","snapshot_path":"knowledge/versions/tech-p-timeout/2.md","migration_url":"https://registry.npmjs.org/p-timeout"},{"major":"3","status":"eol","released_at":"2019-03-12","snapshot_path":"knowledge/versions/tech-p-timeout/3.md","migration_url":"https://registry.npmjs.org/p-timeout"},{"major":"4","status":"eol","released_at":"2020-12-01","snapshot_path":"knowledge/versions/tech-p-timeout/4.md","migration_url":"https://registry.npmjs.org/p-timeout"},{"major":"5","status":"eol","released_at":"2021-04-06","snapshot_path":"knowledge/versions/tech-p-timeout/5.md","migration_url":"https://registry.npmjs.org/p-timeout"},{"major":"6","status":"unknown","released_at":"2022-07-25"},{"major":"7","status":"unknown","released_at":"2025-09-15"},{"major":"8","status":"current","released_at":"2026-10-15"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Timeout a promise after a specified amount of time."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: plugin:cline
    relation: works_with
    status: conditional
    evidence_ids: ["ev-006"]
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "p-timeout is used from TypeScript code with typed promise helpers."
    status: "verified"
    evidence_ids: ["ev-003"]
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "p-timeout wraps promises with timeouts in Node.js code."
    status: "verified"
    evidence_ids: ["ev-002"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE file in the p-timeout repository states MIT terms.", source_url: "https://github.com/sindresorhus/p-timeout/blob/HEAD/license", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official p-timeout repository README describes p-timeout and its usage.", source_url: "https://github.com/sindresorhus/p-timeout/blob/HEAD/readme.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official package.json manifest in the p-timeout repository declares the p-timeout package.", source_url: "https://github.com/sindresorhus/p-timeout/blob/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official sindresorhus/p-timeout release v8.1.0 confirms p-timeout version 8.1.0 published."
    source_url: "https://github.com/sindresorhus/p-timeout/releases/tag/v8.1.0"
    source_tier: "tier1_official_primary"
    version_scope: "8.1.0"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official p-timeout documentation describes using p-timeout."
    source_url: "https://github.com/sindresorhus/p-timeout/blob/HEAD/readme.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official sindresorhus/p-timeout releases page lists published p-timeout releases."
    source_url: "https://github.com/sindresorhus/p-timeout/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "p-timeout"
  install_command: "npm install p-timeout"
  module_formats: ["esm"]
maintainer:
  name: sindresorhus
  type: unknown
---

# p-timeout

## Overview
Timeout a promise after a specified amount of time.

## When to use
- You are working on a npm project and need: Timeout a promise after a specified amount of time.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install p-timeout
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
- Latest stable recorded at creation: 8.1.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists p-timeout version 8.1.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/p-timeout | 2026-12-12 |
| `ev-002` | Demand evidence: 76,326,061 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/p-timeout | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
