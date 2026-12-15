---
schema_version: "2.0.0"
id: "tech:visx-scale"
record_revision: 3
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
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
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
  - target_id: "tech:d3"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Visx uses d3 for calculations and math under its React components, per the visx README."
    status: "verified"
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official airbnb/visx release v4.0.0 confirms @visx/scale version 4.0.0.", source_url: "https://github.com/airbnb/visx/releases/tag/v4.0.0", source_tier: "tier1_official_primary", version_scope: "4.0.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official Visx site documents the visx low-level visualization component packages for React.", source_url: "https://visx.airbnb.tech", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official @visx/scale package.json at v4.0.0 identifies the package as @visx/scale version 4.0.0.", source_url: "https://raw.githubusercontent.com/airbnb/visx/v4.0.0/packages/visx-scale/package.json", source_tier: "tier1_official_primary", version_scope: "4.0.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official airbnb/visx LICENSE file states MIT License terms for the visx packages."
    source_url: "https://raw.githubusercontent.com/airbnb/visx/HEAD/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official airbnb/visx repository is the monorepo containing the @visx/scale package."
    source_url: "https://github.com/airbnb/visx"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official visx README FAQ states visx works with Preact by aliasing react to preact/compat."
    source_url: "https://raw.githubusercontent.com/airbnb/visx/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official visx README states visx combines the power of d3 with the benefits of React for updating the DOM."
    source_url: "https://raw.githubusercontent.com/airbnb/visx/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official airbnb/visx releases page publishes the 4.x release history for visx packages."
    source_url: "https://github.com/airbnb/visx/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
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
