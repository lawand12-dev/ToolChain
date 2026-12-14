---
schema_version: "2.0.0"
id: "tech:dot-prop"
record_revision: 2
kind: "library"
name: "dot-prop"
aliases: []
summary: "Get, set, or delete a property from a nested object using a dot path."
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source"]
external_ids: {npm_package: "dot-prop", github_repo: "sindresorhus/dot-prop"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/sindresorhus/dot-prop"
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
  note: "Listed on the npm registry at version 10.2.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"10.2.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2015-01-08"},{"major":"2","status":"eol","released_at":"2015-04-28","snapshot_path":"knowledge/versions/tech-dot-prop/2.md","migration_url":"https://registry.npmjs.org/dot-prop"},{"major":"3","status":"eol","released_at":"2016-05-19","snapshot_path":"knowledge/versions/tech-dot-prop/3.md","migration_url":"https://registry.npmjs.org/dot-prop"},{"major":"4","status":"eol","released_at":"2016-09-04","snapshot_path":"knowledge/versions/tech-dot-prop/4.md","migration_url":"https://registry.npmjs.org/dot-prop"},{"major":"5","status":"eol","released_at":"2019-04-06","snapshot_path":"knowledge/versions/tech-dot-prop/5.md","migration_url":"https://registry.npmjs.org/dot-prop"},{"major":"6","status":"eol","released_at":"2020-10-07","snapshot_path":"knowledge/versions/tech-dot-prop/6.md","migration_url":"https://registry.npmjs.org/dot-prop"},{"major":"7","status":"eol","released_at":"2022-01-21","snapshot_path":"knowledge/versions/tech-dot-prop/7.md","migration_url":"https://registry.npmjs.org/dot-prop"},{"major":"8","status":"eol","released_at":"2023-04-22","snapshot_path":"knowledge/versions/tech-dot-prop/8.md","migration_url":"https://registry.npmjs.org/dot-prop"},{"major":"9","status":"unknown","released_at":"2024-05-09"},{"major":"10","status":"current","released_at":"2025-09-13"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Get, set, or delete a property from a nested object using a dot path."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:type-fest
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists dot-prop version 10.2.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/dot-prop", "source_tier": "tier2_registry_advisory", "version_scope": "10.2.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 86,941,895 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/dot-prop", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms dot-prop module formats esm (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/dot-prop","source_tier":"tier2_registry_advisory","version_scope":"10.2.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:dot-prop: maintainer.name, maintainer.type (source: https://registry.npmjs.org/dot-prop).'
    source_url: https://registry.npmjs.org/dot-prop
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:type-fest for tech:dot-prop: npm registry dependencies of dot-prop@10.2.0: ^5.0.0 (source: https://registry.npmjs.org/dot-prop).'
    source_url: https://registry.npmjs.org/dot-prop
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/dot-prop). npm time: major 1 last published 2015-01-24; major 3 first published 2016-05-19; zero publishes since || npm time: major 2 last publis…'
    source_url: https://registry.npmjs.org/dot-prop
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "dot-prop"
  install_command: "npm install dot-prop"
  module_formats: ["esm"]
maintainer:
  name: sindresorhus
  type: unknown
---

# dot-prop

## Overview
Get, set, or delete a property from a nested object using a dot path.

## When to use
- You are working on a npm project and need: Get, set, or delete a property from a nested object using a dot path.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install dot-prop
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
- Latest stable recorded at creation: 10.2.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists dot-prop version 10.2.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/dot-prop | 2026-12-12 |
| `ev-002` | Demand evidence: 86,941,895 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/dot-prop | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
