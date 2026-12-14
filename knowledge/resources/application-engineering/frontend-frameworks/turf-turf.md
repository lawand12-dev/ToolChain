---
schema_version: "2.0.0"
id: "tech:turf-turf"
record_revision: 2
kind: "library"
name: "Turf.js"
aliases: []
summary: "Geospatial analysis library using GeoJSON for the web."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "@turf/turf", github_repo: "Turfjs/turf"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/Turfjs/turf"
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
  note: "Listed on the npm registry at version 7.5.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"7.5.1","lts":null,"tracked_majors":[{"major":"3","status":"eol","released_at":"2016-07-06"},{"major":"4","status":"eol","released_at":"2017-04-03","snapshot_path":"knowledge/versions/tech-turf-turf/4.md","migration_url":"https://registry.npmjs.org/%40turf%2Fturf"},{"major":"5","status":"eol","released_at":"2017-11-09","snapshot_path":"knowledge/versions/tech-turf-turf/5.md","migration_url":"https://registry.npmjs.org/%40turf%2Fturf"},{"major":"6","status":"eol","released_at":"2021-01-12","snapshot_path":"knowledge/versions/tech-turf-turf/6.md","migration_url":"https://registry.npmjs.org/%40turf%2Fturf"},{"major":"7","status":"current","released_at":"2024-06-07"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Geospatial analysis library using GeoJSON for the web."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:tslib
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @turf/turf version 7.5.1 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@turf%2fturf", "source_tier": "tier2_registry_advisory", "version_scope": "7.5.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 2,250,890 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@turf/turf", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms @turf/turf module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40turf%2Fturf","source_tier":"tier2_registry_advisory","version_scope":"7.5.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:turf-turf: maintainer.name, maintainer.type (source: https://registry.npmjs.org/%40turf%2Fturf).'
    source_url: https://registry.npmjs.org/%40turf%2Fturf
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:tslib for tech:turf-turf: npm registry dependencies of @turf/turf@7.5.1: ^2.8.1 (source: https://registry.npmjs.org/%40turf%2Fturf).'
    source_url: https://registry.npmjs.org/%40turf%2Fturf
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/%40turf%2Fturf). npm time: major 3 last published 2017-03-26; major 6 first published 2020-03-27; zero publishes since || npm time: major 4 last…'
    source_url: https://registry.npmjs.org/%40turf%2Fturf
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@turf/turf"
  install_command: "npm install @turf/turf"
  module_formats: ["esm", "cjs"]
maintainer:
  name: jamesmilneruk
  type: unknown
---

# Turf.js

## Overview
Geospatial analysis library using GeoJSON for the web.

## When to use
- You are working on a npm project and need: Geospatial analysis library using GeoJSON for the web.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @turf/turf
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
- Latest stable recorded at creation: 7.5.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @turf/turf version 7.5.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@turf%2fturf | 2026-12-12 |
| `ev-002` | Demand evidence: 2,250,890 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@turf/turf | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
