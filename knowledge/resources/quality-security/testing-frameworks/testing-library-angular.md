---
schema_version: "2.0.0"
id: "tech:testing-library-angular"
record_revision: 2
kind: "developer_tool"
name: "@testing-library/angular"
aliases: []
summary: "Test your Angular components with the dom-testing-library."
primary_category: "quality-security"
subcategory: "testing-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "@testing-library/angular", github_repo: "testing-library/angular-testing-library"}
links:
  official_site: null
  documentation: https://testing-library.com/angular
  repository: "https://github.com/testing-library/angular-testing-library"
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
  note: "Listed on the npm registry at version 19.7.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"19.7.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2018-07-28"},{"major":"2","status":"eol","released_at":"2018-10-20","snapshot_path":"knowledge/versions/tech-testing-library-angular/2.md","migration_url":"https://api.github.com/repos/testing-library/angular-testing-library/releases?per_page=100&page=1"},{"major":"3","status":"eol","released_at":"2018-11-02","snapshot_path":"knowledge/versions/tech-testing-library-angular/3.md","migration_url":"https://api.github.com/repos/testing-library/angular-testing-library/releases?per_page=100&page=1"},{"major":"4","status":"eol","released_at":"2019-05-05","snapshot_path":"knowledge/versions/tech-testing-library-angular/4.md","migration_url":"https://api.github.com/repos/testing-library/angular-testing-library/releases?per_page=100&page=1"},{"major":"5","status":"eol","released_at":"2019-05-29","snapshot_path":"knowledge/versions/tech-testing-library-angular/5.md","migration_url":"https://api.github.com/repos/testing-library/angular-testing-library/releases?per_page=100&page=1"},{"major":"6","status":"eol","released_at":"2019-05-31","snapshot_path":"knowledge/versions/tech-testing-library-angular/6.md","migration_url":"https://registry.npmjs.org/%40testing-library%2Fangular"},{"major":"7","status":"eol","released_at":"2019-06-17","snapshot_path":"knowledge/versions/tech-testing-library-angular/7.md","migration_url":"https://registry.npmjs.org/%40testing-library%2Fangular"},{"major":"8","status":"eol","released_at":"2019-09-18","snapshot_path":"knowledge/versions/tech-testing-library-angular/8.md","migration_url":"https://registry.npmjs.org/%40testing-library%2Fangular"},{"major":"9","status":"eol","released_at":"2020-03-24","snapshot_path":"knowledge/versions/tech-testing-library-angular/9.md","migration_url":"https://registry.npmjs.org/%40testing-library%2Fangular"},{"major":"10","status":"eol","released_at":"2020-06-28","snapshot_path":"knowledge/versions/tech-testing-library-angular/10.md","migration_url":"https://registry.npmjs.org/%40testing-library%2Fangular"},{"major":"11","status":"eol","released_at":"2021-12-03","snapshot_path":"knowledge/versions/tech-testing-library-angular/11.md","migration_url":"https://registry.npmjs.org/%40testing-library%2Fangular"},{"major":"12","status":"eol","released_at":"2022-06-09","snapshot_path":"knowledge/versions/tech-testing-library-angular/12.md","migration_url":"https://registry.npmjs.org/%40testing-library%2Fangular"},{"major":"13","status":"eol","released_at":"2022-12-14","snapshot_path":"knowledge/versions/tech-testing-library-angular/13.md","migration_url":"https://registry.npmjs.org/%40testing-library%2Fangular"},{"major":"14","status":"eol","released_at":"2023-05-01","snapshot_path":"knowledge/versions/tech-testing-library-angular/14.md","migration_url":"https://registry.npmjs.org/%40testing-library%2Fangular"},{"major":"15","status":"unknown","released_at":"2023-11-28"},{"major":"16","status":"unknown","released_at":"2024-04-18"},{"major":"17","status":"unknown","released_at":"2024-07-02"},{"major":"18","status":"unknown","released_at":"2025-08-07"},{"major":"19","status":"current","released_at":"2026-01-05"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Test your Angular components with the dom-testing-library."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:tslib
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: "tech:angular"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "@testing-library/angular tests Angular components with dom-testing-library, per its package manifest."
    status: "verified"
    evidence_ids: ["ev-004"]
  - target_id: "tech:testing-library-dom"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "@testing-library/angular is described in its manifest as testing Angular components with the dom-testing-library."
    status: "verified"
    evidence_ids: ["ev-004"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official testing-library/angular-testing-library release v19.7.0 confirms latest stable version 19.7.0.", source_url: "https://github.com/testing-library/angular-testing-library/releases/tag/v19.7.0", source_tier: "tier1_official_primary", version_scope: "19.7.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official testing-library/angular-testing-library LICENSE states MIT License terms.", source_url: "https://raw.githubusercontent.com/testing-library/angular-testing-library/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official README describes @testing-library/angular as simple and complete Angular testing utilities that encourage good testing practices."
    source_url: "https://raw.githubusercontent.com/testing-library/angular-testing-library/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official projects/testing-library/package.json at HEAD lists @testing-library/angular described as testing Angular components with dom-testing-library, with dependency tslib ^2.3.1."
    source_url: "https://raw.githubusercontent.com/testing-library/angular-testing-library/HEAD/projects/testing-library/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official testing-library/angular-testing-library repository contains the @testing-library/angular source code."
    source_url: "https://github.com/testing-library/angular-testing-library"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/testing-library/angular-testing-library). README for testing-library/angular-testing-library describes “Test your Angular components with the dom-testing-library.”…'
    source_url: https://github.com/testing-library/angular-testing-library
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-007"
    claim: "Official testing-library/angular-testing-library releases page publishes the 19.x release history."
    source_url: "https://github.com/testing-library/angular-testing-library/releases"
    source_tier: "tier1_official_primary"
    version_scope: "19.x"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official documentation for @testing-library/angular is published at https://testing-library.com/angular."
    source_url: "https://testing-library.com/angular"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: testing-library
  type: company
  url: https://github.com/testing-library
spec:
  interface: cli
  install_methods:
    - npm
  primary_workflows:
    - angular_component_testing
  config_files: []
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# @testing-library/angular

## Overview
Test your Angular components with the dom-testing-library.

## When to use
- You are working on a npm project and need: Test your Angular components with the dom-testing-library.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @testing-library/angular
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
- Latest stable recorded at creation: 19.7.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @testing-library/angular version 19.7.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@testing-library%2fangular | 2026-12-12 |
| `ev-002` | Demand evidence: 420,935 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@testing-library%2Fangular | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
