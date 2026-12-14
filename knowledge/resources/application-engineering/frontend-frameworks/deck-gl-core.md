---
schema_version: "2.0.0"
id: "tech:deck-gl-core"
record_revision: 2
kind: "library"
name: "deck.gl Core"
aliases: []
summary: "Deck.gl core framework for WebGL-powered data visualization."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "@deck.gl/core", github_repo: "visgl/deck"}
links:
  official_site: "https://deck.gl"
  documentation: null
  repository: "https://github.com/visgl/deck"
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
versions: {"scheme":"semver","latest_stable":"9.4.2","lts":null,"tracked_majors":[{"major":"5","status":"eol","released_at":"2018-04-24"},{"major":"6","status":"eol","released_at":"2018-07-18","snapshot_path":"knowledge/versions/tech-deck-gl-core/6.md","migration_url":"https://registry.npmjs.org/%40deck.gl%2Fcore"},{"major":"7","status":"eol","released_at":"2019-04-19","snapshot_path":"knowledge/versions/tech-deck-gl-core/7.md","migration_url":"https://registry.npmjs.org/%40deck.gl%2Fcore"},{"major":"8","status":"unknown","released_at":"2019-12-22"},{"major":"9","status":"current","released_at":"2024-03-21"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Deck.gl core framework for WebGL-powered data visualization."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:react
    relation: works_with
    status: conditional
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @deck.gl/core version 9.4.2 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@deck.gl%2fcore", "source_tier": "tier2_registry_advisory", "version_scope": "9.4.2", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 1,745,187 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@deck.gl/core", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms @deck.gl/core module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40deck.gl%2Fcore","source_tier":"tier2_registry_advisory","version_scope":"9.4.2","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:deck-gl-core: maintainer.name, maintainer.type (source: https://registry.npmjs.org/%40deck.gl%2Fcore).'
    source_url: https://registry.npmjs.org/%40deck.gl%2Fcore
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:react for tech:deck-gl-core: Official deck.gl React docs: "This module integrates deck.gl with React" (@deck.gl/react wraps @deck.gl/core Deck) (source: https://deck.gl/docs/api-reference/react/overview).'
    source_url: https://deck.gl/docs/api-reference/react/overview
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/%40deck.gl%2Fcore). npm time: major 5 last published 2018-11-02; major 8 first published 2019-12-10; zero publishes since || npm time: major 6 la…'
    source_url: https://registry.npmjs.org/%40deck.gl%2Fcore
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@deck.gl/core"
  install_command: "npm install @deck.gl/core"
  module_formats: ["esm", "cjs"]
maintainer:
  name: pessimistress
  type: unknown
---

# deck.gl Core

## Overview
Deck.gl core framework for WebGL-powered data visualization.

## When to use
- You are working on a npm project and need: Deck.gl core framework for WebGL-powered data visualization.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @deck.gl/core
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
| `ev-001` | npm registry lists @deck.gl/core version 9.4.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@deck.gl%2fcore | 2026-12-12 |
| `ev-002` | Demand evidence: 1,745,187 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@deck.gl/core | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
