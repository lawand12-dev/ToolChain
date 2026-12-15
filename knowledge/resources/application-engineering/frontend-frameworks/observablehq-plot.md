---
schema_version: "2.0.0"
id: "tech:observablehq-plot"
record_revision: 3
kind: "library"
name: "Observable Plot"
aliases: []
summary: "Observable Plot charting library for concise data graphics."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "@observablehq/plot", github_repo: "observablehq/plot"}
links:
  official_site: null
  documentation: "https://github.com/observablehq/plot/blob/HEAD/README.md"
  repository: "https://github.com/observablehq/plot"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "ISC", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "ISC licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 0.6.19 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.6.19", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2021-05-04"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Observable Plot charting library for concise data graphics."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept ISC terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:d3
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: "tech:echarts"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Plot builds exploratory D3 visualizations while ECharts is a broad interactive charting library; both render interactive data visualizations in the browser."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-007"]
  - target_id: "tech:chart-js"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Plot is a grammar-of-graphics library built on D3 for exploratory visualization while Chart.js renders charts on HTML5 canvas; both present data as browser charts."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official observablehq/plot LICENSE file states ISC license terms under Observable, Inc. copyright.", source_url: "https://raw.githubusercontent.com/observablehq/plot/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official @observablehq/plot package.json describes Plot as 'A JavaScript library for exploratory data visualization.'", source_url: "https://raw.githubusercontent.com/observablehq/plot/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official @observablehq/plot package.json sets type module and main dist/plot.js.", source_url: "https://raw.githubusercontent.com/observablehq/plot/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official @observablehq/plot package.json lists author Observable, Inc. for @observablehq/plot."
    source_url: "https://raw.githubusercontent.com/observablehq/plot/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official @observablehq/plot package.json declares runtime dependency d3 ^7.9.2."
    source_url: "https://raw.githubusercontent.com/observablehq/plot/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Chart.js site describes Chart.js as an open-source JavaScript charting library rendering charts on HTML5 canvas."
    source_url: "https://www.chartjs.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Apache ECharts site describes ECharts as an open-source JavaScript visualization library for interactive charts."
    source_url: "https://echarts.apache.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@observablehq/plot"
  install_command: "npm install @observablehq/plot"
  module_formats: ["esm"]
maintainer:
  name: mbostock
  type: unknown
---

# Observable Plot

## Overview
Observable Plot charting library for concise data graphics.

## When to use
- You are working on a npm project and need: Observable Plot charting library for concise data graphics.

## When to avoid
- Your license policy cannot accept ISC terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @observablehq/plot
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
- Latest stable recorded at creation: 0.6.19 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @observablehq/plot version 0.6.19 under license ISC (accessed 2026-12-12). | registry.npmjs.org/@observablehq%2fplot | 2026-12-12 |
| `ev-002` | Demand evidence: 1,370,659 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@observablehq/plot | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
