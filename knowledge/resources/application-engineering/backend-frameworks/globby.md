---
schema_version: "2.0.0"
id: "tech:globby"
record_revision: 2
kind: "library"
name: "globby"
aliases: []
summary: globby provides user-friendly glob matching based on fast-glob with added features including a Promise API and multiple patterns.
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "globby", github_repo: "sindresorhus/globby"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/sindresorhus/globby"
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
  note: "Listed on the npm registry at version 17.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"17.0.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2014-06-21"},{"major":"1","status":"eol","released_at":"2014-11-18","snapshot_path":"knowledge/versions/tech-globby/1.md","migration_url":"https://registry.npmjs.org/globby"},{"major":"2","status":"eol","released_at":"2015-04-07","snapshot_path":"knowledge/versions/tech-globby/2.md","migration_url":"https://registry.npmjs.org/globby"},{"major":"3","status":"eol","released_at":"2015-08-30","snapshot_path":"knowledge/versions/tech-globby/3.md","migration_url":"https://registry.npmjs.org/globby"},{"major":"4","status":"eol","released_at":"2015-11-14","snapshot_path":"knowledge/versions/tech-globby/4.md","migration_url":"https://registry.npmjs.org/globby"},{"major":"5","status":"eol","released_at":"2016-06-11","snapshot_path":"knowledge/versions/tech-globby/5.md","migration_url":"https://registry.npmjs.org/globby"},{"major":"6","status":"eol","released_at":"2016-07-22","snapshot_path":"knowledge/versions/tech-globby/6.md","migration_url":"https://registry.npmjs.org/globby"},{"major":"7","status":"eol","released_at":"2017-11-16","snapshot_path":"knowledge/versions/tech-globby/7.md","migration_url":"https://registry.npmjs.org/globby"},{"major":"8","status":"eol","released_at":"2018-02-13","snapshot_path":"knowledge/versions/tech-globby/8.md","migration_url":"https://registry.npmjs.org/globby"},{"major":"9","status":"eol","released_at":"2019-01-11","snapshot_path":"knowledge/versions/tech-globby/9.md","migration_url":"https://registry.npmjs.org/globby"},{"major":"10","status":"eol","released_at":"2019-06-29","snapshot_path":"knowledge/versions/tech-globby/10.md","migration_url":"https://registry.npmjs.org/globby"},{"major":"11","status":"eol","released_at":"2020-01-06","snapshot_path":"knowledge/versions/tech-globby/11.md","migration_url":"https://registry.npmjs.org/globby"},{"major":"12","status":"eol","released_at":"2021-07-22","snapshot_path":"knowledge/versions/tech-globby/12.md","migration_url":"https://registry.npmjs.org/globby"},{"major":"13","status":"eol","released_at":"2022-01-24","snapshot_path":"knowledge/versions/tech-globby/13.md","migration_url":"https://registry.npmjs.org/globby"},{"major":"14","status":"unknown","released_at":"2023-11-09"},{"major":"15","status":"unknown","released_at":"2025-09-29"},{"major":"16","status":"unknown","released_at":"2025-11-15"},{"major":"17","status":"current","released_at":"2026-12-10"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: User-friendly glob matching."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:fast-glob
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:ignore
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:micromatch
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists globby version 17.0.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/globby", "source_tier": "tier2_registry_advisory", "version_scope": "17.0.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 116,944,730 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/globby", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms globby module formats esm (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/globby","source_tier":"tier2_registry_advisory","version_scope":"17.0.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:globby: maintainer.name, maintainer.type (source: https://registry.npmjs.org/globby).'
    source_url: https://registry.npmjs.org/globby
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:fast-glob for tech:globby: npm registry dependencies of globby@17.0.0: ^3.3.3 (source: https://registry.npmjs.org/globby).'
    source_url: https://registry.npmjs.org/globby
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:ignore for tech:globby: npm registry dependencies of globby@17.0.0: 7.0.17 (source: https://registry.npmjs.org/globby).'
    source_url: https://registry.npmjs.org/globby
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:micromatch for tech:globby: npm registry dependencies of globby@17.0.0: ^4.0.8 (source: https://registry.npmjs.org/globby).'
    source_url: https://registry.npmjs.org/globby
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/globby). npm time: major 0 last published 2014-06-21; major 3 first published 2015-08-30; zero publishes since || npm time: major 1 last publishe…'
    source_url: https://registry.npmjs.org/globby
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-009
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/sindresorhus/globby). README: ''User-friendly glob matching'' ''Based on fast-glob but adds a bunch of useful features.'' Features list includes ''Promise API'' and ''Multiple…'
    source_url: https://github.com/sindresorhus/globby
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "globby"
  install_command: "npm install globby"
  module_formats: ["esm"]
maintainer:
  name: sindresorhus
  type: unknown
---

# globby

## Overview
User-friendly glob matching.

## When to use
- You are working on a npm project and need: User-friendly glob matching.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install globby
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
- Latest stable recorded at creation: 17.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists globby version 17.0.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/globby | 2026-12-12 |
| `ev-002` | Demand evidence: 116,944,730 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/globby | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
