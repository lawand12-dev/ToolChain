---
schema_version: "2.0.0"
id: "tech:echarts"
record_revision: 1
kind: "library"
name: "Apache ECharts"
aliases:
  - "ECharts"
  - "echarts"
summary: "Apache-2.0 open-source JavaScript visualization library rendering interactive charts on Canvas or SVG with rich series types, components, streaming, and large-dataset rendering."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source", "javascript", "frontend", "typescript"]
maintainer: {name: "Apache Software Foundation (ECharts project)", type: "foundation", url: "https://echarts.apache.org"}
external_ids: {context7_id: "/websites/echarts_apache", github_repo: "apache/echarts", npm_package: "echarts", purl: "pkg:npm/echarts"}
links: {official_site: "https://echarts.apache.org", documentation: "https://echarts.apache.org/en/index.html", repository: "https://github.com/apache/echarts", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source project under the Apache Software Foundation."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["browser", "cross-platform"]
languages: ["JavaScript", "TypeScript"]
software_status: {state: "active", replaced_by: null, note: "Apache ECharts 6.x is the current line per the official site; rendering can switch between Canvas and SVG."}
verification: {status: "partially_verified", last_verified_at: "2026-12-11", review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"6.1.0","lts":null,"tracked_majors":[{"major":"2","status":"eol","released_at":"2015-11-07"},{"major":"3","status":"eol","released_at":"2016-01-12","snapshot_path":"knowledge/versions/tech-echarts/3.md","migration_url":"https://registry.npmjs.org/echarts"},{"major":"4","status":"eol","released_at":"2018-01-16","snapshot_path":"knowledge/versions/tech-echarts/4.md","migration_url":"https://registry.npmjs.org/echarts"},{"major":"5","status":"unknown","released_at":"2020-12-02"},{"major":"6","status":"current","released_at":"2025-07-30"}]}
fit:
  use_when:
    - {statement: "Dashboards/analytics needing many chart types (line/bar/scatter/heatmap/funnel/geo) with tooltips, legends, brushes, and streaming updates.", evidence_ids: ["ev-002"]}
    - {statement: "Data-heavy visualisations benefiting from progressive rendering and Canvas/SVG switching.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Simple single-chart needs where a tiny chart wrapper reduces bundle and API surface.", evidence_ids: ["ev-002"]}
    - {statement: "Strict accessibility-first chart pages without extra ARIA/table fallbacks for canvas-rendered data.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Full echarts import is large: tree-shake by importing cores/series/components for production bundles.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:react", relation: "works_with", status: "conditional", conditions: "ECharts is commonly driven imperatively from React refs/effects for dashboard charts updated from query data.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:tanstack-query", relation: "works_with", status: "conditional", conditions: "TanStack Query supplies cached async data that ECharts instances render and update reactively in dashboards.", evidence_ids: ["ev-002"]}
  - target_id: tech:tslib
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security:
  execution_model: local_code
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["browser_dom_access"]
  trust_notes: "Treat chart option data derived from users as data, not code: avoid formatter functions built from input strings."
evidence:
  - {id: "ev-001", claim: "Apache ECharts official site describes an open-source JavaScript visualization library with 20+ chart types and Canvas/SVG rendering.", source_url: "https://echarts.apache.org/en/index.html", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The apache/echarts repository contains the ECharts library source, examples, and release changelog.", source_url: "https://github.com/apache/echarts", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim": "echarts@6.1.0 (official apache/echarts package.json at tag 6.1.0) declares version 6.1.0.","source_url": "https://github.com/apache/echarts/blob/6.1.0/package.json","source_tier":"tier1_official_primary","version_scope":"6.1.0","observed_at": "2026-12-13"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:echarts: versions.tracked_majors (source: https://registry.npmjs.org/echarts).'
    source_url: https://registry.npmjs.org/echarts
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: "echarts@6.1.0 (official apache/echarts package.json at tag 6.1.0) depends on tslib 2.3.0."
    source_url: https://github.com/apache/echarts/blob/6.1.0/package.json
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/echarts). npm time: major 2 last published 2015-11-07; major 4 first published 2018-01-16; zero publishes since || npm time: major 3 last publish…'
    source_url: https://registry.npmjs.org/echarts
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest patch version wording on the official site (6.1 live banner) vs npm was not pinned in this revision."
  - "Map/geo component data licensing for built-in world maps was not pinned in this revision."
spec:
  package_ecosystem: npm
  package_name: echarts
  install_command: npm install echarts
  module_formats: ["esm", "cjs"]
  typescript_types: bundled
---

# Apache ECharts

## Overview
Apache ECharts is a large open-source visualization library. It combines composable series and components, Canvas/SVG renderers, progressive rendering for millions of points, and streaming updates, making it a common dashboard default.

## When to use
- Dashboards/analytics needing many chart types (line/bar/scatter/heatmap/funnel/geo) with tooltips, legends, brushes, and streaming updates.
- Data-heavy visualisations benefiting from progressive rendering and Canvas/SVG switching.

## When to avoid
- Simple single-chart needs where a tiny chart wrapper reduces bundle and API surface.
- Strict accessibility-first chart pages without extra ARIA/table fallbacks for canvas-rendered data.

## Installation and setup
```bash
npm install echarts
```

## Configuration and usage
Minimal usage:

```typescript
import * as echarts from "echarts";

const chart = echarts.init(document.getElementById("chart")!);
chart.setOption({
  xAxis: { type: "category", data: ["Mon", "Tue", "Wed"] },
  yAxis: { type: "value" },
  series: [{ type: "line", data: [120, 200, 150] }],
});
```

## Limitations and trade-offs
- Full echarts import is large: tree-shake by importing cores/series/components for production bundles.
- Canvas rendering needs explicit resize handling and disposal to avoid leaks in routed SPA views.
- Licence, pricing, and feature claims in this record are limited to ev-001/ev-002 (official sources, observed 2026-12-11); exact current versions/prices are listed under Unknowns.

## Security and trust
- Treat chart option data derived from users as data, not code: avoid formatter functions built from input strings.
- Keep echarts patched via npm; loaded datasets should be sanitized before being bound as labels/tooltips.
- Official documentation: https://echarts.apache.org/en/index.html

## Version notes
- Official site announces Apache ECharts 6.1; pin the major and follow migration notes for option/API changes between majors.
- `latest_stable` is intentionally null in this revision (partially_verified, 2026-12-11); confirm the current release on the official repository/docs before pinning.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Apache ECharts official site describes an open-source JavaScript visualization library with 20+ chart types and Canvas/SVG rendering. | https://echarts.apache.org/en/index.html | 2026-12-11 |
| `ev-002` | The apache/echarts repository contains the ECharts library source, examples, and release changelog. | https://github.com/apache/echarts | 2026-12-11 |

**Unknowns:** Exact latest patch version wording on the official site (6.1 live banner) vs npm was not pinned in this revision. Map/geo component data licensing for built-in world maps was not pinned in this revision.
