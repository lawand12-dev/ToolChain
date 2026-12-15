---
schema_version: "2.0.0"
id: "tech:chart-js"
record_revision: 2
kind: "library"
name: "Chart.js"
aliases:
  - "ChartJS"
summary: "MIT-licensed open-source JavaScript charting library rendering animated charts on HTML5 canvas with a small API, built-in types, and framework wrappers."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source", "javascript", "frontend", "typescript"]
maintainer: {name: "Chart.js contributors", type: "community", url: "https://www.chartjs.org"}
external_ids: {context7_id: "/chartjs/Chart.js", github_repo: "chartjs/Chart.js", npm_package: "chart.js", purl: "pkg:npm/chart.js"}
links: {official_site: "https://www.chartjs.org", documentation: "https://www.chartjs.org/docs/latest/", repository: "https://github.com/chartjs/Chart.js", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source library with built-in TypeScript typings."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["browser", "cross-platform"]
languages: ["JavaScript", "TypeScript"]
software_status: {state: "active", replaced_by: null, note: "Canvas-based charts; official docs state MIT licence and first-class TypeScript typings with framework wrappers."}
verification: {status: "partially_verified", last_verified_at: "2026-12-11", review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.6.3","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2015-01-07"},{"major":"2","status":"eol","released_at":"2016-04-09","snapshot_path":"knowledge/versions/tech-chart-js/2.md","migration_url":"https://registry.npmjs.org/chart.js"},{"major":"3","status":"unknown","released_at":"2021-04-02"},{"major":"4","status":"current","released_at":"2022-11-14"}]}
fit:
  use_when:
    - {statement: "Admin/dashboards needing standard bar/line/pie/doughnut/radar charts with a small, well-known API.", evidence_ids: ["ev-002"]}
    - {statement: "Apps wanting MIT licensing, built-in TS types, and wrapper packages for React/Vue/Svelte/Angular.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Large-canvas/streaming visualisations needing progressive rendering at ECharts scale.", evidence_ids: ["ev-002"]}
    - {statement: "Charts that must render in SVG or support rich brush/zoom analytics out of the box.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Canvas output needs resize handling and an accessibility fallback (table/aria description) for screen-reader users.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:react", relation: "works_with", status: "conditional", conditions: "Chart.js is framework-agnostic and commonly wrapped (react-chartjs-2) inside React components.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:vue", relation: "works_with", status: "conditional", conditions: "Chart.js works with Vue apps directly or through community wrapper components.", evidence_ids: ["ev-002"]}
  - target_id: "tech:echarts"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are JavaScript charting libraries; Chart.js uses a canvas-first API while ECharts emphasizes large dashboards and many chart types."
    status: "conditional"
    evidence_ids: ["ev-001", "ev-006"]
security:
  execution_model: local_code
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["browser_dom_access"]
  trust_notes: "Escape labels/tooltip text derived from user data before binding them into canvas/DOM options."
evidence:
  - {id: "ev-001", claim: "Chart.js official docs state it is open-source under the permissive MIT license with built-in TypeScript typings.", source_url: "https://www.chartjs.org/docs/latest/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The chartjs/Chart.js repository contains the library source, docs, and release history for the canvas charting library.", source_url: "https://github.com/chartjs/Chart.js", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official chartjs/Chart.js release v4.6.3 confirms latest stable version 4.6.3 released 2026-12-06.", source_url: https://github.com/chartjs/Chart.js/releases/tag/v4.6.3, source_tier: "tier1_official_primary", version_scope: "4.6.3", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official chartjs/Chart.js releases list v4.6.3 as the latest stable release and publish the 4.x release history."
    source_url: https://github.com/chartjs/Chart.js/releases
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official chartjs/Chart.js releases publish versioned tags and migration notes for the 4.x line."
    source_url: https://github.com/chartjs/Chart.js/releases
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "The official Apache ECharts site describes ECharts as an open-source JavaScript visualization library."
    source_url: https://echarts.apache.org/en/index.html
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-15"
unknowns:
  - "V4 plugin ecosystem maturity for niche chart types was not pinned in this revision."
spec:
  package_ecosystem: npm
  package_name: chart.js
  install_command: npm install chart.js
  module_formats: ["esm", "umd"]
  typescript_types: bundled
---

# Chart.js

## Overview
Chart.js renders animated, responsive charts on HTML5 canvas. It covers the common chart types with plugins for tooltips, legends, and annotation, ships TypeScript types, and is wrapped by framework packages for React, Vue, Svelte, and Angular.

## When to use
- Admin/dashboards needing standard bar/line/pie/doughnut/radar charts with a small, well-known API.
- Apps wanting MIT licensing, built-in TS types, and wrapper packages for React/Vue/Svelte/Angular.

## When to avoid
- Large-canvas/streaming visualisations needing progressive rendering at ECharts scale.
- Charts that must render in SVG or support rich brush/zoom analytics out of the box.

## Installation and setup
```bash
npm install chart.js
```

## Configuration and usage
Minimal usage:

```typescript
import { Chart, registerables } from "chart.js";

Chart.register(...registerables);
new Chart(document.getElementById("chart")!, {
  type: "bar",
  data: { labels: ["Mon", "Tue", "Wed"], datasets: [{ label: "Sales", data: [120, 200, 150] }] },
});
```

## Limitations and trade-offs
- Canvas output needs resize handling and an accessibility fallback (table/aria description) for screen-reader users.
- Tree-shaking requires registering only the scales/elements/plugins you use instead of registerables.
- Licence, pricing, and feature claims in this record are limited to ev-001/ev-002 (official sources, observed 2026-12-11); exact current versions/prices are listed under Unknowns.

## Security and trust
- Escape labels/tooltip text derived from user data before binding them into canvas/DOM options.
- Keep chart.js patched via npm and avoid loading chart config from untrusted JSON without validation.
- Official documentation: https://www.chartjs.org/docs/latest/

## Version notes
- Chart.js v4 is the current major line; registerables/tree-shaking changed in v4, so review migration notes when upgrading.
- `latest_stable` is intentionally null in this revision (partially_verified, 2026-12-11); confirm the current release on the official repository/docs before pinning.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Chart.js official docs state it is open-source under the permissive MIT license with built-in TypeScript typings. | https://www.chartjs.org/docs/latest/ | 2026-12-11 |
| `ev-002` | The chartjs/Chart.js repository contains the library source, docs, and release history for the canvas charting library. | https://github.com/chartjs/Chart.js | 2026-12-11 |
