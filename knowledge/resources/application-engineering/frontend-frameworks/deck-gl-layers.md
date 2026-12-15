---
schema_version: "2.0.0"
id: "tech:deck-gl-layers"
record_revision: 3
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
  documentation: "https://github.com/visgl/deck.gl/blob/HEAD/README.md"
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
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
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
  - target_id: "tech:luma"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "@deck.gl/layers builds on luma.gl WebGL rendering within the deck.gl stack."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "@deck.gl/layers is consumed from TypeScript code in deck.gl applications."
    status: "verified"
    evidence_ids: ["ev-003"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE file in the @deck.gl/layers repository states MIT terms.", source_url: "https://github.com/visgl/deck.gl/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official @deck.gl/layers repository README describes @deck.gl/layers and its usage.", source_url: "https://github.com/visgl/deck.gl/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official package.json manifest in the @deck.gl/layers repository declares the @deck.gl/layers package.", source_url: "https://github.com/visgl/deck.gl/blob/HEAD/modules/layers/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official visgl/deck.gl releases page lists published @deck.gl/layers releases."
    source_url: "https://github.com/visgl/deck.gl/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official visgl/deck.gl repository presents the @deck.gl/layers project."
    source_url: "https://github.com/visgl/deck.gl"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official package.json manifest in the @deck.gl/layers repository declares the @deck.gl/layers package and its dependencies."
    source_url: "https://github.com/visgl/deck.gl/blob/HEAD/modules/layers/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official visgl/deck.gl release v9.4.2 confirms @deck.gl/layers version 9.4.2 published."
    source_url: "https://github.com/visgl/deck.gl/releases/tag/v9.4.2"
    source_tier: "tier1_official_primary"
    version_scope: "9.4.2"
    observed_at: "2026-12-15"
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
