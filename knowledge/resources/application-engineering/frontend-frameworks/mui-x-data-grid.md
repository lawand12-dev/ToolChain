---
schema_version: "2.0.0"
id: "tech:mui-x-data-grid"
record_revision: 3
kind: "library"
name: "MUI X Data Grid"
aliases: []
summary: "Material UI X data grid component for React tables."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "@mui/x-data-grid", github_repo: "mui/mui-x"}
links:
  official_site: "https://mui.com/x/react-data-grid/"
  documentation: "https://mui.com/x/react-data-grid/getting-started/"
  repository: "https://github.com/mui/mui-x"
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
  note: "Listed on the npm registry at version 9.19.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"9.19.0","lts":null,"tracked_majors":[{"major":"4","status":"eol","released_at":"2021-08-27"},{"major":"5","status":"eol","released_at":"2021-11-16","snapshot_path":"knowledge/versions/tech-mui-x-data-grid/5.md","migration_url":"https://registry.npmjs.org/%40mui%2Fx-data-grid"},{"major":"6","status":"unknown","released_at":"2023-03-03"},{"major":"7","status":"unknown","released_at":"2024-03-22"},{"major":"8","status":"unknown","released_at":"2025-04-17"},{"major":"9","status":"current","released_at":"2026-04-08"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Material UI X data grid component for React tables."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:clsx
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "MUI X Data Grid exposes TypeScript types for its grid API."
    status: "verified"
    evidence_ids: ["ev-003"]
  - target_id: "tech:react"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "MUI X Data Grid is a React component for tabular data."
    status: "verified"
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official mui/mui-x release v9.19.0 confirms MUI X Data Grid version 9.19.0 published.", source_url: "https://github.com/mui/mui-x/releases/tag/v9.19.0", source_tier: "tier1_official_primary", version_scope: "9.19.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official MUI X repository README describes MUI X and its usage.", source_url: "https://github.com/mui/mui-x/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official package.json manifest in the MUI X monorepo repository declares the MUI X monorepo package.", source_url: "https://github.com/mui/mui-x/blob/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official MUI X packages directory lists the monorepo packages of the mui-x repository."
    source_url: "https://github.com/mui/mui-x/tree/HEAD/packages"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official MUI X Data Grid documentation describes using MUI X Data Grid."
    source_url: "https://mui.com/x/react-data-grid/getting-started/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official MUI X Data Grid documentation describes using MUI X Data Grid."
    source_url: "https://mui.com/x/react-data-grid/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@mui/x-data-grid"
  install_command: "npm install @mui/x-data-grid"
  module_formats: ["esm", "cjs"]
maintainer:
  name: cherniavskii
  type: unknown
---

# MUI X Data Grid

## Overview
Material UI X data grid component for React tables.

## When to use
- You are working on a npm project and need: Material UI X data grid component for React tables.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @mui/x-data-grid
```

## Configuration and usage
See the upstream documentation at https://mui.com/x/react-data-grid/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 9.19.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @mui/x-data-grid version 9.19.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@mui%2fx-data-grid | 2026-12-12 |
| `ev-002` | Demand evidence: 4,820,990 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@mui/x-data-grid | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
