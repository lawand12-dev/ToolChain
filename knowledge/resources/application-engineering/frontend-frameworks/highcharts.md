---
schema_version: "2.0.0"
id: "tech:highcharts"
record_revision: 2
kind: "library"
name: "Highcharts"
aliases:
  - "Highcharts JS"
summary: "Proprietary commercial JavaScript charting library for interactive HTML5 charts (line, bar, pie, maps, stock) with accessibility tooling, export, and enterprise support plans."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["frontend", "javascript", "typescript", "analytics"]
maintainer: {name: "Highsoft", type: "company", url: "https://www.highcharts.com"}
external_ids: {context7_id: "/highcharts/highcharts", github_repo: "highcharts/highcharts", npm_package: "highcharts", purl: "pkg:npm/highcharts"}
links: {official_site: "https://www.highcharts.com", documentation: "https://www.highcharts.com/docs/", repository: "https://github.com/highcharts/highcharts", changelog: null, pricing: "https://www.highcharts.com/pricing/", security_advisories: null}
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "paid"
  summary: "Commercial proprietary licence with paid plans (personal/commercial/enterprise); free evaluation terms apply. Verify current tiers on highcharts.com/pricing."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Internal Use Licence, annual — Core
      price_usd_month: null
      summary: Annual license; 85.00 per developer seat (Core only; other module combinations cost more).
    - name: Internal Use Licence, perpetual — Core
      price_usd_month: null
      summary: Perpetual license; 25.00 per developer seat (Core only).
    - name: SaaS / External Use Licence, annual — Core
      price_usd_month: null
      summary: Annual SaaS/external license; 66.00 per developer seat (Core only).
    - name: SaaS / External Use Licence, perpetual — Core
      price_usd_month: null
      summary: Perpetual SaaS/external license; 39.00 per developer seat (Core only).
