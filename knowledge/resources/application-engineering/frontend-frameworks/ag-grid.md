---
schema_version: "2.0.0"
id: "tech:ag-grid"
record_revision: 2
kind: "library"
name: "AG Grid"
aliases:
  - "AG Grid Community"
  - "ag-grid-community"
summary: "MIT-licensed (Community) high-performance JavaScript data grid for React/Angular/Vue/vanilla with sorting, filtering, editing, virtualisation, and separately licensed Enterprise features."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source", "frontend", "typescript", "react", "javascript"]
maintainer: {name: "AG Grid (Niall Crosby / AG Grid Ltd)", type: "company", url: "https://www.ag-grid.com"}
external_ids: {context7_id: "/ag-grid/ag-grid", github_repo: "ag-grid/ag-grid", npm_package: "ag-grid-community", purl: "pkg:npm/ag-grid-community"}
links: {official_site: "https://www.ag-grid.com", documentation: "https://www.ag-grid.com/javascript-data-grid/", repository: "https://github.com/ag-grid/ag-grid", changelog: null, pricing: "https://www.ag-grid.com/pricing/", security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Community grid is MIT-licensed/free; Enterprise features (row grouping, aggregation, server-side models) require a paid licence. Verify tiers on ag-grid.com/pricing."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Enterprise
      price_usd_month: null
      summary: AG Grid Enterprise; no fixed monthly price shown. Online purchase for 1–10 developer licences for internal applications.
    - name: Subscription with tailored pricing
      price_usd_month: null
      summary: AG Studio subscription with pricing tailored to the application and its scale; contact sales. For internal dashboards and customer-facing analytics.
    - name: Enterprise Bundle
      price_usd_month: null
      summary: AG Grid Enterprise and AG Charts Enterprise together, including Integrated Charts; no fixed monthly price shown. Online purchase for 1–10 developer licences for internal applications.
    - name: AG Grid Community
      price_usd_month: 0
      summary: Free and open source under the MIT licence, including for production use.
    - name: AG Charts Community
      price_usd_month: 0
      summary: Free and open source under the MIT licence, including for production use.
platforms: ["browser", "cross-platform"]
languages: ["TypeScript", "JavaScript"]
software_status: {state: "active", replaced_by: null, note: "Licence split matters: ag-grid-community is MIT; ag-grid-enterprise features are commercially licensed separately."}
verification: {status: "partially_verified", last_verified_at: "2026-12-15", review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "37.0.0", lts: null, tracked_majors: [{"major": "37", "status": "current", "released_at": "2026-12-09"}]}
fit:
  use_when:
    - {statement: "Enterprise dashboards/grids needing fast rendering of large row sets with sorting, filtering, and inline editing in the browser.", evidence_ids: ["ev-002"]}
    - {statement: "React/Angular/Vue apps where a full-featured grid (pinned columns, copy ranges, CSV export) is required.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Simple semantic HTML tables where a styled <table> is more accessible and sufficient.", evidence_ids: ["ev-002"]}
    - {statement: "Features only available in AG Grid Enterprise (server-side row model, Excel export) without a paid licence.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Community vs Enterprise feature split must be checked per feature — grouping/aggregation/server-side models are paid.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:react", relation: "works_with", status: "verified", conditions: "AG Grid ships ag-grid-react bindings used for React data grids with column definitions and grid APIs.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:tanstack-query", relation: "works_with", status: "conditional", conditions: "TanStack Query can fetch/paginate row data that AG Grid renders with client- or server-side row models.", evidence_ids: ["ev-002"]}
  - target_id: "tech:vue"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "AG Grid ships Vue bindings so the grid can render row data fetched by Vue application code."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: local_code
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["browser_dom_access"]
  trust_notes: "Escape/sanitize cell values rendered as HTML via custom cell renderers; default text rendering is safer."
evidence:
  - {id: "ev-001", claim: "AG Grid official site describes a free open-source (Community, MIT) data grid library used with React, Angular, Vue, and JavaScript.", source_url: "https://www.ag-grid.com/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "ag-grid/ag-grid repository and docs describe Community vs Enterprise feature split for the JavaScript data grid.", source_url: "https://www.ag-grid.com/javascript-data-grid/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official ag-grid/ag-grid release release-37.0.0 confirms latest stable version 37.0.0 published 2026-12-09.", source_url: https://github.com/ag-grid/ag-grid/releases/tag/release-37.0.0, source_tier: "tier1_official_primary", version_scope: "37.0.0", observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official ag-grid/ag-grid releases publish the 37.x release history used for tracked majors.", source_url: https://github.com/ag-grid/ag-grid/releases, source_tier: "tier1_official_primary", version_scope: "37.x", observed_at: "2026-12-15"}
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:ag-grid: pricing.tiers (source: https://www.ag-grid.com/license-pricing/).'
    source_url: https://www.ag-grid.com/license-pricing/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
  - id: "ev-006"
    claim: "Official AG Grid documentation provides Vue data grid bindings and integration guidance."
    source_url: https://www.ag-grid.com/vue-data-grid/
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-15"
unknowns:
  - "Current Enterprise pricing tiers and per-developer terms were not pinned; check the official pricing page."
  - "Which advanced features sit in Enterprise vs Community changes per release; verify per feature before adopting."
spec:
  package_ecosystem: npm
  package_name: ag-grid-community
  install_command: npm install ag-grid-community
  module_formats: ["esm", "cjs"]
  typescript_types: bundled
---

# AG Grid

## Overview
AG Grid is a high-performance data grid library for web frameworks. The Community package (MIT) provides sorting, filtering, editing, and virtualisation; Enterprise adds grouping, aggregation, server-side models, and advanced export under a commercial licence.

## When to use
- Enterprise dashboards/grids needing fast rendering of large row sets with sorting, filtering, and inline editing in the browser.
- React/Angular/Vue apps where a full-featured grid (pinned columns, copy ranges, CSV export) is required.

## When to avoid
- Simple semantic HTML tables where a styled <table> is more accessible and sufficient.
- Features only available in AG Grid Enterprise (server-side row model, Excel export) without a paid licence.

## Installation and setup
```bash
npm install ag-grid-community ag-grid-react
```

## Configuration and usage
Minimal usage:

```typescript
import { useState } from "react";
import { AgGridReact } from "ag-grid-react";
import type { ColDef } from "ag-grid-community";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";

export function OrdersGrid() {
  const [columnDefs] = useState<ColDef[]>([{ field: "id" }, { field: "total" }]);
  const [rowData] = useState([{ id: "o1", total: 42 }]);
  return <div className="ag-theme-alpine" style={{ height: 300 }}><AgGridReact columnDefs={columnDefs} rowData={rowData} /></div>;
}
```

## Limitations and trade-offs
- Community vs Enterprise feature split must be checked per feature — grouping/aggregation/server-side models are paid.
- Grid is heavyweight: virtualisation helps, but huge datasets still need server-side paging discipline.
- Imperative grid APIs must be disposed on unmount to avoid leaks in routed SPAs.
- Licence, pricing, and feature claims in this record are limited to ev-001/ev-002 (official sources, observed 2026-12-11); exact current versions/prices are listed under Unknowns.

## Security and trust
- Escape/sanitize cell values rendered as HTML via custom cell renderers; default text rendering is safer.
- Keep ag-grid packages patched via npm; validate imported CSV/JSON row data before binding it to the grid.
- Official documentation: https://www.ag-grid.com/javascript-data-grid/

## Version notes
- Pin ag-grid-community (and framework wrapper) versions together; AG Grid majors carry theming/API migrations.
- `latest_stable` is pinned to 37.0.0 from the official ag-grid/ag-grid release tag (2026-12-09).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | AG Grid official site describes a free open-source (Community, MIT) data grid library used with React, Angular, Vue, and JavaScript. | https://www.ag-grid.com/ | 2026-12-11 |
| `ev-002` | ag-grid/ag-grid repository and docs describe Community vs Enterprise feature split for the JavaScript data grid. | https://www.ag-grid.com/javascript-data-grid/ | 2026-12-11 |

**Unknowns:** Current Enterprise pricing tiers and per-developer terms were not pinned; check the official pricing page. Which advanced features sit in Enterprise vs Community changes per release; verify per feature before adopting.
