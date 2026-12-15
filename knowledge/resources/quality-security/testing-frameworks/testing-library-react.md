---
schema_version: "2.0.0"
id: "tech:testing-library-react"
record_revision: 2
kind: "developer_tool"
name: "Testing Library React"
aliases: []
summary: "Simple and complete React DOM testing utilities that encourage good testing practices."
primary_category: "quality-security"
subcategory: "testing-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "@testing-library/react", github_repo: "testing-library/react-testing-library"}
links:
  official_site: null
  documentation: https://testing-library.com/react
  repository: "https://github.com/testing-library/react-testing-library"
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
  note: "Listed on the npm registry at version 16.3.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"16.3.3","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2018-03-19"},{"major":"1","status":"eol","released_at":"2018-03-19","snapshot_path":"knowledge/versions/tech-testing-library-react/1.md","migration_url":"https://api.github.com/repos/testing-library/react-testing-library/releases?per_page=100&page=1"},{"major":"2","status":"eol","released_at":"2018-04-06","snapshot_path":"knowledge/versions/tech-testing-library-react/2.md","migration_url":"https://api.github.com/repos/testing-library/react-testing-library/releases?per_page=100&page=1"},{"major":"3","status":"eol","released_at":"2018-05-06","snapshot_path":"knowledge/versions/tech-testing-library-react/3.md","migration_url":"https://api.github.com/repos/testing-library/react-testing-library/releases?per_page=100&page=1"},{"major":"4","status":"eol","released_at":"2018-06-19","snapshot_path":"knowledge/versions/tech-testing-library-react/4.md","migration_url":"https://api.github.com/repos/testing-library/react-testing-library/releases?per_page=100&page=1"},{"major":"5","status":"eol","released_at":"2018-08-09","snapshot_path":"knowledge/versions/tech-testing-library-react/5.md","migration_url":"https://api.github.com/repos/testing-library/react-testing-library/releases?per_page=100&page=1"},{"major":"6","status":"eol","released_at":"2019-02-24","snapshot_path":"knowledge/versions/tech-testing-library-react/6.md","migration_url":"https://api.github.com/repos/testing-library/react-testing-library/releases?per_page=100&page=1"},{"major":"7","status":"eol","released_at":"2019-04-25","snapshot_path":"knowledge/versions/tech-testing-library-react/7.md","migration_url":"https://api.github.com/repos/testing-library/react-testing-library/releases?per_page=100&page=1"},{"major":"8","status":"eol","released_at":"2019-05-30","snapshot_path":"knowledge/versions/tech-testing-library-react/8.md","migration_url":"https://registry.npmjs.org/%40testing-library%2Freact"},{"major":"9","status":"eol","released_at":"2019-08-09","snapshot_path":"knowledge/versions/tech-testing-library-react/9.md","migration_url":"https://registry.npmjs.org/%40testing-library%2Freact"},{"major":"10","status":"eol","released_at":"2020-03-12","snapshot_path":"knowledge/versions/tech-testing-library-react/10.md","migration_url":"https://registry.npmjs.org/%40testing-library%2Freact"},{"major":"11","status":"eol","released_at":"2020-09-02","snapshot_path":"knowledge/versions/tech-testing-library-react/11.md","migration_url":"https://registry.npmjs.org/%40testing-library%2Freact"},{"major":"12","status":"eol","released_at":"2021-06-23","snapshot_path":"knowledge/versions/tech-testing-library-react/12.md","migration_url":"https://registry.npmjs.org/%40testing-library%2Freact"},{"major":"13","status":"eol","released_at":"2022-03-31","snapshot_path":"knowledge/versions/tech-testing-library-react/13.md","migration_url":"https://registry.npmjs.org/%40testing-library%2Freact"},{"major":"14","status":"unknown","released_at":"2023-02-16"},{"major":"15","status":"unknown","released_at":"2024-04-10"},{"major":"16","status":"current","released_at":"2024-06-03"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Simple and complete React DOM testing utilities that encourage good testing practices."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:react
    relation: requires
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: tech:types-react
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:types-react-dom
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: tech:testing-library-dom
    relation: requires
    status: verified
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE file in the testing-library/react-testing-library repository at tag v16.3.3 states MIT terms for Testing Library React.", source_url: "https://github.com/testing-library/react-testing-library/blob/v16.3.3/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official testing-library/react-testing-library repository hosts the Testing Library React project source and release history.", source_url: "https://github.com/testing-library/react-testing-library", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official testing-library/react-testing-library repository is maintained under its testing-library owner on GitHub."
    source_url: "https://github.com/testing-library/react-testing-library"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official testing-library/react-testing-library releases page publishes the 16.x release history used for tracked majors."
    source_url: "https://github.com/testing-library/react-testing-library/releases"
    source_tier: "tier1_official_primary"
    version_scope: "16.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official testing-library/react-testing-library package.json at tag v16.3.3 lists dependency react."
    source_url: "https://github.com/testing-library/react-testing-library/blob/v16.3.3/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "16.3.3"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official testing-library/react-testing-library package.json at tag v16.3.3 lists dependency @types/react."
    source_url: "https://github.com/testing-library/react-testing-library/blob/v16.3.3/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "16.3.3"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official testing-library/react-testing-library package.json at tag v16.3.3 lists dependency @types/react-dom."
    source_url: "https://github.com/testing-library/react-testing-library/blob/v16.3.3/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "16.3.3"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official testing-library/react-testing-library package.json at tag v16.3.3 lists dependency @testing-library/dom."
    source_url: "https://github.com/testing-library/react-testing-library/blob/v16.3.3/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "16.3.3"
    observed_at: "2026-12-15"
  - id: ev-009
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/testing-library/react-testing-library). README for testing-library/react-testing-library describes “Simple and complete React DOM testing utilities that encourage…'
    source_url: https://github.com/testing-library/react-testing-library
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-010"
    claim: "Official testing-library/react-testing-library releases page publishes the 16.x release history used for tracked majors."
    source_url: "https://github.com/testing-library/react-testing-library/releases"
    source_tier: "tier1_official_primary"
    version_scope: "16.x"
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official testing-library/react-testing-library releases page publishes the 16.x release history used for tracked majors."
    source_url: "https://github.com/testing-library/react-testing-library/releases"
    source_tier: "tier1_official_primary"
    version_scope: "16.x"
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
    - yarn
  primary_workflows:
    - react_dom_component_testing
  config_files: []
  ci_integration: null
  offline_capable: true
  lsp_or_ide_support: false
---

# Testing Library React

## Overview
Simple and complete React DOM testing utilities that encourage good testing practices.

## When to use
- You are working on a npm project and need: Simple and complete React DOM testing utilities that encourage good testing practices.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @testing-library/react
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
- Latest stable recorded at creation: 16.3.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @testing-library/react version 16.3.3 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@testing-library%2freact | 2026-12-12 |
| `ev-002` | Demand evidence: 107,524,208 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@testing-library%2Freact | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
