---
schema_version: "2.0.0"
id: "tech:p-map"
record_revision: 3
kind: "library"
name: "p-map"
aliases: []
summary: p-map maps over promises concurrently, useful when you need to run promise-returning and async functions multiple times with different inputs concurrently.
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "p-map", github_repo: "sindresorhus/p-map"}
links:
  official_site: null
  documentation: "https://github.com/sindresorhus/p-map/blob/HEAD/readme.md"
  repository: "https://github.com/sindresorhus/p-map"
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
  note: "Listed on the npm registry at version 7.1.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"7.1.2","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2016-10-21"},{"major":"2","status":"eol","released_at":"2018-09-17","snapshot_path":"knowledge/versions/tech-p-map/2.md","migration_url":"https://registry.npmjs.org/p-map"},{"major":"3","status":"eol","released_at":"2019-07-13","snapshot_path":"knowledge/versions/tech-p-map/3.md","migration_url":"https://registry.npmjs.org/p-map"},{"major":"4","status":"eol","released_at":"2020-03-05","snapshot_path":"knowledge/versions/tech-p-map/4.md","migration_url":"https://registry.npmjs.org/p-map"},{"major":"5","status":"eol","released_at":"2021-04-17","snapshot_path":"knowledge/versions/tech-p-map/5.md","migration_url":"https://registry.npmjs.org/p-map"},{"major":"6","status":"unknown","released_at":"2023-04-22"},{"major":"7","status":"current","released_at":"2023-12-05"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Map over promises concurrently."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:ava
    relation: works_with
    status: conditional
    evidence_ids: ["ev-007"]
  - target_id: tech:docusaurus
    relation: works_with
    status: conditional
    evidence_ids: ["ev-008"]
  - target_id: "tech:p-queue"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "p-map and p-queue both control promise concurrency; p-map maps over input items while p-queue runs queued tasks."
    status: "conditional"
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official sindresorhus/p-map package.json manifest at HEAD lists MIT as the license for p-map.", source_url: "https://raw.githubusercontent.com/sindresorhus/p-map/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official sindresorhus/p-map release v7.1.2 confirms p-map version 7.1.2.", source_url: "https://github.com/sindresorhus/p-map/releases/tag/v7.1.2", source_tier: "tier1_official_primary", version_scope: "7.1.2", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official sindresorhus/p-map package.json manifest at HEAD identifies the p-map package.", source_url: "https://raw.githubusercontent.com/sindresorhus/p-map/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official sindresorhus/p-map repository is published under the sindresorhus GitHub account and hosts the p-map source."
    source_url: "https://github.com/sindresorhus/p-map"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official sindresorhus/p-map releases page lists versioned p-map releases with their publication history."
    source_url: "https://github.com/sindresorhus/p-map/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/sindresorhus/p-map). README (repository page excerpt): ''Map over promises concurrently'' and ''Useful when you need to run promise-returning & async functions multiple tim…'
    source_url: https://github.com/sindresorhus/p-map
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-007"
    claim: "Official sindresorhus/p-map README describes p-map as mapping over promises concurrently."
    source_url: "https://raw.githubusercontent.com/sindresorhus/p-map/HEAD/readme.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official sindresorhus/p-map release v7.1.2 confirms p-map version 7.1.2."
    source_url: "https://github.com/sindresorhus/p-map/releases/tag/v7.1.2"
    source_tier: "tier1_official_primary"
    version_scope: "7.1.2"
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official sindresorhus/p-queue README describes p-queue as a promise queue with concurrency control."
    source_url: "https://github.com/sindresorhus/p-queue/blob/HEAD/readme.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "p-map"
  install_command: "npm install p-map"
  module_formats: ["esm"]
maintainer:
  name: sindresorhus
  type: unknown
---

# p-map

## Overview
Map over promises concurrently.

## When to use
- You are working on a npm project and need: Map over promises concurrently.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install p-map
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
- Latest stable recorded at creation: 7.1.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists p-map version 7.1.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/p-map | 2026-12-12 |
| `ev-002` | Demand evidence: 107,265,920 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/p-map | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
