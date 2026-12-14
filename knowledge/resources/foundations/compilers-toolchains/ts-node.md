---
schema_version: "2.0.0"
id: "tech:ts-node"
record_revision: 1
kind: "developer_tool"
name: "ts-node"
aliases: []
summary: "TypeScript execution environment and REPL for node.js, with source map support."
primary_category: "foundations"
subcategory: "compilers-toolchains"
tags: ["open-source"]
external_ids: {npm_package: "ts-node", github_repo: "TypeStrong/ts-node"}
links:
  official_site: "https://typestrong.org/ts-node"
  documentation: null
  repository: "https://github.com/TypeStrong/ts-node"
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
  note: "Listed on the npm registry at version 10.9.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"10.9.2","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2015-07-15"},{"major":"1","status":"eol","released_at":"2016-07-20","snapshot_path":"knowledge/versions/tech-ts-node/1.md","migration_url":"https://registry.npmjs.org/ts-node"},{"major":"2","status":"eol","released_at":"2016-12-29","snapshot_path":"knowledge/versions/tech-ts-node/2.md","migration_url":"https://registry.npmjs.org/ts-node"},{"major":"3","status":"eol","released_at":"2017-03-21","snapshot_path":"knowledge/versions/tech-ts-node/3.md","migration_url":"https://registry.npmjs.org/ts-node"},{"major":"4","status":"eol","released_at":"2017-12-10","snapshot_path":"knowledge/versions/tech-ts-node/4.md","migration_url":"https://registry.npmjs.org/ts-node"},{"major":"5","status":"eol","released_at":"2018-02-19","snapshot_path":"knowledge/versions/tech-ts-node/5.md","migration_url":"https://registry.npmjs.org/ts-node"},{"major":"6","status":"eol","released_at":"2018-04-17","snapshot_path":"knowledge/versions/tech-ts-node/6.md","migration_url":"https://registry.npmjs.org/ts-node"},{"major":"7","status":"eol","released_at":"2018-06-22","snapshot_path":"knowledge/versions/tech-ts-node/7.md","migration_url":"https://registry.npmjs.org/ts-node"},{"major":"8","status":"eol","released_at":"2019-01-22","snapshot_path":"knowledge/versions/tech-ts-node/8.md","migration_url":"https://registry.npmjs.org/ts-node"},{"major":"9","status":"eol","released_at":"2020-08-21","snapshot_path":"knowledge/versions/tech-ts-node/9.md","migration_url":"https://registry.npmjs.org/ts-node"},{"major":"10","status":"current","released_at":"2021-05-23"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: TypeScript execution environment and REPL for node.js, with source map support."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:acorn
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:acorn-walk
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:arg
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists ts-node version 10.9.2 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/ts-node", "source_tier": "tier2_registry_advisory", "version_scope": "10.9.2", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 63,088,740 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/ts-node", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:ts-node: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/TypeStrong/ts-node).'
    source_url: https://github.com/TypeStrong/ts-node
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:acorn for tech:ts-node: npm registry dependencies of ts-node@10.9.2: acorn ^8.4.1 (source: https://registry.npmjs.org/ts-node).'
    source_url: https://registry.npmjs.org/ts-node
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:acorn-walk for tech:ts-node: npm registry dependencies of ts-node@10.9.2: acorn-walk ^8.1.1 (source: https://registry.npmjs.org/ts-node).'
    source_url: https://registry.npmjs.org/ts-node
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:arg for tech:ts-node: npm registry dependencies of ts-node@10.9.2: arg ^4.1.0 (source: https://registry.npmjs.org/ts-node).'
    source_url: https://registry.npmjs.org/ts-node
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: registry draft applied to tech:ts-node: versions.tracked_majors (source: https://github.com/TypeStrong/ts-node/releases).'
    source_url: https://github.com/TypeStrong/ts-node/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/TypeStrong/ts-node). README for TypeStrong/ts-node describes “TypeScript execution environment and REPL for node.js, with source map support.” (heading: ![TypeScri…'
    source_url: https://github.com/TypeStrong/ts-node
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-009
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/ts-node). npm time: major 0 last published 2016-06-21; major 4 first published 2017-12-10; zero publishes since || npm time: major 1 last publish…'
    source_url: https://registry.npmjs.org/ts-node
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: TypeStrong
  type: company
  url: https://github.com/TypeStrong
spec:
  interface: cli
  install_methods:
    - npm
    - npx
  primary_workflows:
    - typescript_execution
    - typescript_repl
  config_files:
    - webpack.config.ts
    - tsconfig.json
  ci_integration: null
  offline_capable: true
  lsp_or_ide_support: false
---

# ts-node

## Overview
TypeScript execution environment and REPL for node.js, with source map support.

## When to use
- You are working on a npm project and need: TypeScript execution environment and REPL for node.js, with source map support.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install ts-node
```

## Configuration and usage
See the upstream documentation at https://typestrong.org/ts-node; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 10.9.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists ts-node version 10.9.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/ts-node | 2026-12-12 |
| `ev-002` | Demand evidence: 63,088,740 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/ts-node | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
