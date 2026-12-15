---
schema_version: "2.0.0"
id: "tech:lint-staged"
record_revision: 2
kind: "developer_tool"
name: "lint-staged"
aliases: []
summary: "Run linters against staged git files before committing, improving feedback speed."
primary_category: "developer-tools"
subcategory: "git-code-review"
tags: [open-source]
external_ids: {npm_package: "lint-staged", github_repo: "lint-staged/lint-staged"}
links:
  official_site: null
  documentation: https://www.npmjs.com/package/lint-staged
  repository: "https://github.com/lint-staged/lint-staged"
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
  note: "Listed on the npm registry at version 17.7.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"17.7.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2016-05-02"},{"major":"1","status":"eol","released_at":"2016-06-07","snapshot_path":"knowledge/versions/tech-lint-staged/1.md","migration_url":"https://registry.npmjs.org/lint-staged"},{"major":"2","status":"eol","released_at":"2016-07-08","snapshot_path":"knowledge/versions/tech-lint-staged/2.md","migration_url":"https://registry.npmjs.org/lint-staged"},{"major":"3","status":"eol","released_at":"2016-09-08","snapshot_path":"knowledge/versions/tech-lint-staged/3.md","migration_url":"https://registry.npmjs.org/lint-staged"},{"major":"4","status":"eol","released_at":"2017-06-18","snapshot_path":"knowledge/versions/tech-lint-staged/4.md","migration_url":"https://registry.npmjs.org/lint-staged"},{"major":"5","status":"eol","released_at":"2017-11-11","snapshot_path":"knowledge/versions/tech-lint-staged/5.md","migration_url":"https://registry.npmjs.org/lint-staged"},{"major":"6","status":"eol","released_at":"2017-12-01","snapshot_path":"knowledge/versions/tech-lint-staged/6.md","migration_url":"https://registry.npmjs.org/lint-staged"},{"major":"7","status":"eol","released_at":"2018-02-21","snapshot_path":"knowledge/versions/tech-lint-staged/7.md","migration_url":"https://registry.npmjs.org/lint-staged"},{"major":"8","status":"eol","released_at":"2018-10-29","snapshot_path":"knowledge/versions/tech-lint-staged/8.md","migration_url":"https://registry.npmjs.org/lint-staged"},{"major":"9","status":"eol","released_at":"2019-07-01","snapshot_path":"knowledge/versions/tech-lint-staged/9.md","migration_url":"https://registry.npmjs.org/lint-staged"},{"major":"10","status":"eol","released_at":"2020-01-19","snapshot_path":"knowledge/versions/tech-lint-staged/10.md","migration_url":"https://registry.npmjs.org/lint-staged"},{"major":"11","status":"eol","released_at":"2021-05-07","snapshot_path":"knowledge/versions/tech-lint-staged/11.md","migration_url":"https://registry.npmjs.org/lint-staged"},{"major":"12","status":"eol","released_at":"2021-11-13","snapshot_path":"knowledge/versions/tech-lint-staged/12.md","migration_url":"https://registry.npmjs.org/lint-staged"},{"major":"13","status":"eol","released_at":"2022-06-01","snapshot_path":"knowledge/versions/tech-lint-staged/13.md","migration_url":"https://registry.npmjs.org/lint-staged"},{"major":"14","status":"eol","released_at":"2023-08-13","snapshot_path":"knowledge/versions/tech-lint-staged/14.md","migration_url":"https://registry.npmjs.org/lint-staged"},{"major":"15","status":"unknown","released_at":"2023-10-14"},{"major":"16","status":"unknown","released_at":"2025-05-10"},{"major":"17","status":"current","released_at":"2026-05-06"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Run linters against staged git files before committing, improving feedback speed."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:picomatch
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:husky
    relation: works_with
    conditions: "lint-staged runs linters on staged Git files, commonly triggered from a Husky pre-commit hook."
    status: verified
    evidence_ids: ["ev-003"]
  - target_id: tech:pre-commit
    relation: alternative_to
    conditions: "Both run checks on staged files before committing; lint-staged is a Node.js tool pairing with Git hooks while pre-commit is a Python hook framework."
    status: conditional
    evidence_ids: ["ev-003", "ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official lint-staged/lint-staged LICENSE file states the MIT license terms for the project.", source_url: "https://raw.githubusercontent.com/lint-staged/lint-staged/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official lint-staged/lint-staged release v17.7.0 confirms version 17.7.0 of lint-staged is published.", source_url: "https://github.com/lint-staged/lint-staged/releases/tag/v17.7.0", source_tier: "tier1_official_primary", version_scope: "17.7.0", observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official lint-staged/lint-staged README describes running linters against staged git files before committing."
    source_url: "https://raw.githubusercontent.com/lint-staged/lint-staged/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official lint-staged/lint-staged repository is the source repository for the lint-staged tool."
    source_url: "https://github.com/lint-staged/lint-staged"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official lint-staged/lint-staged releases page publishes the 17.x release history for lint-staged."
    source_url: "https://github.com/lint-staged/lint-staged/releases"
    source_tier: "tier1_official_primary"
    version_scope: "17.x"
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/lint-staged/lint-staged). README for lint-staged/lint-staged describes “Run linters against staged git files before committing, improving feedback speed.” (heading…'
    source_url: https://github.com/lint-staged/lint-staged
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-007"
    claim: "Official lint-staged/lint-staged tags page lists the v17.7.0 tag for lint-staged."
    source_url: "https://github.com/lint-staged/lint-staged/tags"
    source_tier: "tier1_official_primary"
    version_scope: "17.7.0"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official pre-commit/pre-commit repository presents pre-commit as a framework for managing pre-commit hooks written in Python."
    source_url: "https://github.com/pre-commit/pre-commit"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: lint-staged
  type: company
  url: https://github.com/lint-staged
spec:
  interface: cli
  install_methods:
    - npm
    - npx
  primary_workflows:
    - staged_file_linting
    - pre_commit_checks
  config_files:
    - tsconfig.json
    - lint-staged.config.js
    - .lintstagedrc
    - .husky
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# lint-staged

## Overview
Run linters against staged git files before committing, improving feedback speed.

## When to use
- You are working on a npm project and need: Run linters against staged git files before committing, improving feedback speed.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install lint-staged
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
- Latest stable recorded at creation: 17.7.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists lint-staged version 17.7.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/lint-staged | 2026-12-12 |
| `ev-002` | Demand evidence: 45,395,148 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/lint-staged | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
