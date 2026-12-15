---
schema_version: "2.0.0"
id: "tech:dojo"
record_revision: 2
kind: "library"
name: "Dojo Toolkit"
aliases: ["Dojo"]
summary: "Legacy JavaScript toolkit and widget library providing AMD modules, Dijit widgets, Ajax utilities, and cross-browser DOM, event, and data tooling."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source", "javascript", "frontend", "components", "extensible"]
maintainer: {name: "Dojo Foundation", type: "foundation", url: "https://dojotoolkit.org"}
external_ids: {github_repo: "dojo/dojo"}
links: {official_site: "https://dojotoolkit.org", documentation: "https://dojotoolkit.org/documentation/", repository: "https://github.com/dojo/dojo", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "BSD-3-Clause"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "BSD-licensed open-source toolkit."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["browser"]
languages: ["JavaScript"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "Classic Dojo Toolkit 1.x is in maintenance; verify support needs before adopting for new work."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: 1.17.3
  lts: null
  tracked_majors: [{"major": "1", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You maintain a legacy enterprise app built on Dojo AMD modules, Dijit widgets, and dojo.data stores.", evidence_ids: ["ev-002"]}
    - {statement: "You need a mature cross-browser widget and utility library in an existing Dojo codebase.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You are starting a new app and can use a maintained component framework with modern tooling.", evidence_ids: ["ev-002"]}
    - {statement: "You need TypeScript-first authoring, SSR, or a small tree-shaken bundle.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Dojo's widget breadth suits legacy enterprise screens, traded against heavyweight tooling and a shrinking ecosystem.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:backbone", relation: "alternative_to", status: "conditional", conditions: "Backbone supplies models, views, and routing while you assemble widgets; Dojo supplies a full widget and utility toolkit.", evidence_ids: ["ev-002"]}
  - target_id: "tech:angularjs"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Dojo and AngularJS are both legacy browser frameworks; Dojo uses AMD modules and Dijit widgets while AngularJS uses declarative templates."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-004"]
  - {target_id: "tech:knockout", relation: "alternative_to", status: "conditional", conditions: "Knockout focuses on observables and DOM bindings; Dojo provides widgets, Ajax, and utilities in a larger toolkit.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Dojo runs in the browser: encode values inserted without Dijit escaping, keep legacy Dojo builds patched yourself, and trust only reviewed custom widgets."
evidence:
  - {id: "ev-001", claim: "Dojo Toolkit is distributed under a BSD license in the dojo/dojo repository on GitHub.", source_url: "https://github.com/dojo/dojo/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Dojo Toolkit documentation covers asynchronous module loading, Dijit widgets, dojo.store, and cross-browser utilities.", source_url: "https://dojotoolkit.org/documentation/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official dojo/dojo release tag 1.17.3 marks the latest 1.x Dojo Toolkit release."
    source_url: "https://github.com/dojo/dojo/releases/tag/1.17.3"
    source_tier: "tier1_official_primary"
    version_scope: "1.17.3"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official AngularJS documentation describes declarative templates and two-way data binding."
    source_url: "https://docs.angularjs.org/guide/introduction"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Which Dojo 2-era packages supersede classic Toolkit modules was not pinned in this revision."
spec:
  package_ecosystem: "cdn"
  package_name: "dojo"
  install_command: "Download Dojo Toolkit 1.x from dojotoolkit.org"
  module_formats: ["amd", "script"]
  typescript_types: "none"
---

# Dojo Toolkit

## Overview
Dojo Toolkit is a legacy JavaScript library for browser applications. Its 1.x line provides an AMD loader, Dijit and Dojox widgets, dojo.store data abstractions, Ajax helpers, and normalized DOM, event, and animation utilities from the pre-framework era.

The classic toolkit is now in maintenance mode, kept relevant mainly by long-lived enterprise applications built on its widgets and module system.

## When to use
- Legacy enterprise applications already committed to Dijit widgets and AMD modules.
- Internal tools that rely on Dojo's mature data grids and form widgets.

## When to avoid
- New applications where React, Vue, or Angular provide maintained ecosystems.
- Projects needing TypeScript-first APIs and server rendering.

## Installation and setup
```bash
git clone https://github.com/dojo/dojo.git dojo-toolkit
```

## Configuration and usage
Load a widget and a store with AMD define:

```javascript
require(["dijit/form/Button", "dojo/domReady!"], function (Button) {
  new Button({ label: "Save" }, "saveButton");
});
```

## Limitations and trade-offs
- Classic Dojo tooling predates modern bundlers, TypeScript, and SSR conventions.
- Large widget set increases payload when used without a custom build.
- Ecosystem and hiring pool have shrunk beside component frameworks.

## Security and trust
- Encode user values before inserting them into widgets or DOM nodes that skip escaping.
- Review custom Dijit widgets and Dojox packages as local code before shipping them.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002.

## Version notes
- Dojo Toolkit 1.x releases are maintenance updates to a mature toolkit; pin a known-good build.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Dojo Toolkit is distributed under a BSD license in the dojo/dojo repository on GitHub. | https://github.com/dojo/dojo/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Dojo Toolkit documentation covers asynchronous module loading, Dijit widgets, dojo.store, and cross-browser utilities. | https://dojotoolkit.org/documentation/ | 2026-12-11 |

**Unknowns:** Which Dojo 2-era packages supersede classic Toolkit modules was not pinned in this revision.
