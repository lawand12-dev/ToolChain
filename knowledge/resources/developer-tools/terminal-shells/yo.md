---
schema_version: "2.0.0"
id: "tech:yo"
record_revision: 2
kind: "developer_tool"
name: "yo"
aliases: []
summary: 'yo is the CLI for running Yeoman generators: Yeoman helps kickstart new projects by prescribing best practices, and a generator is a plugin run with yo to scaffold complete projects.'
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source"]
external_ids: {npm_package: "yo", github_repo: "yeoman/yo"}
links:
  official_site: "https://yeoman.io"
  documentation: "https://github.com/yeoman/yo/blob/HEAD/readme.md"
  repository: "https://github.com/yeoman/yo"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD-2-Clause", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD-2-Clause licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 8.1.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"8.1.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2014-01-01"},{"major":"2","status":"eol","released_at":"2017-06-07","snapshot_path":"knowledge/versions/tech-yo/2.md","migration_url":"https://registry.npmjs.org/yo"},{"major":"3","status":"eol","released_at":"2019-07-01","snapshot_path":"knowledge/versions/tech-yo/3.md","migration_url":"https://registry.npmjs.org/yo"},{"major":"4","status":"eol","released_at":"2021-04-22","snapshot_path":"knowledge/versions/tech-yo/4.md","migration_url":"https://registry.npmjs.org/yo"},{"major":"5","status":"unknown","released_at":"2023-11-14"},{"major":"6","status":"unknown","released_at":"2025-11-12"},{"major":"7","status":"unknown","released_at":"2026-02-28"},{"major":"8","status":"current","released_at":"2026-12-04"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: CLI tool for running Yeoman generators."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-2-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:chalk
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:cross-spawn
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:figures
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:lodash
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:meow
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:open
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official yeoman/yo LICENSE file states BSD-2-Clause license terms for yo.", source_url: "https://github.com/yeoman/yo/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official yeoman/yo README presents yo: yo is the CLI for running Yeoman generators: Yeoman helps kickstart new projects by prescribing best practices, and a generator is a plugin run with yo to scaffold…", source_url: "https://github.com/yeoman/yo/blob/HEAD/readme.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official yeoman/yo repository presents yo under the yeoman account."
    source_url: "https://github.com/yeoman/yo"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official yeoman/yo package.json lists chalk among the dependencies of yo."
    source_url: "https://github.com/yeoman/yo/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official yeoman/yo package.json lists cross-spawn among the dependencies of yo."
    source_url: "https://github.com/yeoman/yo/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official yeoman/yo package.json lists figures among the dependencies of yo."
    source_url: "https://github.com/yeoman/yo/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official yeoman/yo package.json lists lodash among the dependencies of yo."
    source_url: "https://github.com/yeoman/yo/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official yeoman/yo package.json lists meow among the dependencies of yo."
    source_url: "https://github.com/yeoman/yo/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official yeoman/yo package.json lists open among the dependencies of yo."
    source_url: "https://github.com/yeoman/yo/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official yeoman/yo releases page publishes the release history used for tracked majors of yo."
    source_url: "https://github.com/yeoman/yo/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-011
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/yeoman/yo). README for yeoman/yo describes “CLI tool for running Yeoman generators.” (heading: yo ![npm](http://badge.fury.io/js/yo) [![Buil); install tokens seen:…'
    source_url: https://github.com/yeoman/yo
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-012"
    claim: "Official yeoman/yo releases page lists published releases and their dates for yo."
    source_url: "https://github.com/yeoman/yo/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-013
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/yeoman/yo). README: ''Yeoman helps you to kickstart new projects, prescribing best practices and tools to help you stay productive.''; ''A generator is basically a plugin t…'
    source_url: https://github.com/yeoman/yo
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: yeoman
  type: company
  url: https://github.com/yeoman
spec:
  interface: cli
  install_methods:
    - npm
    - homebrew
  primary_workflows:
    - yeoman_generator_running
    - project_scaffolding
  config_files: []
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# yo

## Overview
CLI tool for running Yeoman generators.

## When to use
- You are working on a npm project and need: CLI tool for running Yeoman generators.

## When to avoid
- Your license policy cannot accept BSD-2-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install yo
```

## Configuration and usage
See the upstream documentation at https://yeoman.io; this record intentionally does not reproduce upstream API documentation.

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
| `ev-001` | npm registry lists yo version 8.1.0 under license BSD-2-Clause (accessed 2026-12-12). | registry.npmjs.org/yo | 2026-12-12 |
| `ev-002` | Demand evidence: 382,943 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/yo | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
