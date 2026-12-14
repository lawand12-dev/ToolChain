---
schema_version: "2.0.0"
id: "tech:gltf-transform-core"
record_revision: 2
kind: "library"
name: "glTF Transform"
aliases: []
summary: "glTF model transformation library for optimizing 3D assets."
primary_category: "application-engineering"
subcategory: "game-development"
tags: ["open-source"]
external_ids: {npm_package: "@gltf-transform/core"}
links:
  official_site: "https://gltf-transform.dev/"
  documentation: null
  repository: null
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
  note: "Listed on the npm registry at version 4.5.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.5.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2018-12-19"},{"major":"1","status":"eol","released_at":"2021-10-13","snapshot_path":"knowledge/versions/tech-gltf-transform-core/1.md","migration_url":"https://registry.npmjs.org/%40gltf-transform%2Fcore"},{"major":"2","status":"unknown","released_at":"2022-01-29"},{"major":"3","status":"unknown","released_at":"2023-02-16"},{"major":"4","status":"current","released_at":"2024-05-07"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: glTF model transformation library for optimizing 3D assets."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:nodejs
    relation: works_with
    status: unknown
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @gltf-transform/core version 4.5.1 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@gltf-transform%2fcore", "source_tier": "tier2_registry_advisory", "version_scope": "4.5.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 1,960,728 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@gltf-transform/core", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms @gltf-transform/core module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40gltf-transform%2Fcore","source_tier":"tier2_registry_advisory","version_scope":"4.5.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:gltf-transform-core: maintainer.name, maintainer.type (source: https://registry.npmjs.org/%40gltf-transform%2Fcore).'
    source_url: https://registry.npmjs.org/%40gltf-transform%2Fcore
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:nodejs for tech:gltf-transform-core: Official glTF Transform homepage (clean Craft capture): ''Because the core SDK is compatible with both Node.js and Web, glTF Transform may be used to develop offline…'
    source_url: https://gltf-transform.dev/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/%40gltf-transform%2Fcore). npm time: major 0 last published 2021-10-05; major 3 first published 2022-12-21; zero publishes since || npm time: maj…'
    source_url: https://registry.npmjs.org/%40gltf-transform%2Fcore
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@gltf-transform/core"
  install_command: "npm install @gltf-transform/core"
  module_formats: ["esm", "cjs"]
maintainer:
  name: donmccurdy
  type: unknown
---

# glTF Transform

## Overview
glTF model transformation library for optimizing 3D assets.

## When to use
- You are working on a npm project and need: glTF model transformation library for optimizing 3D assets.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @gltf-transform/core
```

## Configuration and usage
See the upstream documentation at https://gltf-transform.dev/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 4.5.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @gltf-transform/core version 4.5.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@gltf-transform%2fcore | 2026-12-12 |
| `ev-002` | Demand evidence: 1,960,728 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@gltf-transform/core | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
