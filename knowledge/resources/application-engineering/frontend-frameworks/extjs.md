---
schema_version: "2.0.0"
id: "tech:extjs"
record_revision: 2
kind: "library"
name: "Ext JS"
aliases: ["Sencha Ext JS"]
summary: "Commercial JavaScript widget framework from Sencha providing a component model, data package, charts, and enterprise grid and form widgets for web applications."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["javascript", "frontend", "components", "extensible"]
maintainer: {name: "Sencha", type: "company", url: "https://www.sencha.com"}
links: {official_site: "https://www.sencha.com/products/extjs/", documentation: "https://docs.sencha.com/extjs/", repository: null, changelog: null, pricing: null, security_advisories: null}
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "paid"
  summary: "Ext JS requires a commercial Sencha licence; current pricing and edition terms were not verified in this record."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Pro
      price_usd_month: null
      summary: ¥282,000 per user for a 1-year subscription (tax excluded); includes Ext JS, ReExt, Cmd, Stencils, 1-year maintenance support, plugins, Architect, and Themer.
    - name: Enterprise
      price_usd_month: null
      summary: ¥353,000 per user for a 1-year subscription (tax excluded); includes the Pro features plus Rapid Ext JS, Inspector, D3 Adapter, Pivot Grid, Calendar, Exporter, and Sencha Test.
platforms: ["browser"]
languages: ["JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Commercially licensed product; confirm the edition and licence terms applicable to your version."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: '8.1'
  lts: null
  tracked_majors:
    - major: "8"
      status: "current"
      released_at: null
fit:
  use_when:
    - {statement: "You are building a data-heavy enterprise web application and want Sencha's grid, form, chart, and data widgets under commercial support.", evidence_ids: ["ev-002"]}
    - {statement: "Your organisation already licences Ext JS and needs its component and MVVM conventions.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You cannot purchase a commercial Ext JS licence or require OSI open-source terms.", evidence_ids: ["ev-002"]}
    - {statement: "You need a small component library inside a React, Vue, or Angular stack.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Ext JS breadth speeds enterprise screens, traded against licence cost, vendor lock-in, and a large framework footprint.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:mui", relation: "alternative_to", status: "conditional", conditions: "MUI is an open-source React component library; Ext JS is a commercial standalone widget framework with its own data layer.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:bootstrap", relation: "alternative_to", status: "conditional", conditions: "Bootstrap provides open-source CSS and JavaScript components; Ext JS provides a commercial widget framework and data package.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:angular", relation: "alternative_to", status: "conditional", conditions: "Angular is an open-source TypeScript framework with components and data binding, unlike Sencha's commercial Ext JS widget framework.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Ext JS runs in the browser under a commercial licence: confirm licence scope before distribution, encode data rendered into grids and templates, and keep Sencha releases patched."
evidence:
  - {id: "ev-001", claim: "Sencha presents Ext JS on sencha.com as its commercial JavaScript framework product, so no SPDX identifier is claimed in this record.", source_url: "https://www.sencha.com/products/extjs/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Sencha Ext JS documentation covers the component model, data package, grids, forms, charts, and MVVM application structure.", source_url: "https://docs.sencha.com/extjs/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Sencha presents Ext JS as its commercial JavaScript framework product sold under proprietary licence terms rather than an SPDX licence."
    source_url: "https://www.sencha.com/products/extjs/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:extjs: pricing.tiers (source: https://jp.sencha.com/product-packages-and-pricing/).'
    source_url: https://jp.sencha.com/product-packages-and-pricing/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable Ext JS version was not verified in this revision; check official Sencha releases."
  - "Current Ext JS licence pricing, editions, and support terms were not verified in this revision."
spec:
  package_ecosystem: "sencha"
  package_name: "extjs"
  install_command: "Download Ext JS under a Sencha commercial licence"
  module_formats: ["script"]
  runtime_requirements: "Browser"
---

# Ext JS

## Overview
Ext JS is a commercial JavaScript framework from Sencha for enterprise web applications. It provides a class and component model, a data package with stores and proxies, MVVM bindings, and extensive widgets including grids, forms, trees, charts, and dashboards.

The framework predates modern component libraries and is bought as a licensed product with Sencha tooling and support rather than downloaded as open source.

## When to use
- Enterprise applications needing advanced grids, forms, and dataBinding under commercial support.
- Existing Sencha estates standardised on Ext JS classes, packages, and Cmd builds.

## When to avoid
- Open-source-only stacks or budgets that cannot cover a Sencha licence.
- Small marketing sites or React-first products needing a few components.

## Installation and setup
```bash
# Download Ext JS from Sencha under a commercial licence, then include its toolkit build
# after extracting the release into your web root, for example:
# <script src="extjs/build/ext-all.js"></script>
```

## Configuration and usage
Bootstrap an Ext JS application with a viewport and grid store:

```javascript
Ext.application({
  name: "Admin",
  launch() {
    Ext.create("Ext.container.Viewport", {
      items: [{ xtype: "grid", title: "Users", store: { fields: ["name"] } }],
    });
  },
});
```

## Limitations and trade-offs
- Commercial licence cost and edition rules apply per developer or deployment as Sencha defines.
- Large framework footprint suits enterprise apps more than small pages.
- Sencha Cmd and class-system conventions create vendor-specific build knowledge.

## Security and trust
- Confirm Sencha licence scope before bundling or redistributing Ext JS builds.
- Encode server data before rendering it into Ext JS templates, grids, or HTML fields.
- Apply Sencha security releases promptly; no public repository is recorded here.

## Version notes
- Ext JS releases major toolkit versions with Cmd and API changes between them; pin a version and test upgrades.
- Exact latest-stable versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Sencha presents Ext JS on sencha.com as its commercial JavaScript framework product, so no SPDX identifier is claimed in this record. | https://www.sencha.com/products/extjs/ | 2026-12-11 |
| `ev-002` | Official Sencha Ext JS documentation covers the component model, data package, grids, forms, charts, and MVVM application structure. | https://docs.sencha.com/extjs/ | 2026-12-11 |

**Unknowns:** Exact latest stable Ext JS version was not verified in this revision; check official Sencha releases. Current Ext JS licence pricing, editions, and support terms were not verified in this revision.
