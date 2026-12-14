---
schema_version: "2.0.0"
id: "tech:victory"
record_revision: 2
kind: "library"
name: "Victory"
aliases: []
summary: "Data visualization components for React including charts and axes."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "victory", github_repo: "FormidableLabs/victory"}
links:
  official_site: "https://commerce.nearform.com/open-source/victory"
  documentation: null
  repository: "https://github.com/FormidableLabs/victory"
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
  note: "Listed on the npm registry at version 38.2.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"38.2.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2015-07-02"},{"major":"30","status":"eol","released_at":"2018-07-17","snapshot_path":"knowledge/versions/tech-victory/30.md","migration_url":"https://registry.npmjs.org/victory"},{"major":"31","status":"eol","released_at":"2018-11-11","snapshot_path":"knowledge/versions/tech-victory/31.md","migration_url":"https://registry.npmjs.org/victory"},{"major":"32","status":"eol","released_at":"2019-02-28","snapshot_path":"knowledge/versions/tech-victory/32.md","migration_url":"https://registry.npmjs.org/victory"},{"major":"33","status":"eol","released_at":"2019-08-22","snapshot_path":"knowledge/versions/tech-victory/33.md","migration_url":"https://registry.npmjs.org/victory"},{"major":"34","status":"eol","released_at":"2019-12-21","snapshot_path":"knowledge/versions/tech-victory/34.md","migration_url":"https://registry.npmjs.org/victory"},{"major":"35","status":"eol","released_at":"2020-06-27","snapshot_path":"knowledge/versions/tech-victory/35.md","migration_url":"https://registry.npmjs.org/victory"},{"major":"36","status":"unknown","released_at":"2021-09-07"},{"major":"37","status":"unknown","released_at":"2024-03-18"},{"major":"38","status":"current","released_at":"2026-11-03"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Data visualization components for React including charts and axes."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:react
    relation: requires
    status: verified
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists victory version 38.2.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/victory", "source_tier": "tier2_registry_advisory", "version_scope": "38.2.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 835,831 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/victory", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms victory module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/victory","source_tier":"tier2_registry_advisory","version_scope":"38.2.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:victory: maintainer.name, maintainer.type (source: https://registry.npmjs.org/victory).'
    source_url: https://registry.npmjs.org/victory
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:react for tech:victory: npm registry peerDependencies of victory@38.2.0: react@>=18 (source: https://registry.npmjs.org/victory).'
    source_url: https://registry.npmjs.org/victory
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/victory). npm time: major 0 last published 2018-06-24; major 33 first published 2019-08-22; zero publishes since || npm time: major 30 last publi…'
    source_url: https://registry.npmjs.org/victory
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "victory"
  install_command: "npm install victory"
  module_formats: ["esm", "cjs"]
maintainer:
  name: sarmeyer
  type: unknown
---

# Victory

## Overview
Data visualization components for React including charts and axes.

## When to use
- You are working on a npm project and need: Data visualization components for React including charts and axes.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install victory
```

## Configuration and usage
See the upstream documentation at https://commerce.nearform.com/open-source/victory; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 38.2.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists victory version 38.2.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/victory | 2026-12-12 |
| `ev-002` | Demand evidence: 835,831 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/victory | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
