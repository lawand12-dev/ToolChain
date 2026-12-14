---
schema_version: "2.0.0"
id: "tech:konva"
record_revision: 2
kind: "library"
name: "Konva"
aliases: []
summary: "Canvas 2D library with node-based scene graph for interactive graphics."
primary_category: "application-engineering"
subcategory: "game-development"
tags: ["open-source"]
external_ids: {npm_package: "konva", github_repo: "konvajs/konva"}
links:
  official_site: "https://konvajs.org/"
  documentation: null
  repository: "https://github.com/konvajs/konva"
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
  note: "Listed on the npm registry at version 10.14.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"10.14.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2015-01-28"},{"major":"1","status":"eol","released_at":"2016-07-05","snapshot_path":"knowledge/versions/tech-konva/1.md","migration_url":"https://registry.npmjs.org/konva"},{"major":"2","status":"eol","released_at":"2018-03-15","snapshot_path":"knowledge/versions/tech-konva/2.md","migration_url":"https://registry.npmjs.org/konva"},{"major":"3","status":"eol","released_at":"2019-02-25","snapshot_path":"knowledge/versions/tech-konva/3.md","migration_url":"https://registry.npmjs.org/konva"},{"major":"4","status":"eol","released_at":"2019-08-05","snapshot_path":"knowledge/versions/tech-konva/4.md","migration_url":"https://registry.npmjs.org/konva"},{"major":"5","status":"eol","released_at":"2020-04-21","snapshot_path":"knowledge/versions/tech-konva/5.md","migration_url":"https://registry.npmjs.org/konva"},{"major":"6","status":"eol","released_at":"2020-05-08","snapshot_path":"knowledge/versions/tech-konva/6.md","migration_url":"https://registry.npmjs.org/konva"},{"major":"7","status":"eol","released_at":"2020-06-23","snapshot_path":"knowledge/versions/tech-konva/7.md","migration_url":"https://registry.npmjs.org/konva"},{"major":"8","status":"eol","released_at":"2021-05-21","snapshot_path":"knowledge/versions/tech-konva/8.md","migration_url":"https://registry.npmjs.org/konva"},{"major":"9","status":"unknown","released_at":"2023-04-14"},{"major":"10","status":"current","released_at":"2025-09-05"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Canvas 2D library with node-based scene graph for interactive graphics."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:react
    relation: integrates_with
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:vue
    relation: integrates_with
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:svelte
    relation: integrates_with
    status: unknown
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists konva version 10.14.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/konva", "source_tier": "tier2_registry_advisory", "version_scope": "10.14.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 3,898,158 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/konva", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms konva module formats esm (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/konva","source_tier":"tier2_registry_advisory","version_scope":"10.14.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:konva: maintainer.name, maintainer.type (source: https://registry.npmjs.org/konva).'
    source_url: https://registry.npmjs.org/konva
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship integrates_with tech:react for tech:konva: Official Konva homepage (clean Craft rendered capture, retry attempt; the first attempt''s capture was contaminated and discarded unread): ''Framework integrations - Use Konva with…'
    source_url: https://konvajs.org/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship integrates_with tech:vue for tech:konva: Official Konva homepage (clean Craft rendered capture, retry attempt): ''Framework integrations - Use Konva with JavaScript, React, Vue, Svelte, or Angular.'' Vue maps to exactly one…'
    source_url: https://konvajs.org/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship integrates_with tech:svelte for tech:konva: Official Konva homepage (clean Craft rendered capture, retry attempt): ''Framework integrations - Use Konva with JavaScript, React, Vue, Svelte, or Angular.'' Svelte maps to…'
    source_url: https://konvajs.org/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/konva). npm time: major 0 last published 2016-06-18; major 2 first published 2018-03-15; zero publishes since || npm time: major 1 last published…'
    source_url: https://registry.npmjs.org/konva
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "konva"
  install_command: "npm install konva"
  module_formats: ["esm"]
maintainer:
  name: lavrton
  type: unknown
---

# Konva

## Overview
Canvas 2D library with node-based scene graph for interactive graphics.

## When to use
- You are working on a npm project and need: Canvas 2D library with node-based scene graph for interactive graphics.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install konva
```

## Configuration and usage
See the upstream documentation at https://konvajs.org/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 10.14.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists konva version 10.14.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/konva | 2026-12-12 |
| `ev-002` | Demand evidence: 3,898,158 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/konva | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
