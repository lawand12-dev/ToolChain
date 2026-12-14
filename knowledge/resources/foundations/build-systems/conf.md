---
schema_version: "2.0.0"
id: "tech:conf"
record_revision: 2
kind: "library"
name: "conf"
aliases: []
summary: "Simple config handling for your app or module."
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source"]
external_ids: {npm_package: "conf", github_repo: "sindresorhus/conf"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/sindresorhus/conf"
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
  note: "Listed on the npm registry at version 16.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"16.0.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2011-02-27"},{"major":"1","status":"eol","released_at":"2017-04-30","snapshot_path":"knowledge/versions/tech-conf/1.md","migration_url":"https://registry.npmjs.org/conf"},{"major":"2","status":"eol","released_at":"2018-05-27","snapshot_path":"knowledge/versions/tech-conf/2.md","migration_url":"https://registry.npmjs.org/conf"},{"major":"3","status":"eol","released_at":"2019-03-04","snapshot_path":"knowledge/versions/tech-conf/3.md","migration_url":"https://registry.npmjs.org/conf"},{"major":"4","status":"eol","released_at":"2019-04-02","snapshot_path":"knowledge/versions/tech-conf/4.md","migration_url":"https://registry.npmjs.org/conf"},{"major":"5","status":"eol","released_at":"2019-06-20","snapshot_path":"knowledge/versions/tech-conf/5.md","migration_url":"https://registry.npmjs.org/conf"},{"major":"6","status":"eol","released_at":"2019-09-09","snapshot_path":"knowledge/versions/tech-conf/6.md","migration_url":"https://registry.npmjs.org/conf"},{"major":"7","status":"eol","released_at":"2020-07-03","snapshot_path":"knowledge/versions/tech-conf/7.md","migration_url":"https://registry.npmjs.org/conf"},{"major":"8","status":"eol","released_at":"2021-01-07","snapshot_path":"knowledge/versions/tech-conf/8.md","migration_url":"https://registry.npmjs.org/conf"},{"major":"9","status":"eol","released_at":"2021-01-22","snapshot_path":"knowledge/versions/tech-conf/9.md","migration_url":"https://registry.npmjs.org/conf"},{"major":"10","status":"eol","released_at":"2021-04-19","snapshot_path":"knowledge/versions/tech-conf/10.md","migration_url":"https://registry.npmjs.org/conf"},{"major":"11","status":"eol","released_at":"2023-01-16","snapshot_path":"knowledge/versions/tech-conf/11.md","migration_url":"https://registry.npmjs.org/conf"},{"major":"12","status":"eol","released_at":"2023-10-25","snapshot_path":"knowledge/versions/tech-conf/12.md","migration_url":"https://registry.npmjs.org/conf"},{"major":"13","status":"unknown","released_at":"2024-06-14"},{"major":"14","status":"unknown","released_at":"2025-06-05"},{"major":"15","status":"unknown","released_at":"2025-09-27"},{"major":"16","status":"current","released_at":"2026-10-12"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Simple config handling for your app or module."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:ajv
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:ajv-formats
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:dot-prop
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:env-paths
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:semver
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists conf version 16.0.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/conf", "source_tier": "tier2_registry_advisory", "version_scope": "16.0.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 30,592,114 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/conf", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms conf module formats esm (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/conf","source_tier":"tier2_registry_advisory","version_scope":"16.0.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:conf: maintainer.name, maintainer.type (source: https://registry.npmjs.org/conf).'
    source_url: https://registry.npmjs.org/conf
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:ajv for tech:conf: npm registry dependencies of conf@16.0.0: ^8.20.0 (source: https://registry.npmjs.org/conf).'
    source_url: https://registry.npmjs.org/conf
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:ajv-formats for tech:conf: npm registry dependencies of conf@16.0.0: ^3.0.1 (source: https://registry.npmjs.org/conf).'
    source_url: https://registry.npmjs.org/conf
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:dot-prop for tech:conf: npm registry dependencies of conf@16.0.0: ^10.2.0 (source: https://registry.npmjs.org/conf).'
    source_url: https://registry.npmjs.org/conf
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:env-paths for tech:conf: npm registry dependencies of conf@16.0.0: ^4.0.0 (source: https://registry.npmjs.org/conf).'
    source_url: https://registry.npmjs.org/conf
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:semver for tech:conf: npm registry dependencies of conf@16.0.0: ^7.8.5 (source: https://registry.npmjs.org/conf).'
    source_url: https://registry.npmjs.org/conf
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/conf). npm time: major 0 last published 2017-01-17; major 2 first published 2018-05-27; zero publishes since || npm time: major 1 last published…'
    source_url: https://registry.npmjs.org/conf
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "conf"
  install_command: "npm install conf"
  module_formats: ["esm"]
maintainer:
  name: sindresorhus
  type: unknown
---

# conf

## Overview
Simple config handling for your app or module.

## When to use
- You are working on a npm project and need: Simple config handling for your app or module.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install conf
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
- Latest stable recorded at creation: 16.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists conf version 16.0.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/conf | 2026-12-12 |
| `ev-002` | Demand evidence: 30,592,114 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/conf | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
