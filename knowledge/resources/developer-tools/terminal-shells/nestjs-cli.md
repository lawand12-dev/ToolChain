---
schema_version: "2.0.0"
id: "tech:nestjs-cli"
record_revision: 1
kind: "developer_tool"
name: "NestJS CLI"
aliases: []
summary: "The Nest CLI: create NestJS applications, generate modules, controllers and CRUD resources, and build, run and watch projects and monorepos."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source"]
external_ids: {npm_package: "@nestjs/cli", github_repo: "nestjs/nest-cli"}
links:
  official_site: null
  documentation: https://nestjs.com
  repository: "https://github.com/nestjs/nest-cli"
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
  note: "Listed on the npm registry at version 12.0.15 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"12.0.15","lts":null,"tracked_majors":[{"major":"5","status":"eol","released_at":"2018-09-17"},{"major":"6","status":"eol","released_at":"2019-03-17","snapshot_path":"knowledge/versions/tech-nestjs-cli/6.md","migration_url":"https://registry.npmjs.org/%40nestjs%2Fcli"},{"major":"7","status":"eol","released_at":"2020-03-18","snapshot_path":"knowledge/versions/tech-nestjs-cli/7.md","migration_url":"https://registry.npmjs.org/%40nestjs%2Fcli"},{"major":"8","status":"eol","released_at":"2021-07-07","snapshot_path":"knowledge/versions/tech-nestjs-cli/8.md","migration_url":"https://registry.npmjs.org/%40nestjs%2Fcli"},{"major":"9","status":"eol","released_at":"2022-07-08","snapshot_path":"knowledge/versions/tech-nestjs-cli/9.md","migration_url":"https://registry.npmjs.org/%40nestjs%2Fcli"},{"major":"10","status":"unknown","released_at":"2023-06-15"},{"major":"11","status":"unknown","released_at":"2025-01-20"},{"major":"12","status":"current","released_at":"2026-08-27"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: The Nest CLI: create NestJS applications, generate modules, controllers and CRUD resources, and build, run and watch projects and monorepos."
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
  - target_id: tech:commander
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:minimatch
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:ora
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @nestjs/cli version 12.0.15 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@nestjs%2fcli", "source_tier": "tier2_registry_advisory", "version_scope": "12.0.15", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 13,480,934 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@nestjs%2Fcli", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:nestjs-cli: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/nestjs/nest-cli).'
    source_url: https://github.com/nestjs/nest-cli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:chokidar for tech:nestjs-cli: npm registry dependencies of @nestjs/cli@12.0.15: chokidar 5.0.0 (source: https://registry.npmjs.org/%40nestjs%2Fcli).'
    source_url: https://registry.npmjs.org/%40nestjs%2Fcli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:commander for tech:nestjs-cli: npm registry dependencies of @nestjs/cli@12.0.15: commander 15.1.0 (source: https://registry.npmjs.org/%40nestjs%2Fcli).'
    source_url: https://registry.npmjs.org/%40nestjs%2Fcli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:minimatch for tech:nestjs-cli: npm registry dependencies of @nestjs/cli@12.0.15: minimatch 11.0.9 (source: https://registry.npmjs.org/%40nestjs%2Fcli).'
    source_url: https://registry.npmjs.org/%40nestjs%2Fcli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:ora for tech:nestjs-cli: npm registry dependencies of @nestjs/cli@12.0.15: ora 9.4.1 (source: https://registry.npmjs.org/%40nestjs%2Fcli).'
    source_url: https://registry.npmjs.org/%40nestjs%2Fcli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: registry draft applied to tech:nestjs-cli: versions.tracked_majors (source: https://github.com/nestjs/nest-cli/releases).'
    source_url: https://github.com/nestjs/nest-cli/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/nestjs/nest-cli). README for nestjs/nest-cli describes “The Nest CLI: create NestJS applications, generate modules, controllers and CRUD resources, and build, run…'
    source_url: https://github.com/nestjs/nest-cli
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-010
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/%40nestjs%2Fcli). npm time: major 5 last published 2019-01-18; major 7 first published 2020-03-13; zero publishes since || npm time: major 6 last…'
    source_url: https://registry.npmjs.org/%40nestjs%2Fcli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: nestjs
  type: company
  url: https://github.com/nestjs
spec:
  interface: cli
  install_methods:
    - npm
    - npx
  primary_workflows:
    - nest_project_scaffolding
    - resource_code_generation
  config_files: []
  ci_integration: null
  offline_capable: true
  lsp_or_ide_support: false
---

# NestJS CLI

## Overview
The Nest CLI: create NestJS applications, generate modules, controllers and CRUD resources, and build, run and watch projects and monorepos.

## When to use
- You are working on a npm project and need: The Nest CLI: create NestJS applications, generate modules, controllers and CRUD resources, and build, run and watch projects and monorepos.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @nestjs/cli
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
- Latest stable recorded at creation: 12.0.15 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @nestjs/cli version 12.0.15 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@nestjs%2fcli | 2026-12-12 |
| `ev-002` | Demand evidence: 13,480,934 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@nestjs%2Fcli | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
