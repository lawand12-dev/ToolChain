---
schema_version: "2.0.0"
id: "tech:react-konva"
record_revision: 2
kind: "library"
name: "React Konva"
aliases: []
summary: "React bindings for Konva canvas library."
primary_category: "application-engineering"
subcategory: "game-development"
tags: ["open-source"]
external_ids: {npm_package: "react-konva", github_repo: "konvajs/react-konva"}
links:
  official_site: "https://konvajs.org/docs/react/index.html"
  documentation: null
  repository: "https://github.com/konvajs/react-konva"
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
  note: "Listed on the npm registry at version 19.3.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"19.3.2","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2015-04-22"},{"major":"1","status":"eol","released_at":"2016-06-02","snapshot_path":"knowledge/versions/tech-react-konva/1.md","migration_url":"https://registry.npmjs.org/react-konva"},{"major":"16","status":"eol","released_at":"2018-10-11","snapshot_path":"knowledge/versions/tech-react-konva/16.md","migration_url":"https://registry.npmjs.org/react-konva"},{"major":"18","status":"unknown","released_at":"2022-05-05"},{"major":"19","status":"current","released_at":"2024-12-06"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: React bindings for Konva canvas library."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:konva
    relation: requires
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: tech:react
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists react-konva version 19.3.2 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/react-konva", "source_tier": "tier2_registry_advisory", "version_scope": "19.3.2", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 2,784,425 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/react-konva", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms react-konva module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/react-konva","source_tier":"tier2_registry_advisory","version_scope":"19.3.2","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:react-konva: maintainer.name, maintainer.type (source: https://registry.npmjs.org/react-konva).'
    source_url: https://registry.npmjs.org/react-konva
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:konva for tech:react-konva: npm registry peerDependencies of react-konva@19.3.2: konva@^8.0.1 || ^7.2.5 || ^9.0.0 || ^10.0.0 (source: https://registry.npmjs.org/react-konva).'
    source_url: https://registry.npmjs.org/react-konva
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:react for tech:react-konva: npm registry peerDependencies of react-konva@19.3.2: react@^19.3.0 (source: https://registry.npmjs.org/react-konva).'
    source_url: https://registry.npmjs.org/react-konva
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/react-konva). npm time: major 0 last published 2016-05-31; major 16 first published 2018-10-11; zero publishes since || npm time: major 1 last pu…'
    source_url: https://registry.npmjs.org/react-konva
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "react-konva"
  install_command: "npm install react-konva"
  module_formats: ["esm", "cjs"]
maintainer:
  name: lavrton
  type: unknown
---

# React Konva

## Overview
React bindings for Konva canvas library.

## When to use
- You are working on a npm project and need: React bindings for Konva canvas library.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install react-konva
```

## Configuration and usage
See the upstream documentation at https://konvajs.org/docs/react/index.html; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 19.3.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists react-konva version 19.3.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/react-konva | 2026-12-12 |
| `ev-002` | Demand evidence: 2,784,425 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/react-konva | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
