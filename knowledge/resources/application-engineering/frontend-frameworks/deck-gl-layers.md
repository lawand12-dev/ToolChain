---
schema_version: "2.0.0"
id: "tech:deck-gl-layers"
record_revision: 2
kind: "library"
name: "deck.gl Layers"
aliases: []
summary: "Deck.gl layers for geospatial and data visualization rendering."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "@deck.gl/layers", github_repo: "visgl/deck"}
links:
  official_site: "https://deck.gl"
  documentation: null
  repository: https://github.com/visgl/deck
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
  note: "Listed on the npm registry at version 9.4.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"9.4.2","lts":null,"tracked_majors":[{"major":"5","status":"eol","released_at":"2018-06-01"},{"major":"6","status":"eol","released_at":"2018-07-18","snapshot_path":"knowledge/versions/tech-deck-gl-layers/6.md","migration_url":"https://registry.npmjs.org/%40deck.gl%2Flayers"},{"major":"7","status":"eol","released_at":"2019-04-19","snapshot_path":"knowledge/versions/tech-deck-gl-layers/7.md","migration_url":"https://registry.npmjs.org/%40deck.gl%2Flayers"},{"major":"8","status":"unknown","released_at":"2019-12-22"},{"major":"9","status":"current","released_at":"2024-03-21"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Deck.gl layers for geospatial and data visualization rendering."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:deck-gl-core
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @deck.gl/layers version 9.4.2 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@deck.gl%2flayers", "source_tier": "tier2_registry_advisory", "version_scope": "9.4.2", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 1,688,431 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@deck.gl/layers", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms @deck.gl/layers module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40deck.gl%2Flayers","source_tier":"tier2_registry_advisory","version_scope":"9.4.2","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:deck-gl-layers: maintainer.name, maintainer.type (source: https://registry.npmjs.org/%40deck.gl%2Flayers).'
    source_url: https://registry.npmjs.org/%40deck.gl%2Flayers
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:deck-gl-layers: links.repository (source: https://github.com/visgl/deck).'
    source_url: https://github.com/visgl/deck
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:deck-gl-core for tech:deck-gl-layers: npm registry peerDependencies of @deck.gl/layers@9.4.2: @deck.gl/core@~9.4.0 (source: https://registry.npmjs.org/%40deck.gl%2Flayers).'
    source_url: https://registry.npmjs.org/%40deck.gl%2Flayers
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/%40deck.gl%2Flayers). npm time: major 5 last published 2018-11-02; major 8 first published 2019-12-10; zero publishes since || npm time: major 6…'
    source_url: https://registry.npmjs.org/%40deck.gl%2Flayers
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@deck.gl/layers"
  install_command: "npm install @deck.gl/layers"
  module_formats: ["esm", "cjs"]
maintainer:
  name: pessimistress
  type: unknown
---

# deck.gl Layers

## Overview
Deck.gl layers for geospatial and data visualization rendering.

## When to use
- You are working on a npm project and need: Deck.gl layers for geospatial and data visualization rendering.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @deck.gl/layers
```

## Configuration and usage
See the upstream documentation at https://deck.gl; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 9.4.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @deck.gl/layers version 9.4.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@deck.gl%2flayers | 2026-12-12 |
| `ev-002` | Demand evidence: 1,688,431 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@deck.gl/layers | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
