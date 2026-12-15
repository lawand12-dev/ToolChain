---
schema_version: "2.0.0"
id: "tech:recharts"
record_revision: 3
kind: "library"
name: "Recharts"
aliases: []
summary: "Composable charting library built on React components and D3 helpers."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: [open-source]
external_ids: {npm_package: "recharts", github_repo: "recharts/recharts"}
links:
  official_site: null
  documentation: "https://github.com/recharts/recharts/blob/HEAD/README.md"
  repository: "https://github.com/recharts/recharts"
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
  note: "Listed on the npm registry at version 3.11.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.11.3","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2015-08-07"},{"major":"1","status":"eol","released_at":"2018-07-05","snapshot_path":"knowledge/versions/tech-recharts/1.md","migration_url":"https://registry.npmjs.org/recharts"},{"major":"2","status":"unknown","released_at":"2020-12-29"},{"major":"3","status":"current","released_at":"2025-06-23"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Composable charting library built on React components and D3 helpers."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:redux-toolkit
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:eventemitter3
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:immer
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:react-redux
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official recharts/recharts LICENSE file states MIT license terms for the project.", source_url: "https://raw.githubusercontent.com/recharts/recharts/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official recharts/recharts repository is the project repository presenting the recharts source.", source_url: "https://github.com/recharts/recharts", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official recharts/recharts release v3.11.3 publishes version 3.11.3 of the project.", source_url: "https://github.com/recharts/recharts/releases/tag/v3.11.3", source_tier: "tier1_official_primary", version_scope: "3.11.3", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official recharts/recharts repository presents the recharts project maintained in that repository."
    source_url: "https://github.com/recharts/recharts"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official recharts/recharts package.json manifest at HEAD lists @reduxjs/toolkit in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/recharts/recharts/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official recharts/recharts package.json manifest at HEAD lists eventemitter3 in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/recharts/recharts/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official recharts/recharts package.json manifest at HEAD lists immer in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/recharts/recharts/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official recharts/recharts package.json manifest at HEAD lists react-redux in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/recharts/recharts/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official recharts/recharts releases page lists versioned releases of the recharts project."
    source_url: "https://github.com/recharts/recharts/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "recharts"
  install_command: "npm install recharts"
  module_formats: ["esm", "cjs"]
maintainer:
  name: nikolasrieble
  type: unknown
---

# Recharts

## Overview
Composable charting library built on React components and D3 helpers.

## When to use
- You are working on a npm project and need: Composable charting library built on React components and D3 helpers.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install recharts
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
- Latest stable recorded at creation: 3.11.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists recharts version 3.11.3 under license MIT (accessed 2026-12-12). | registry.npmjs.org/recharts | 2026-12-12 |
| `ev-002` | Demand evidence: 71,889,657 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/recharts | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
