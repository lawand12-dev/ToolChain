---
schema_version: "2.0.0"
id: "tech:react-chartjs-2"
record_revision: 3
kind: "library"
name: "React Chartjs 2"
aliases: []
summary: "ReactChartjs2 wrapper components for Chart.js in React."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "react-chartjs-2", github_repo: "reactchartjs/react-chartjs-2"}
links:
  official_site: "https://react-chartjs-2.js.org"
  documentation: "https://github.com/reactchartjs/react-chartjs-2/blob/HEAD/README.md"
  repository: "https://github.com/reactchartjs/react-chartjs-2"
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
  note: "Listed on the npm registry at version 6.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"6.0.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2016-05-06"},{"major":"2","status":"eol","released_at":"2017-01-09","snapshot_path":"knowledge/versions/tech-react-chartjs-2/2.md","migration_url":"https://registry.npmjs.org/react-chartjs-2"},{"major":"3","status":"eol","released_at":"2021-04-21","snapshot_path":"knowledge/versions/tech-react-chartjs-2/3.md","migration_url":"https://registry.npmjs.org/react-chartjs-2"},{"major":"4","status":"eol","released_at":"2021-11-22","snapshot_path":"knowledge/versions/tech-react-chartjs-2/4.md","migration_url":"https://registry.npmjs.org/react-chartjs-2"},{"major":"5","status":"unknown","released_at":"2022-11-17"},{"major":"6","status":"current","released_at":"2026-11-30"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: ReactChartjs2 wrapper components for Chart.js in React."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:react
    relation: requires
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: tech:chart-js
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "react-chartjs-2 ships TypeScript types for use from TypeScript React code."
    status: "verified"
    evidence_ids: ["ev-003"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE file in the react-chartjs-2 repository states MIT terms.", source_url: "https://github.com/reactchartjs/react-chartjs-2/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official react-chartjs-2 repository README describes react-chartjs-2 and its usage.", source_url: "https://github.com/reactchartjs/react-chartjs-2/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official package.json manifest in the react-chartjs-2 repository declares the react-chartjs-2 package.", source_url: "https://github.com/reactchartjs/react-chartjs-2/blob/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official reactchartjs/react-chartjs-2 releases page lists published react-chartjs-2 releases."
    source_url: "https://github.com/reactchartjs/react-chartjs-2/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official package.json manifest in the react-chartjs-2 repository declares the react-chartjs-2 package and its dependencies."
    source_url: "https://github.com/reactchartjs/react-chartjs-2/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official react-chartjs-2 repository README describes react-chartjs-2 usage and integration."
    source_url: "https://github.com/reactchartjs/react-chartjs-2/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official reactchartjs/react-chartjs-2 release v6.0.0 confirms react-chartjs-2 version 6.0.0 published."
    source_url: "https://github.com/reactchartjs/react-chartjs-2/releases/tag/v6.0.0"
    source_tier: "tier1_official_primary"
    version_scope: "6.0.0"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "react-chartjs-2"
  install_command: "npm install react-chartjs-2"
  module_formats: ["esm"]
maintainer:
  name: dangreen
  type: unknown
---

# React Chartjs 2

## Overview
ReactChartjs2 wrapper components for Chart.js in React.

## When to use
- You are working on a npm project and need: ReactChartjs2 wrapper components for Chart.js in React.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install react-chartjs-2
```

## Configuration and usage
See the upstream documentation at https://react-chartjs-2.js.org; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 6.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists react-chartjs-2 version 6.0.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/react-chartjs-2 | 2026-12-12 |
| `ev-002` | Demand evidence: 6,624,212 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/react-chartjs-2 | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
