---
schema_version: "2.0.0"
id: "tech:commitlint-cli"
record_revision: 2
kind: "developer_tool"
name: "commitlint CLI"
aliases: []
summary: The commitlint CLI checks if your commit messages meet the conventional commit format.
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source"]
external_ids: {npm_package: "@commitlint/cli", github_repo: "conventional-changelog/commitlint"}
links:
  official_site: "https://commitlint.js.org/"
  documentation: "https://github.com/conventional-changelog/commitlint/blob/HEAD/README.md"
  repository: "https://github.com/conventional-changelog/commitlint"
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
  note: "Listed on the npm registry at version 21.3.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"21.3.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2016-02-14"},{"major":"1","status":"eol","released_at":"2016-06-20","snapshot_path":"knowledge/versions/tech-commitlint-cli/1.md","migration_url":"https://api.github.com/repos/conventional-changelog/commitlint/releases?per_page=100&page=1"},{"major":"2","status":"eol","released_at":"2017-07-07","snapshot_path":"knowledge/versions/tech-commitlint-cli/2.md","migration_url":"https://api.github.com/repos/conventional-changelog/commitlint/releases?per_page=100&page=1"},{"major":"3","status":"eol","released_at":"2017-07-11","snapshot_path":"knowledge/versions/tech-commitlint-cli/3.md","migration_url":"https://registry.npmjs.org/%40commitlint%2Fcli"},{"major":"4","status":"eol","released_at":"2017-10-04","snapshot_path":"knowledge/versions/tech-commitlint-cli/4.md","migration_url":"https://registry.npmjs.org/%40commitlint%2Fcli"},{"major":"5","status":"eol","released_at":"2017-11-18","snapshot_path":"knowledge/versions/tech-commitlint-cli/5.md","migration_url":"https://registry.npmjs.org/%40commitlint%2Fcli"},{"major":"6","status":"eol","released_at":"2018-01-09","snapshot_path":"knowledge/versions/tech-commitlint-cli/6.md","migration_url":"https://registry.npmjs.org/%40commitlint%2Fcli"},{"major":"7","status":"eol","released_at":"2018-06-02","snapshot_path":"knowledge/versions/tech-commitlint-cli/7.md","migration_url":"https://registry.npmjs.org/%40commitlint%2Fcli"},{"major":"8","status":"eol","released_at":"2021-11-17","snapshot_path":"knowledge/versions/tech-commitlint-cli/8.md","migration_url":"https://registry.npmjs.org/%40commitlint%2Fcli"},{"major":"11","status":"eol","released_at":"2020-09-13","snapshot_path":"knowledge/versions/tech-commitlint-cli/11.md","migration_url":"https://registry.npmjs.org/%40commitlint%2Fcli"},{"major":"12","status":"eol","released_at":"2021-02-23","snapshot_path":"knowledge/versions/tech-commitlint-cli/12.md","migration_url":"https://registry.npmjs.org/%40commitlint%2Fcli"},{"major":"13","status":"eol","released_at":"2021-07-20","snapshot_path":"knowledge/versions/tech-commitlint-cli/13.md","migration_url":"https://registry.npmjs.org/%40commitlint%2Fcli"},{"major":"14","status":"eol","released_at":"2021-10-26","snapshot_path":"knowledge/versions/tech-commitlint-cli/14.md","migration_url":"https://registry.npmjs.org/%40commitlint%2Fcli"},{"major":"15","status":"eol","released_at":"2021-11-17","snapshot_path":"knowledge/versions/tech-commitlint-cli/15.md","migration_url":"https://registry.npmjs.org/%40commitlint%2Fcli"},{"major":"16","status":"eol","released_at":"2021-12-26","snapshot_path":"knowledge/versions/tech-commitlint-cli/16.md","migration_url":"https://registry.npmjs.org/%40commitlint%2Fcli"},{"major":"17","status":"eol","released_at":"2022-05-16","snapshot_path":"knowledge/versions/tech-commitlint-cli/17.md","migration_url":"https://registry.npmjs.org/%40commitlint%2Fcli"},{"major":"18","status":"unknown","released_at":"2023-10-20"},{"major":"19","status":"unknown","released_at":"2024-02-27"},{"major":"20","status":"unknown","released_at":"2025-09-25"},{"major":"21","status":"current","released_at":"2026-05-08"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Lint your commit messages."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:yargs
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "@commitlint/cli runs as a Node.js command-line tool in repositories."
    status: "verified"
    evidence_ids: ["ev-003"]
  - target_id: "tech:git"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "commitlint checks Git commit messages against the Conventional Commits format."
    status: "verified"
    evidence_ids: ["ev-002"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE file in the @commitlint/cli repository states MIT terms.", source_url: "https://github.com/conventional-changelog/commitlint/blob/HEAD/license.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official @commitlint/cli repository README describes @commitlint/cli and its usage.", source_url: "https://github.com/conventional-changelog/commitlint/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official conventional-changelog/commitlint releases page lists published @commitlint/cli releases."
    source_url: "https://github.com/conventional-changelog/commitlint/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official package.json manifest in the @commitlint/cli repository declares the @commitlint/cli package and its dependencies."
    source_url: "https://github.com/conventional-changelog/commitlint/blob/HEAD/%40commitlint/cli/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official conventional-changelog/commitlint releases page publishes the 21.x release history used for tracked majors."
    source_url: "https://github.com/conventional-changelog/commitlint/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/conventional-changelog/commitlint). README for conventional-changelog/commitlint describes “Lint your commit messages.” (heading: Get Started | [Website](http); in…'
    source_url: https://github.com/conventional-changelog/commitlint
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-007"
    claim: "Official conventional-changelog/commitlint release v21.3.0 confirms @commitlint/cli version 21.3.0 published."
    source_url: "https://github.com/conventional-changelog/commitlint/releases/tag/v21.3.0"
    source_tier: "tier1_official_primary"
    version_scope: "21.3.0"
    observed_at: "2026-12-15"
  - id: ev-008
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/conventional-changelog/commitlint). README: ''commitlint checks if your commit messages meet the conventional commit format.'''
    source_url: https://github.com/conventional-changelog/commitlint
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-009"
    claim: "Official conventional-changelog/commitlint releases page lists versioned @commitlint/cli releases."
    source_url: "https://github.com/conventional-changelog/commitlint/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: conventional-changelog
  type: company
  url: https://github.com/conventional-changelog
spec:
  interface: cli
  install_methods:
    - npm
    - pnpm
  primary_workflows:
    - commit_message_linting
    - ci_commit_message_gates
  config_files:
    - commitlint.config.js
    - commitlint.config.ts
    - .commitlintrc
    - .commitlintrc.js
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# commitlint CLI

## Overview
Lint your commit messages.

## When to use
- You are working on a npm project and need: Lint your commit messages.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @commitlint/cli
```

## Configuration and usage
See the upstream documentation at https://commitlint.js.org/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 21.3.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @commitlint/cli version 21.3.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@commitlint%2fcli | 2026-12-12 |
| `ev-002` | Demand evidence: 17,394,642 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@commitlint%2Fcli | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
