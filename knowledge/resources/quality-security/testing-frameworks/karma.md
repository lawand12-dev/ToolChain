---
schema_version: "2.0.0"
id: "tech:karma"
record_revision: 2
kind: "developer_tool"
name: "karma"
aliases: []
summary: Karma is a simple tool that allows you to execute JavaScript code in multiple real browsers, originally to make test-driven development easy, fast, and fun, though it is now deprecated.
primary_category: "quality-security"
subcategory: "testing-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "karma", github_repo: "karma-runner/karma"}
links:
  official_site: "https://karma-runner.github.io/"
  documentation: "https://karma-runner.github.io/latest/intro/installation.html"
  repository: "https://github.com/karma-runner/karma"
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
  note: "Listed on the npm registry at version 6.4.4 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"6.4.4","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2015-08-04"},{"major":"1","status":"eol","released_at":"2016-06-23","snapshot_path":"knowledge/versions/tech-karma/1.md","migration_url":"https://registry.npmjs.org/karma"},{"major":"2","status":"eol","released_at":"2017-12-21","snapshot_path":"knowledge/versions/tech-karma/2.md","migration_url":"https://registry.npmjs.org/karma"},{"major":"3","status":"eol","released_at":"2018-08-09","snapshot_path":"knowledge/versions/tech-karma/3.md","migration_url":"https://registry.npmjs.org/karma"},{"major":"4","status":"eol","released_at":"2019-01-23","snapshot_path":"knowledge/versions/tech-karma/4.md","migration_url":"https://registry.npmjs.org/karma"},{"major":"5","status":"unknown","released_at":"2020-04-09"},{"major":"6","status":"current","released_at":"2021-01-13"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Spectacular Test Runner for JavaScript."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:body-parser
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:chokidar
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:glob
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:graceful-fs
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:http-proxy
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:lodash
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:log4js
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:minimatch
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:mkdirp
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:rimraf
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:socket-io
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:yargs
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official karma-runner/karma LICENSE file sets out the license terms for karma.", source_url: "https://github.com/karma-runner/karma/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official karma-runner/karma repository contains the karma source code and README documentation.", source_url: "https://github.com/karma-runner/karma", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official karma-runner/karma package.json defines the karma package configuration."
    source_url: "https://github.com/karma-runner/karma/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official karma-runner/karma package.json lists body-parser in its dependency declarations for karma."
    source_url: "https://github.com/karma-runner/karma/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official karma-runner/karma package.json lists chokidar in its dependency declarations for karma."
    source_url: "https://github.com/karma-runner/karma/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official karma-runner/karma package.json lists glob in its dependency declarations for karma."
    source_url: "https://github.com/karma-runner/karma/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official karma-runner/karma package.json lists graceful-fs in its dependency declarations for karma."
    source_url: "https://github.com/karma-runner/karma/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official karma-runner/karma package.json lists http-proxy in its dependency declarations for karma."
    source_url: "https://github.com/karma-runner/karma/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official karma-runner/karma package.json lists lodash in its dependency declarations for karma."
    source_url: "https://github.com/karma-runner/karma/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official karma-runner/karma package.json lists log4js in its dependency declarations for karma."
    source_url: "https://github.com/karma-runner/karma/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official karma-runner/karma package.json lists minimatch in its dependency declarations for karma."
    source_url: "https://github.com/karma-runner/karma/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official karma-runner/karma package.json lists mkdirp in its dependency declarations for karma."
    source_url: "https://github.com/karma-runner/karma/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official karma-runner/karma package.json lists rimraf in its dependency declarations for karma."
    source_url: "https://github.com/karma-runner/karma/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official karma-runner/karma package.json lists socket.io in its dependency declarations for karma."
    source_url: "https://github.com/karma-runner/karma/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official karma-runner/karma package.json lists yargs in its dependency declarations for karma."
    source_url: "https://github.com/karma-runner/karma/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official karma-runner/karma releases page publishes the karma release history, including the 6.x line."
    source_url: "https://github.com/karma-runner/karma/releases"
    source_tier: "tier1_official_primary"
    version_scope: "6.x"
    observed_at: "2026-12-15"
  - id: ev-017
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/karma-runner/karma). README for karma-runner/karma describes “Spectacular Test Runner for JavaScript.” (heading: Karma); install tokens seen: npm.'
    source_url: https://github.com/karma-runner/karma
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-018"
    claim: "Official karma-runner/karma releases page lists versioned karma releases across its release history."
    source_url: "https://github.com/karma-runner/karma/releases"
    source_tier: "tier1_official_primary"
    version_scope: "6.x"
    observed_at: "2026-12-15"
  - id: ev-019
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/karma-runner/karma). README: ''A simple tool that allows you to execute JavaScript code in multiple real browsers.'' ''The main purpose of Karma is to make your test-driven…'
    source_url: https://github.com/karma-runner/karma
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: karma-runner
  type: company
  url: https://github.com/karma-runner
spec:
  interface: cli
  install_methods:
    - npm
  primary_workflows:
    - browser_test_running
    - ci_test_execution
  config_files: []
  ci_integration: true
  offline_capable: null
  lsp_or_ide_support: false
---

# karma

## Overview
Spectacular Test Runner for JavaScript.

## When to use
- You are working on a npm project and need: Spectacular Test Runner for JavaScript.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install karma
```

## Configuration and usage
See the upstream documentation at https://karma-runner.github.io/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 6.4.4 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists karma version 6.4.4 under license MIT (accessed 2026-12-12). | registry.npmjs.org/karma | 2026-12-12 |
| `ev-002` | Demand evidence: 3,758,442 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/karma | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
