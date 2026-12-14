---
schema_version: "2.0.0"
id: "tech:visx-scale"
record_revision: 2
kind: "library"
name: "Visx Scale"
aliases: []
summary: "VisX scale utilities for chart axes in React visualizations."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "@visx/scale", github_repo: "airbnb/visx"}
links:
  official_site: null
  documentation: https://visx.airbnb.tech
  repository: "https://github.com/airbnb/visx"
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
  note: "Listed on the npm registry at version 4.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.0.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2020-09-16"},{"major":"1","status":"eol","released_at":"2020-09-22","snapshot_path":"knowledge/versions/tech-visx-scale/1.md","migration_url":"https://registry.npmjs.org/%40visx%2Fscale"},{"major":"2","status":"eol","released_at":"2021-08-17","snapshot_path":"knowledge/versions/tech-visx-scale/2.md","migration_url":"https://registry.npmjs.org/%40visx%2Fscale"},{"major":"3","status":"unknown","released_at":"2023-01-06"},{"major":"4","status":"current","released_at":"2026-06-11"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: VisX scale utilities for chart axes in React visualizations."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:preact
    relation: works_with
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:react
    relation: works_with
    status: verified
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @visx/scale version 4.0.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@visx%2fscale", "source_tier": "tier2_registry_advisory", "version_scope": "4.0.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 13,315,202 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@visx/scale", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms @visx/scale module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40visx%2Fscale","source_tier":"tier2_registry_advisory","version_scope":"4.0.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:visx-scale: maintainer.name, maintainer.type (source: https://registry.npmjs.org/%40visx%2Fscale).'
    source_url: https://registry.npmjs.org/%40visx%2Fscale
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:visx-scale: links.documentation (source: https://github.com/airbnb/visx).'
    source_url: https://github.com/airbnb/visx
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:preact for tech:visx-scale: README FAQ: "Does visx work with preact? yup! alias react..." (source: https://raw.githubusercontent.com/airbnb/visx/master/README.md).'
    source_url: https://raw.githubusercontent.com/airbnb/visx/master/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:react for tech:visx-scale: README states visx "combines the power of d3 to generate your visualization with the benefits of react for updating the DOM". (source:…'
    source_url: https://raw.githubusercontent.com/airbnb/visx/master/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/%40visx%2Fscale). npm time: major 0 last published 2020-09-16; major 3 first published 2023-01-06; zero publishes since || npm time: major 1 last…'
    source_url: https://registry.npmjs.org/%40visx%2Fscale
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@visx/scale"
  install_command: "npm install @visx/scale"
  module_formats: ["esm", "cjs"]
maintainer:
  name: vx-hshoff
  type: unknown
---

# Visx Scale

## Overview
VisX scale utilities for chart axes in React visualizations.

## When to use
- You are working on a npm project and need: VisX scale utilities for chart axes in React visualizations.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @visx/scale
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
- Latest stable recorded at creation: 4.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @visx/scale version 4.0.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@visx%2fscale | 2026-12-12 |
| `ev-002` | Demand evidence: 13,315,202 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@visx/scale | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
