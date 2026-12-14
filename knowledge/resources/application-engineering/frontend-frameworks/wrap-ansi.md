---
schema_version: "2.0.0"
id: "tech:wrap-ansi"
record_revision: 2
kind: "library"
name: "wrap-ansi"
aliases: []
summary: "Wordwrap a string with ANSI escape codes."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "wrap-ansi", github_repo: "chalk/wrap-ansi"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/chalk/wrap-ansi"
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
  note: "Listed on the npm registry at version 10.0.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"10.0.2","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2015-08-19"},{"major":"1","status":"eol","released_at":"2015-10-13","snapshot_path":"knowledge/versions/tech-wrap-ansi/1.md","migration_url":"https://registry.npmjs.org/wrap-ansi"},{"major":"2","status":"eol","released_at":"2015-12-01","snapshot_path":"knowledge/versions/tech-wrap-ansi/2.md","migration_url":"https://registry.npmjs.org/wrap-ansi"},{"major":"3","status":"eol","released_at":"2017-07-23","snapshot_path":"knowledge/versions/tech-wrap-ansi/3.md","migration_url":"https://registry.npmjs.org/wrap-ansi"},{"major":"4","status":"eol","released_at":"2018-08-31","snapshot_path":"knowledge/versions/tech-wrap-ansi/4.md","migration_url":"https://registry.npmjs.org/wrap-ansi"},{"major":"5","status":"eol","released_at":"2019-03-03","snapshot_path":"knowledge/versions/tech-wrap-ansi/5.md","migration_url":"https://registry.npmjs.org/wrap-ansi"},{"major":"6","status":"eol","released_at":"2019-06-11","snapshot_path":"knowledge/versions/tech-wrap-ansi/6.md","migration_url":"https://registry.npmjs.org/wrap-ansi"},{"major":"7","status":"eol","released_at":"2020-04-22","snapshot_path":"knowledge/versions/tech-wrap-ansi/7.md","migration_url":"https://registry.npmjs.org/wrap-ansi"},{"major":"8","status":"eol","released_at":"2021-04-16","snapshot_path":"knowledge/versions/tech-wrap-ansi/8.md","migration_url":"https://registry.npmjs.org/wrap-ansi"},{"major":"9","status":"unknown","released_at":"2023-10-28"},{"major":"10","status":"current","released_at":"2026-02-20"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Wordwrap a string with ANSI escape codes."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Wrap-ansi wordwraps a string with ANSI escape codes in a package whose repository requires Node.js 22.", "status": "verified", "evidence_ids": ["ev-003"]}
  - target_id: tech:ansi-styles
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:string-width
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists wrap-ansi version 10.0.2 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/wrap-ansi", "source_tier": "tier2_registry_advisory", "version_scope": "10.0.2", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 642,943,527 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/wrap-ansi", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "works_with tie to tech:nodejs documented: Wrap-ansi wordwraps a string with ANSI escape codes in a package whose repository requires Node.js 22.", "source_url": "https://github.com/chalk/wrap-ansi", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-004","claim":"npm registry confirms wrap-ansi module formats esm (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/wrap-ansi","source_tier":"tier2_registry_advisory","version_scope":"10.0.2","observed_at":"2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:wrap-ansi: maintainer.name, maintainer.type (source: https://registry.npmjs.org/wrap-ansi).'
    source_url: https://registry.npmjs.org/wrap-ansi
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:ansi-styles for tech:wrap-ansi: npm registry dependencies of wrap-ansi@10.0.2: ^6.2.3 (source: https://registry.npmjs.org/wrap-ansi).'
    source_url: https://registry.npmjs.org/wrap-ansi
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:string-width for tech:wrap-ansi: npm registry dependencies of wrap-ansi@10.0.2: ^8.2.0 (source: https://registry.npmjs.org/wrap-ansi).'
    source_url: https://registry.npmjs.org/wrap-ansi
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/wrap-ansi). npm time: major 0 last published 2015-10-10; major 3 first published 2017-07-23; zero publishes since || npm time: major 1 last publi…'
    source_url: https://registry.npmjs.org/wrap-ansi
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "wrap-ansi"
  install_command: "npm install wrap-ansi"
  module_formats: ["esm"]
maintainer:
  name: sindresorhus
  type: unknown
---

# wrap-ansi

## Overview
Wordwrap a string with ANSI escape codes.

## When to use
- You are working on a npm project and need: Wordwrap a string with ANSI escape codes.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install wrap-ansi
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
- Latest stable recorded at creation: 10.0.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists wrap-ansi version 10.0.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/wrap-ansi | 2026-12-12 |
| `ev-002` | Demand evidence: 642,943,527 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/wrap-ansi | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
