---
schema_version: "2.0.0"
id: "tech:maplibre-gl"
record_revision: 2
kind: "library"
name: "MapLibre GL"
aliases: []
summary: "MapLibre GL JS vector map library forked from Mapbox GL."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "maplibre-gl", github_repo: "maplibre/maplibre-gl-js"}
links:
  official_site: "https://maplibre.org/"
  documentation: null
  repository: "https://github.com/maplibre/maplibre-gl-js"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD-3-Clause", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD-3-Clause licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 6.22.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"6.22.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2020-12-09"},{"major":"1","status":"eol","released_at":"2021-03-24","snapshot_path":"knowledge/versions/tech-maplibre-gl/1.md","migration_url":"https://registry.npmjs.org/maplibre-gl"},{"major":"2","status":"eol","released_at":"2022-01-13","snapshot_path":"knowledge/versions/tech-maplibre-gl/2.md","migration_url":"https://registry.npmjs.org/maplibre-gl"},{"major":"3","status":"eol","released_at":"2023-05-23","snapshot_path":"knowledge/versions/tech-maplibre-gl/3.md","migration_url":"https://registry.npmjs.org/maplibre-gl"},{"major":"4","status":"unknown","released_at":"2024-02-01"},{"major":"5","status":"unknown","released_at":"2024-12-31"},{"major":"6","status":"current","released_at":"2026-07-22"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: MapLibre GL JS vector map library forked from Mapbox GL."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:zustand
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists maplibre-gl version 6.22.0 under license BSD-3-Clause (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/maplibre-gl", "source_tier": "tier2_registry_advisory", "version_scope": "6.22.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 12,345,123 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/maplibre-gl", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms maplibre-gl module formats esm (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/maplibre-gl","source_tier":"tier2_registry_advisory","version_scope":"6.22.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:maplibre-gl: maintainer.name, maintainer.type (source: https://registry.npmjs.org/maplibre-gl).'
    source_url: https://registry.npmjs.org/maplibre-gl
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:zustand for tech:maplibre-gl: npm registry dependencies of maplibre-gl@6.22.0: ^5.1.0 (source: https://registry.npmjs.org/maplibre-gl).'
    source_url: https://registry.npmjs.org/maplibre-gl
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/maplibre-gl). npm time: major 0 last published 2020-12-09; major 3 first published 2022-09-26; zero publishes since || npm time: major 1 last pub…'
    source_url: https://registry.npmjs.org/maplibre-gl
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "maplibre-gl"
  install_command: "npm install maplibre-gl"
  module_formats: ["esm"]
maintainer:
  name: nyurik
  type: unknown
---

# MapLibre GL

## Overview
MapLibre GL JS vector map library forked from Mapbox GL.

## When to use
- You are working on a npm project and need: MapLibre GL JS vector map library forked from Mapbox GL.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install maplibre-gl
```

## Configuration and usage
See the upstream documentation at https://maplibre.org/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 6.22.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists maplibre-gl version 6.22.0 under license BSD-3-Clause (accessed 2026-12-12). | registry.npmjs.org/maplibre-gl | 2026-12-12 |
| `ev-002` | Demand evidence: 12,345,123 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/maplibre-gl | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
