---
schema_version: "2.0.0"
id: "tech:nodemon"
record_revision: 2
kind: "developer_tool"
name: "nodemon"
aliases: []
summary: "Monitor file changes and automatically restart Node applications during development."
primary_category: "developer-tools"
subcategory: "debugging-profiling"
tags: [open-source]
external_ids: {npm_package: "nodemon", github_repo: "remy/nodemon"}
links:
  official_site: "https://nodemon.io"
  documentation: "https://github.com/remy/nodemon/blob/HEAD/README.md"
  repository: "https://github.com/remy/nodemon"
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
  note: "Listed on the npm registry at version 3.1.14 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.1.14","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2015-09-12"},{"major":"2","status":"unknown","released_at":"2019-11-20"},{"major":"3","status":"current","released_at":"2023-07-08"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Monitor file changes and automatically restart Node applications during development."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:chokidar
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:debug
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:minimatch
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:semver
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:supports-color
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official remy/nodemon LICENSE file states MIT license terms for nodemon.", source_url: "https://github.com/remy/nodemon/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official remy/nodemon README presents nodemon: Monitor file changes and automatically restart Node applications during development.", source_url: "https://github.com/remy/nodemon/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official remy/nodemon repository presents nodemon under the remy account."
    source_url: "https://github.com/remy/nodemon"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official remy/nodemon package.json lists chokidar among the dependencies of nodemon."
    source_url: "https://github.com/remy/nodemon/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official remy/nodemon package.json lists debug among the dependencies of nodemon."
    source_url: "https://github.com/remy/nodemon/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official remy/nodemon package.json lists minimatch among the dependencies of nodemon."
    source_url: "https://github.com/remy/nodemon/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official remy/nodemon package.json lists semver among the dependencies of nodemon."
    source_url: "https://github.com/remy/nodemon/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official remy/nodemon package.json lists supports-color among the dependencies of nodemon."
    source_url: "https://github.com/remy/nodemon/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official remy/nodemon releases page publishes the release history used for tracked majors of nodemon."
    source_url: "https://github.com/remy/nodemon/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-010
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/remy/nodemon). README for remy/nodemon describes “Monitor file changes and automatically restart Node applications during development.” (heading: nodemon); install…'
    source_url: https://github.com/remy/nodemon
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-011"
    claim: "Official remy/nodemon releases page lists published releases and their dates for nodemon."
    source_url: "https://github.com/remy/nodemon/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: remy
  type: unknown
  url: https://github.com/remy
spec:
  interface: cli
  install_methods:
    - npm
    - npx
    - yarn
  primary_workflows:
    - file_watch_auto_restart
    - development_reload
  config_files: []
  ci_integration: null
  offline_capable: true
  lsp_or_ide_support: false
---

# nodemon

## Overview
Monitor file changes and automatically restart Node applications during development.

## When to use
- You are working on a npm project and need: Monitor file changes and automatically restart Node applications during development.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install nodemon
```

## Configuration and usage
See the upstream documentation at https://nodemon.io; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.1.14 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists nodemon version 3.1.14 under license MIT (accessed 2026-12-12). | registry.npmjs.org/nodemon | 2026-12-12 |
| `ev-002` | Demand evidence: 17,018,638 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/nodemon | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
