---
schema_version: "2.0.0"
id: "tech:react-three-fiber"
record_revision: 1
kind: "framework"
name: "React Three Fiber"
aliases: []
summary: "React renderer for Three.js enabling declarative 3D scenes in React."
primary_category: "application-engineering"
subcategory: "game-development"
tags: ["open-source"]
external_ids: {npm_package: "@react-three/fiber", github_repo: "pmndrs/react-three-fiber"}
links:
  official_site: null
  documentation: https://docs.pmnd.rs/react-three-fiber
  repository: "https://github.com/pmndrs/react-three-fiber"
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
  note: "Listed on the npm registry at version 9.8.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"9.8.2","lts":null,"tracked_majors":[{"major":"2","status":"eol","released_at":"2019-04-02"},{"major":"4","status":"eol","released_at":"2020-04-21","snapshot_path":"knowledge/versions/tech-react-three-fiber/4.md","migration_url":"https://api.github.com/repos/pmndrs/react-three-fiber/releases?per_page=100&page=1"},{"major":"5","status":"eol","released_at":"2020-09-24","snapshot_path":"knowledge/versions/tech-react-three-fiber/5.md","migration_url":"https://registry.npmjs.org/%40react-three%2Ffiber"},{"major":"6","status":"eol","released_at":"2021-03-29","snapshot_path":"knowledge/versions/tech-react-three-fiber/6.md","migration_url":"https://registry.npmjs.org/%40react-three%2Ffiber"},{"major":"8","status":"unknown","released_at":"2022-03-30"},{"major":"9","status":"current","released_at":"2025-02-19"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: React renderer for Three.js enabling declarative 3D scenes in React."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:zustand
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @react-three/fiber version 9.8.2 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@react-three%2ffiber", "source_tier": "tier2_registry_advisory", "version_scope": "9.8.2", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 9,366,990 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@react-three/fiber", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:react-three-fiber: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/pmndrs/react-three-fiber).'
    source_url: https://github.com/pmndrs/react-three-fiber
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:zustand for tech:react-three-fiber: npm registry dependencies of @react-three/fiber@9.8.2: zustand ^5.0.3 (source: https://registry.npmjs.org/%40react-three%2Ffiber).'
    source_url: https://registry.npmjs.org/%40react-three%2Ffiber
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:react-three-fiber: versions.tracked_majors (source: https://github.com/pmndrs/react-three-fiber/releases).'
    source_url: https://github.com/pmndrs/react-three-fiber/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/pmndrs/react-three-fiber). README for pmndrs/react-three-fiber describes “React renderer for Three.js enabling declarative 3D scenes in React.”; model/capabilities…'
    source_url: https://github.com/pmndrs/react-three-fiber
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/%40react-three%2Ffiber). npm time: major 5 last published 2021-01-23; major 9 first published 2022-08-02; zero publishes since || npm time: major…'
    source_url: https://registry.npmjs.org/%40react-three%2Ffiber
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-008
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://api.github.com/repos/pmndrs/react-three-fiber/releases?per_page=100&page=1). github releases pmndrs/react-three-fiber: major 2 last tag v2.0.0 published 2019-04-02;…'
    source_url: https://api.github.com/repos/pmndrs/react-three-fiber/releases?per_page=100&page=1
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: pmndrs
  type: company
  url: https://github.com/pmndrs
spec:
  domain: threejs_react_renderer
  primary_languages:
    - TypeScript
  rendering_or_execution_model: React renderer for Three.js enabling declarative 3D scenes in React
  install_command: npm install @react-three/fiber
  routing_model: null
  deployment_targets:
    - web
  built_in_capabilities:
    - threejs_scenes
    - react_reconciler
    - declarative_3d
  starter_cli: null
---

# React Three Fiber

## Overview
React renderer for Three.js enabling declarative 3D scenes in React.

## When to use
- You are working on a npm project and need: React renderer for Three.js enabling declarative 3D scenes in React.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @react-three/fiber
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
- Latest stable recorded at creation: 9.8.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @react-three/fiber version 9.8.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@react-three%2ffiber | 2026-12-12 |
| `ev-002` | Demand evidence: 9,366,990 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@react-three/fiber | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
