---
schema_version: "2.0.0"
id: "tech:vega"
record_revision: 3
kind: "library"
name: "Vega"
aliases: []
summary: "Data visualization grammar for declarative interactive charts."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "vega", github_repo: "vega/vega"}
links:
  official_site: "https://github.com/vega/vega/tree/main/packages/vega#readme"
  documentation: https://vega.github.io/vega
  repository: "https://github.com/vega/vega"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD-3-Clause", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD-3-Clause licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 6.4.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"6.4.2","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2013-04-02"},{"major":"2","status":"eol","released_at":"2015-07-13","snapshot_path":"knowledge/versions/tech-vega/2.md","migration_url":"https://registry.npmjs.org/vega"},{"major":"3","status":"eol","released_at":"2017-08-10","snapshot_path":"knowledge/versions/tech-vega/3.md","migration_url":"https://registry.npmjs.org/vega"},{"major":"4","status":"eol","released_at":"2018-07-03","snapshot_path":"knowledge/versions/tech-vega/4.md","migration_url":"https://registry.npmjs.org/vega"},{"major":"5","status":"unknown","released_at":"2019-03-05"},{"major":"6","status":"current","released_at":"2025-03-27"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Data visualization grammar for declarative interactive charts."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:d3
    relation: works_with
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: tech:vega-lite
    relation: works_with
    status: verified
    evidence_ids: ["ev-008"]
  - target_id: "tech:echarts"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Vega and ECharts both render interactive visualizations in the browser; Vega uses a declarative JSON grammar while ECharts uses option configurations."
    status: "conditional"
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official vega/vega LICENSE file contains BSD redistribution terms under University of Washington Interactive Data Lab copyright.", source_url: "https://raw.githubusercontent.com/vega/vega/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official vega/vega release v6.4.2 is the vega 6.4.2 release recorded for this package.", source_url: "https://github.com/vega/vega/releases/tag/v6.4.2", source_tier: "tier1_official_primary", version_scope: "6.4.2", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official packages/vega/package.json at tag v6.4.2 sets name vega, version 6.4.2, license BSD-3-Clause, type module and description The Vega visualization grammar.", source_url: "https://raw.githubusercontent.com/vega/vega/v6.4.2/packages/vega/package.json", source_tier: "tier1_official_primary", version_scope: "6.4.2", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official Vega README describes Vega as a visualization grammar, a declarative format for creating interactive visualizations."
    source_url: "https://raw.githubusercontent.com/vega/vega/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Vega documentation and examples are published at vega.github.io/vega."
    source_url: "https://vega.github.io/vega/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official vega/vega releases page lists the 6.x release history for this package."
    source_url: "https://github.com/vega/vega/releases"
    source_tier: "tier1_official_primary"
    version_scope: "6.x"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Vega documentation states Vega uses D3 heavily within its implementation."
    source_url: "https://vega.github.io/vega/about/vega-and-d3/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Vega-Lite site states Vega-Lite provides a more concise way to author common visualizations compared to Vega."
    source_url: "https://vega.github.io/vega-lite/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official Apache ECharts website is published at echarts.apache.org."
    source_url: "https://echarts.apache.org/en/index.html"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "vega"
  install_command: "npm install vega"
  module_formats: ["esm"]
maintainer:
  name: domoritz
  type: unknown
---

# Vega

## Overview
Data visualization grammar for declarative interactive charts.

## When to use
- You are working on a npm project and need: Data visualization grammar for declarative interactive charts.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install vega
```

## Configuration and usage
See the upstream documentation at https://github.com/vega/vega/tree/main/packages/vega#readme; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 6.4.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists vega version 6.4.2 under license BSD-3-Clause (accessed 2026-12-12). | registry.npmjs.org/vega | 2026-12-12 |
| `ev-002` | Demand evidence: 2,626,023 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/vega | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
