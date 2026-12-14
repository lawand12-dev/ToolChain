---
schema_version: "2.0.0"
id: "tech:react-three-drei"
record_revision: 2
kind: "library"
name: "drei"
aliases: []
summary: "Helper components and tools for React Three Fiber scenes."
primary_category: "application-engineering"
subcategory: "game-development"
tags: ["open-source"]
external_ids: {npm_package: "@react-three/drei", github_repo: "pmndrs/drei"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/pmndrs/drei"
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
  note: "Listed on the npm registry at version 10.7.9 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"10.7.9","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2020-09-26"},{"major":"2","status":"eol","released_at":"2020-10-02","snapshot_path":"knowledge/versions/tech-react-three-drei/2.md","migration_url":"https://registry.npmjs.org/%40react-three%2Fdrei"},{"major":"3","status":"eol","released_at":"2021-01-28","snapshot_path":"knowledge/versions/tech-react-three-drei/3.md","migration_url":"https://registry.npmjs.org/%40react-three%2Fdrei"},{"major":"4","status":"eol","released_at":"2021-03-29","snapshot_path":"knowledge/versions/tech-react-three-drei/4.md","migration_url":"https://registry.npmjs.org/%40react-three%2Fdrei"},{"major":"5","status":"eol","released_at":"2021-05-17","snapshot_path":"knowledge/versions/tech-react-three-drei/5.md","migration_url":"https://registry.npmjs.org/%40react-three%2Fdrei"},{"major":"6","status":"eol","released_at":"2021-06-06","snapshot_path":"knowledge/versions/tech-react-three-drei/6.md","migration_url":"https://registry.npmjs.org/%40react-three%2Fdrei"},{"major":"7","status":"eol","released_at":"2021-06-23","snapshot_path":"knowledge/versions/tech-react-three-drei/7.md","migration_url":"https://registry.npmjs.org/%40react-three%2Fdrei"},{"major":"8","status":"eol","released_at":"2021-12-11","snapshot_path":"knowledge/versions/tech-react-three-drei/8.md","migration_url":"https://registry.npmjs.org/%40react-three%2Fdrei"},{"major":"9","status":"unknown","released_at":"2022-03-30"},{"major":"10","status":"current","released_at":"2025-02-19"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Helper components and tools for React Three Fiber scenes."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:mediapipe-tasks-vision
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:camera-controls
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:cross-env
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:maath
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:three-mesh-bvh
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:three-stdlib
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:zustand
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @react-three/drei version 10.7.9 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@react-three%2fdrei", "source_tier": "tier2_registry_advisory", "version_scope": "10.7.9", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 6,233,130 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@react-three/drei", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms @react-three/drei module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40react-three%2Fdrei","source_tier":"tier2_registry_advisory","version_scope":"10.7.9","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:react-three-drei: maintainer.name, maintainer.type (source: https://registry.npmjs.org/%40react-three%2Fdrei).'
    source_url: https://registry.npmjs.org/%40react-three%2Fdrei
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:mediapipe-tasks-vision for tech:react-three-drei: npm registry dependencies of @react-three/drei@10.7.9: 0.10.17 (source: https://registry.npmjs.org/%40react-three%2Fdrei).'
    source_url: https://registry.npmjs.org/%40react-three%2Fdrei
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:camera-controls for tech:react-three-drei: npm registry dependencies of @react-three/drei@10.7.9: ^3.1.0 (source: https://registry.npmjs.org/%40react-three%2Fdrei).'
    source_url: https://registry.npmjs.org/%40react-three%2Fdrei
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:cross-env for tech:react-three-drei: npm registry dependencies of @react-three/drei@10.7.9: ^7.0.3 (source: https://registry.npmjs.org/%40react-three%2Fdrei).'
    source_url: https://registry.npmjs.org/%40react-three%2Fdrei
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:maath for tech:react-three-drei: npm registry dependencies of @react-three/drei@10.7.9: ^0.10.8 (source: https://registry.npmjs.org/%40react-three%2Fdrei).'
    source_url: https://registry.npmjs.org/%40react-three%2Fdrei
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:three-mesh-bvh for tech:react-three-drei: npm registry dependencies of @react-three/drei@10.7.9: ^0.8.3 (source: https://registry.npmjs.org/%40react-three%2Fdrei).'
    source_url: https://registry.npmjs.org/%40react-three%2Fdrei
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:three-stdlib for tech:react-three-drei: npm registry dependencies of @react-three/drei@10.7.9: ^2.35.6 (source: https://registry.npmjs.org/%40react-three%2Fdrei).'
    source_url: https://registry.npmjs.org/%40react-three%2Fdrei
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:zustand for tech:react-three-drei: npm registry dependencies of @react-three/drei@10.7.9: ^5.0.1 (source: https://registry.npmjs.org/%40react-three%2Fdrei).'
    source_url: https://registry.npmjs.org/%40react-three%2Fdrei
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/%40react-three%2Fdrei). npm time: major 1 last published 2020-10-02; major 8 first published 2021-12-11; zero publishes since || npm time: major…'
    source_url: https://registry.npmjs.org/%40react-three%2Fdrei
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@react-three/drei"
  install_command: "npm install @react-three/drei"
  module_formats: ["esm", "cjs"]
maintainer:
  name: gsimone
  type: unknown
---

# drei

## Overview
Helper components and tools for React Three Fiber scenes.

## When to use
- You are working on a npm project and need: Helper components and tools for React Three Fiber scenes.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @react-three/drei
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
- Latest stable recorded at creation: 10.7.9 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @react-three/drei version 10.7.9 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@react-three%2fdrei | 2026-12-12 |
| `ev-002` | Demand evidence: 6,233,130 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@react-three/drei | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
