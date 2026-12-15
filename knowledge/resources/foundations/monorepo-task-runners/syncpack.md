---
schema_version: "2.0.0"
id: "tech:syncpack"
record_revision: 2
kind: "developer_tool"
name: "syncpack"
aliases: []
summary: "Consistent dependency versions in large JavaScript Monorepos."
primary_category: "foundations"
subcategory: "monorepo-task-runners"
tags: ["open-source"]
external_ids: {npm_package: "syncpack", github_repo: "JamieMason/syncpack"}
links:
  official_site: null
  documentation: https://syncpack.dev/
  repository: "https://github.com/JamieMason/syncpack"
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
  note: "Listed on the npm registry at version 15.5.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"15.5.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2018-02-10"},{"major":"1","status":"eol","released_at":"2018-02-10","snapshot_path":"knowledge/versions/tech-syncpack/1.md","migration_url":"https://registry.npmjs.org/syncpack"},{"major":"2","status":"eol","released_at":"2018-04-29","snapshot_path":"knowledge/versions/tech-syncpack/2.md","migration_url":"https://registry.npmjs.org/syncpack"},{"major":"3","status":"eol","released_at":"2018-09-18","snapshot_path":"knowledge/versions/tech-syncpack/3.md","migration_url":"https://registry.npmjs.org/syncpack"},{"major":"4","status":"eol","released_at":"2019-01-11","snapshot_path":"knowledge/versions/tech-syncpack/4.md","migration_url":"https://registry.npmjs.org/syncpack"},{"major":"5","status":"eol","released_at":"2020-02-16","snapshot_path":"knowledge/versions/tech-syncpack/5.md","migration_url":"https://registry.npmjs.org/syncpack"},{"major":"6","status":"eol","released_at":"2022-01-01","snapshot_path":"knowledge/versions/tech-syncpack/6.md","migration_url":"https://registry.npmjs.org/syncpack"},{"major":"7","status":"eol","released_at":"2022-04-27","snapshot_path":"knowledge/versions/tech-syncpack/7.md","migration_url":"https://registry.npmjs.org/syncpack"},{"major":"8","status":"eol","released_at":"2022-05-31","snapshot_path":"knowledge/versions/tech-syncpack/8.md","migration_url":"https://registry.npmjs.org/syncpack"},{"major":"9","status":"eol","released_at":"2023-02-14","snapshot_path":"knowledge/versions/tech-syncpack/9.md","migration_url":"https://registry.npmjs.org/syncpack"},{"major":"10","status":"eol","released_at":"2023-05-28","snapshot_path":"knowledge/versions/tech-syncpack/10.md","migration_url":"https://registry.npmjs.org/syncpack"},{"major":"11","status":"eol","released_at":"2023-08-14","snapshot_path":"knowledge/versions/tech-syncpack/11.md","migration_url":"https://registry.npmjs.org/syncpack"},{"major":"12","status":"unknown","released_at":"2023-12-24"},{"major":"13","status":"unknown","released_at":"2024-08-25"},{"major":"14","status":"unknown","released_at":"2026-02-16"},{"major":"15","status":"current","released_at":"2026-05-04"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Consistent dependency versions in large JavaScript Monorepos."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:bun
    relation: integrates_with
    status: conditional
    evidence_ids: ["ev-007"]
  - target_id: tech:pnpm
    relation: integrates_with
    status: conditional
    evidence_ids: ["ev-008"]
  - target_id: "tech:lerna"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both syncpack and Lerna manage JavaScript monorepos, while syncpack focuses on keeping dependency versions consistent across packages."
    status: "conditional"
    evidence_ids: ["ev-009"]
  - target_id: "tech:npm"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "syncpack manages dependency versions across npm packages and workspaces in JavaScript monorepos."
    status: "verified"
    evidence_ids: ["ev-010"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official JamieMason/syncpack LICENSE file states the MIT license terms for syncpack.", source_url: "https://raw.githubusercontent.com/JamieMason/syncpack/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official JamieMason/syncpack README presents the syncpack project.", source_url: "https://raw.githubusercontent.com/JamieMason/syncpack/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official JamieMason/syncpack repository contains the syncpack source code and project files."
    source_url: "https://github.com/JamieMason/syncpack"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official JamieMason/syncpack releases page publishes the versioned release history for syncpack."
    source_url: "https://github.com/JamieMason/syncpack/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/JamieMason/syncpack). README for JamieMason/syncpack describes “Consistent dependency versions in large JavaScript Monorepos.” (heading: syncpack); install tokens…'
    source_url: https://github.com/JamieMason/syncpack
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-006"
    claim: "Official JamieMason/syncpack releases page lists versioned releases of syncpack."
    source_url: "https://github.com/JamieMason/syncpack/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official JamieMason/syncpack README describes migrating all or part of a repository to bun catalogs."
    source_url: "https://raw.githubusercontent.com/JamieMason/syncpack/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official JamieMason/syncpack README describes migrating all or part of a repository to pnpm catalogs."
    source_url: "https://raw.githubusercontent.com/JamieMason/syncpack/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official lerna/lerna repository presents Lerna."
    source_url: "https://github.com/lerna/lerna"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official npm/cli repository presents npm."
    source_url: "https://github.com/npm/cli"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: JamieMason
  type: unknown
  url: https://github.com/JamieMason
spec:
  interface: cli
  install_methods:
    - npm
  primary_workflows:
    - monorepo_dependency_version_consistency
    - version_fixing
  config_files: []
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# syncpack

## Overview
Consistent dependency versions in large JavaScript Monorepos.

## When to use
- You are working on a npm project and need: Consistent dependency versions in large JavaScript Monorepos.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install syncpack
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
- Latest stable recorded at creation: 15.5.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists syncpack version 15.5.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/syncpack | 2026-12-12 |
| `ev-002` | Demand evidence: 4,956,494 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/syncpack | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