platforms: ["browser", "cross-platform"]
languages: ["JavaScript", "TypeScript"]
software_status: {state: "active", replaced_by: null, note: "Proprietary null licence in this record: Highcharts JS is commercially licensed (non-commercial/free tiers exist) — verify terms before production use."}
verification: {status: "partially_verified", last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"13.1.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2014-08-06"},{"major":"4","status":"eol","released_at":"2015-12-07","snapshot_path":"knowledge/versions/tech-highcharts/4.md","migration_url":"https://registry.npmjs.org/highcharts"},{"major":"5","status":"eol","released_at":"2016-09-29","snapshot_path":"knowledge/versions/tech-highcharts/5.md","migration_url":"https://registry.npmjs.org/highcharts"},{"major":"6","status":"eol","released_at":"2017-10-04","snapshot_path":"knowledge/versions/tech-highcharts/6.md","migration_url":"https://registry.npmjs.org/highcharts"},{"major":"7","status":"eol","released_at":"2018-12-11","snapshot_path":"knowledge/versions/tech-highcharts/7.md","migration_url":"https://registry.npmjs.org/highcharts"},{"major":"8","status":"eol","released_at":"2019-12-10","snapshot_path":"knowledge/versions/tech-highcharts/8.md","migration_url":"https://registry.npmjs.org/highcharts"},{"major":"9","status":"eol","released_at":"2021-02-02","snapshot_path":"knowledge/versions/tech-highcharts/9.md","migration_url":"https://registry.npmjs.org/highcharts"},{"major":"10","status":"eol","released_at":"2022-03-07","snapshot_path":"knowledge/versions/tech-highcharts/10.md","migration_url":"https://registry.npmjs.org/highcharts"},{"major":"11","status":"unknown","released_at":"2023-04-26"},{"major":"12","status":"unknown","released_at":"2024-11-27"},{"major":"13","status":"current","released_at":"2026-06-11"}]}
fit:
  use_when:
    - {statement: "Customer-facing dashboards needing polished interactive charts, accessibility module, and supported commercial licensing.", evidence_ids: ["ev-002"]}
    - {statement: "Stock/map/chart products that benefit from Highcharts' module ecosystem and vendor support.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "OSS-licensed-only stacks that cannot accept a commercial charting licence per developer/domain.", evidence_ids: ["ev-002"]}
    - {statement: "Simple charts where MIT/Apache libraries (Chart.js/ECharts) meet requirements without licence cost.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Licence compliance (developer count, domains, OEM redistribution) is a procurement task, not just an npm install.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:react", relation: "works_with", status: "conditional", conditions: "Highcharts runs in React apps imperatively (or via wrappers) as it targets the browser DOM directly.", evidence_ids: ["ev-002"]}
  - target_id: "tech:chart-js"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Highcharts and Chart.js are both JavaScript charting libraries; Highcharts requires a commercial license for many uses while Chart.js is MIT-licensed."
    status: "conditional"
    evidence_ids: ["ev-005", "ev-008"]
  - target_id: "tech:echarts"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Highcharts, Chart.js, and ECharts all render interactive charts in the browser with different licensing and feature depth."
    status: "conditional"
    evidence_ids: ["ev-008", "ev-009"]
security:
  execution_model: local_code
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["browser_dom_access"]
  trust_notes: "Sanitize data/labels bound into chart titles and tooltips when they originate from user input."
evidence:
  - {id: "ev-001", claim: "Highcharts official site/docs describe its commercial JavaScript charting library including chart types, accessibility, and export features.", source_url: "https://www.highcharts.com", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The highcharts/highcharts repository contains the Highcharts JS source; production use is governed by Highsoft commercial licences.", source_url: "https://github.com/highcharts/highcharts", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official highcharts/highcharts release v13.1.1 confirms latest stable version 13.1.1.", source_url: "https://github.com/highcharts/highcharts/releases/tag/v13.1.1", source_tier: "tier1_official_primary", version_scope: "13.1.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official highcharts/highcharts releases page publishes the 13.x release history used for tracked majors."
    source_url: "https://github.com/highcharts/highcharts/releases"
    source_tier: "tier1_official_primary"
    version_scope: "13.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Highsoft license page describes commercial and free-use license terms for Highcharts."
    source_url: "https://www.highcharts.com/license"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official highcharts/highcharts releases page lists versioned chart library releases."
    source_url: "https://github.com/highcharts/highcharts/releases"
    source_tier: "tier1_official_primary"
    version_scope: "13.x"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Chart.js site describes Chart.js as an open-source JavaScript charting library."
    source_url: "https://www.chartjs.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official Apache ECharts site describes ECharts as an open-source JavaScript visualization library."
    source_url: "https://echarts.apache.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: context draft applied to tech:highcharts: pricing.tiers (source: https://shop.highcharts.com/).'
    source_url: https://shop.highcharts.com/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Current per-developer pricing tiers and OEM terms were not pinned; check the official pricing page."
  - "Rangeserver/export-server deployment terms were not pinned in this revision."
spec:
  package_ecosystem: npm
  package_name: highcharts
  install_command: npm install highcharts
  module_formats: ["esm", "cjs", "umd"]
  typescript_types: bundled
---

# Highcharts

## Overview
Highcharts JS is a mature commercial charting library rendering interactive charts in HTML5. It offers a broad chart-type catalogue plus accessibility, exporting, stock, and map modules, backed by paid licences and support.

## When to use
- Customer-facing dashboards needing polished interactive charts, accessibility module, and supported commercial licensing.
- Stock/map/chart products that benefit from Highcharts' module ecosystem and vendor support.

## When to avoid
- OSS-licensed-only stacks that cannot accept a commercial charting licence per developer/domain.
- Simple charts where MIT/Apache libraries (Chart.js/ECharts) meet requirements without licence cost.

## Installation and setup
```bash
npm install highcharts
```

## Configuration and usage
Minimal usage:

```typescript
import Highcharts from "highcharts";

Highcharts.chart("container", {
  title: { text: "Quarterly sales" },
  series: [{ name: "Sales", data: [120, 200, 150] }],
});
```

## Limitations and trade-offs
- Licence compliance (developer count, domains, OEM redistribution) is a procurement task, not just an npm install.
- Exporting and stock/map features are separate modules/products with their own terms.
- Licence, pricing, and feature claims in this record are limited to ev-001/ev-002 (official sources, observed 2026-12-11); exact current versions/prices are listed under Unknowns.

## Security and trust
- Sanitize data/labels bound into chart titles and tooltips when they originate from user input.
- Keep highcharts patched; disable unused export/server modules in production bundles.
- Official documentation: https://www.highcharts.com/docs/

## Version notes
- Highcharts ships frequent minor releases; pin a version and review upgrade notes for accessibility/rendering changes.
- `latest_stable` is pinned to 13.1.1 from the official highcharts/highcharts release tag.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Highcharts official site/docs describe its commercial JavaScript charting library including chart types, accessibility, and export features. | https://www.highcharts.com | 2026-12-11 |
| `ev-002` | The highcharts/highcharts repository contains the Highcharts JS source; production use is governed by Highsoft commercial licences. | https://github.com/highcharts/highcharts | 2026-12-11 |

**Unknowns:** Current per-developer pricing tiers and OEM terms were not pinned; check the official pricing page. Rangeserver/export-server deployment terms were not pinned in this revision.
