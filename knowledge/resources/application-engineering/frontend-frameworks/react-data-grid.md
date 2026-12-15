---
schema_version: "2.0.0"
id: "tech:react-data-grid"
record_revision: 3
kind: "library"
name: "React Data Grid"
aliases: []
summary: "Excel-like grid component for React applications."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "react-data-grid", github_repo: "Comcast/react-data-grid"}
links:
  official_site: null
  documentation: https://comcast.github.io/react-data-grid/
  repository: "https://github.com/Comcast/react-data-grid"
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
  note: "Listed on the npm registry at version 7.0.0-beta.64 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"7.0.0-beta.64","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2015-03-12"},{"major":"1","status":"eol","released_at":"2016-06-26","snapshot_path":"knowledge/versions/tech-react-data-grid/1.md","migration_url":"https://registry.npmjs.org/react-data-grid"},{"major":"2","status":"eol","released_at":"2017-01-23","snapshot_path":"knowledge/versions/tech-react-data-grid/2.md","migration_url":"https://registry.npmjs.org/react-data-grid"},{"major":"3","status":"unknown","released_at":"2018-01-10"},{"major":"4","status":"unknown","released_at":"2018-04-20"},{"major":"5","status":"unknown","released_at":"2018-10-22"},{"major":"6","status":"unknown","released_at":"2018-11-30"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Excel-like grid component for React applications."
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
    evidence_ids: ["ev-006"]
  - target_id: "tech:react-virtualized"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "react-data-grid and react-virtualized both render large datasets in React; react-data-grid is a full data grid component while react-virtualized provides windowed list and table components."
    status: "conditional"
    evidence_ids: ["ev-004"]
  - target_id: "tech:tanstack-table"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "react-data-grid and TanStack Table both power React data tables; react-data-grid ships a rendered grid component while TanStack Table is headless."
    status: "conditional"
    evidence_ids: ["ev-003"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official Comcast/react-data-grid release v7.0.0-beta.64 confirms latest stable version 7.0.0-beta.64.", source_url: "https://github.com/Comcast/react-data-grid/releases/tag/v7.0.0-beta.64", source_tier: "tier1_official_primary", version_scope: "7.0.0-beta.64", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official Comcast/react-data-grid LICENSE states The MIT License (MIT) terms.", source_url: "https://raw.githubusercontent.com/Comcast/react-data-grid/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official README describes the DataGrid component as designed to handle large datasets efficiently with rich customization features.", source_url: "https://raw.githubusercontent.com/Comcast/react-data-grid/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official Comcast/react-data-grid repository contains the react-data-grid source code."
    source_url: "https://github.com/Comcast/react-data-grid"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Comcast/react-data-grid releases page publishes the 7.x release history."
    source_url: "https://github.com/Comcast/react-data-grid/releases"
    source_tier: "tier1_official_primary"
    version_scope: "7.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official package.json at HEAD lists react-data-grid version 7.0.0-beta.64 with react in peerDependencies."
    source_url: "https://raw.githubusercontent.com/Comcast/react-data-grid/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "7.0.0-beta.64"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official documentation for react-data-grid is published at https://comcast.github.io/react-data-grid/."
    source_url: "https://comcast.github.io/react-data-grid/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "react-data-grid"
  install_command: "npm install react-data-grid"
  module_formats: ["esm"]
maintainer:
  name: adazzle
  type: unknown
---

# React Data Grid

## Overview
Excel-like grid component for React applications.

## When to use
- You are working on a npm project and need: Excel-like grid component for React applications.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install react-data-grid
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
- Latest stable recorded at creation: 7.0.0-beta.64 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists react-data-grid version 7.0.0-beta.64 under license MIT (accessed 2026-12-12). | registry.npmjs.org/react-data-grid | 2026-12-12 |
| `ev-002` | Demand evidence: 822,953 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/react-data-grid | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
