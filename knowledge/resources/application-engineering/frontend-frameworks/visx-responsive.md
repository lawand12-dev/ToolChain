---
schema_version: "2.0.0"
id: "tech:visx-responsive"
record_revision: 2
kind: "library"
name: "Visx Responsive"
aliases: []
summary: "VisX responsive helpers for chart sizing in React."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "@visx/responsive", github_repo: "airbnb/visx"}
links:
  official_site: null
  documentation: https://visx.airbnb.tech
  repository: https://github.com/airbnb/visx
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
versions: {"scheme":"semver","latest_stable":"4.0.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2020-09-16"},{"major":"1","status":"eol","released_at":"2020-09-22","snapshot_path":"knowledge/versions/tech-visx-responsive/1.md","migration_url":"https://registry.npmjs.org/%40visx%2Fresponsive"},{"major":"2","status":"eol","released_at":"2021-08-17","snapshot_path":"knowledge/versions/tech-visx-responsive/2.md","migration_url":"https://registry.npmjs.org/%40visx%2Fresponsive"},{"major":"3","status":"unknown","released_at":"2023-01-06"},{"major":"4","status":"current","released_at":"2026-06-11"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: VisX responsive helpers for chart sizing in React."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:types-react
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:react
    relation: requires
    status: verified
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @visx/responsive version 4.0.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@visx%2fresponsive", "source_tier": "tier2_registry_advisory", "version_scope": "4.0.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 11,833,251 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@visx/responsive", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms @visx/responsive module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40visx%2Fresponsive","source_tier":"tier2_registry_advisory","version_scope":"4.0.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:visx-responsive: links.repository (source: https://github.com/airbnb/visx).'
    source_url: https://github.com/airbnb/visx
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:visx-responsive: maintainer.name, maintainer.type (source: https://registry.npmjs.org/%40visx%2Fresponsive).'
    source_url: https://registry.npmjs.org/%40visx%2Fresponsive
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship integrates_with tech:types-react for tech:visx-responsive: npm registry marks optional peerDependency @types/react@^18.0.0 || ^19.0.0 for @visx/responsive@4.0.0 (explicitly supported framework integration) (source:…'
    source_url: https://registry.npmjs.org/%40visx%2Fresponsive
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:react for tech:visx-responsive: npm registry peerDependencies of @visx/responsive@4.0.0: react@^18.0.0 || ^19.0.0 (source: https://registry.npmjs.org/%40visx%2Fresponsive).'
    source_url: https://registry.npmjs.org/%40visx%2Fresponsive
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/%40visx%2Fresponsive). npm time: major 0 last published 2020-09-16; major 4 first published 2025-11-10; zero publishes since || npm time: major 1…'
    source_url: https://registry.npmjs.org/%40visx%2Fresponsive
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@visx/responsive"
  install_command: "npm install @visx/responsive"
  module_formats: ["esm", "cjs"]
maintainer:
  name: vx-hshoff
  type: unknown
---

# Visx Responsive

## Overview
VisX responsive helpers for chart sizing in React.

## When to use
- You are working on a npm project and need: VisX responsive helpers for chart sizing in React.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @visx/responsive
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
| `ev-001` | npm registry lists @visx/responsive version 4.0.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@visx%2fresponsive | 2026-12-12 |
| `ev-002` | Demand evidence: 11,833,251 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@visx/responsive | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
