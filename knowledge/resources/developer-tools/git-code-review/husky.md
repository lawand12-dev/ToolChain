---
schema_version: "2.0.0"
id: "tech:husky"
record_revision: 2
kind: "developer_tool"
name: "Husky"
aliases: []
summary: "Git hooks made easy: run scripts on git events such as pre-commit and commit-msg."
primary_category: "developer-tools"
subcategory: "git-code-review"
tags: [open-source]
external_ids: {npm_package: "husky", github_repo: "typicode/husky"}
links:
  official_site: null
  documentation: https://typicode.github.io/husky
  repository: "https://github.com/typicode/husky"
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
  note: "Listed on the npm registry at version 9.1.7 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"9.1.7","lts":null,"tracked_majors":[{"major":"3","status":"eol","released_at":"2019-07-18"},{"major":"4","status":"eol","released_at":"2020-01-07","snapshot_path":"knowledge/versions/tech-husky/4.md","migration_url":"https://registry.npmjs.org/husky"},{"major":"5","status":"eol","released_at":"2020-11-16","snapshot_path":"knowledge/versions/tech-husky/5.md","migration_url":"https://registry.npmjs.org/husky"},{"major":"6","status":"eol","released_at":"2021-03-29","snapshot_path":"knowledge/versions/tech-husky/6.md","migration_url":"https://registry.npmjs.org/husky"},{"major":"7","status":"eol","released_at":"2021-07-01","snapshot_path":"knowledge/versions/tech-husky/7.md","migration_url":"https://registry.npmjs.org/husky"},{"major":"8","status":"eol","released_at":"2022-05-08","snapshot_path":"knowledge/versions/tech-husky/8.md","migration_url":"https://registry.npmjs.org/husky"},{"major":"9","status":"current","released_at":"2024-01-25"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Git hooks made easy: run scripts on git events such as pre-commit and commit-msg."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:git
    relation: integrates_with
    status: conditional
    evidence_ids: ["ev-007"]
  - target_id: tech:lint-staged
    relation: works_with
    conditions: "Husky runs lint-staged on staged files from Git hooks such as pre-commit."
    status: verified
    evidence_ids: ["ev-003"]
  - target_id: tech:pre-commit
    relation: alternative_to
    conditions: "Both run configured checks from Git hooks; Husky is Node.js-based while pre-commit is a Python framework with YAML configuration."
    status: conditional
    evidence_ids: ["ev-003", "ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official typicode/husky LICENSE file states the MIT license terms for the project.", source_url: "https://raw.githubusercontent.com/typicode/husky/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official typicode/husky release v9.1.7 confirms version 9.1.7 of husky is published.", source_url: "https://github.com/typicode/husky/releases/tag/v9.1.7", source_tier: "tier1_official_primary", version_scope: "9.1.7", observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official Husky documentation presents Husky as Git hooks made easy, running scripts on events such as pre-commit and commit-msg."
    source_url: "https://typicode.github.io/husky"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official typicode/husky repository is the source repository for the Husky Git hooks tool."
    source_url: "https://github.com/typicode/husky"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/typicode/husky). README for typicode/husky describes “Git hooks made easy: run scripts on git events such as pre-commit and commit-msg.” (heading: husky); install…'
    source_url: https://github.com/typicode/husky
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-006"
    claim: "Official typicode/husky releases page publishes the 9.x release history for husky."
    source_url: "https://github.com/typicode/husky/releases"
    source_tier: "tier1_official_primary"
    version_scope: "9.x"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official typicode/husky tags page lists the v9.1.7 tag for husky."
    source_url: "https://github.com/typicode/husky/tags"
    source_tier: "tier1_official_primary"
    version_scope: "9.1.7"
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
  name: typicode
  type: unknown
  url: https://github.com/typicode
spec:
  interface: cli
  install_methods:
    - npm
  primary_workflows:
    - git_hook_installation
    - pre_commit_automation
  config_files:
    - .husky
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Husky

## Overview
Git hooks made easy: run scripts on git events such as pre-commit and commit-msg.

## When to use
- You are working on a npm project and need: Git hooks made easy: run scripts on git events such as pre-commit and commit-msg.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install husky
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
- Latest stable recorded at creation: 9.1.7 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists husky version 9.1.7 under license MIT (accessed 2026-12-12). | registry.npmjs.org/husky | 2026-12-12 |
| `ev-002` | Demand evidence: 55,211,605 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/husky | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
