---
schema_version: "2.0.0"
id: "tech:canjs"
record_revision: 2
kind: "library"
name: "CanJS"
aliases: []
summary: "JavaScript library for building web applications with observable state, data models, components, and live bindings that keep views synchronized with changing data."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source", "javascript", "frontend", "state-management", "components"]
maintainer: {name: "CanJS contributors", type: "community", url: "https://github.com/canjs"}
external_ids: {npm_package: "canjs", purl: "pkg:npm/canjs", github_repo: "canjs/canjs"}
links: {official_site: "https://canjs.com", documentation: "https://canjs.com/doc/api.html", repository: "https://github.com/canjs/canjs", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["browser"]
languages: ["JavaScript", "TypeScript"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "CanJS upstream development is in maintenance; existing apps should weigh actively developed component frameworks for new work."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.2.0"
  lts: null
  tracked_majors:
    - major: '2'
      status: current
      released_at: "2014-04-04"
fit:
  use_when:
    - {statement: "Maintaining CanJS applications that rely on observable data, components, and live bindings between models and views.", evidence_ids: ["ev-002"]}
    - {statement: "Building data-heavy interfaces where the view must stay synchronized with changing application state without manual DOM wiring.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Starting a new application that expects a mainstream framework ecosystem, SSR conventions, and large component marketplaces around React, Vue, or Angular.", evidence_ids: ["ev-002"]}
    - {statement: "Projects that need a small declarative component API only; CanJS conventions and observable types must be learned as a system.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "CanJS observables and live bindings reduce manual synchronization work, traded against a smaller ecosystem and maintenance-stage upstream compared with mainstream frameworks.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:backbone", relation: "alternative_to", status: "conditional", conditions: "Backbone provides models, views, collections, and REST sync without a renderer; CanJS adds observable data and components with live bindings.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:emberjs", relation: "alternative_to", status: "conditional", conditions: "Ember.js is a batteries-included framework; CanJS is a library you compose into an application around observable state.", evidence_ids: ["ev-002"]}
  - target_id: "tech:knockout"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "CanJS and Knockout both bind UI to observable view-model data; CanJS composes observable data and components while Knockout focuses on declarative MVVM bindings."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "CanJS runs in the browser and binds model data into views: escape untrusted values, validate server data, and keep canjs and its dependencies patched."
evidence:
  - {id: "ev-001", claim: "CanJS is distributed under the MIT License in the canjs/canjs repository on GitHub.", source_url: "https://github.com/canjs/canjs/blob/master/license.md", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official CanJS documentation covers installing CanJS, observable data, Components, stache templates, realtime data, and testing.", source_url: "https://canjs.com/doc/api.html", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official canjs/canjs release v2.2.0 publishes CanJS version 2.2.0.", source_url: "https://github.com/canjs/canjs/releases/tag/v2.2.0", source_tier: "tier1_official_primary", version_scope: "2.2.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official canjs/canjs releases page publishes the CanJS release history used for tracked majors."
    source_url: "https://github.com/canjs/canjs/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Knockout site describes Knockout as a JavaScript library that simplifies dynamic user interfaces with the Model-View-View Model pattern using declarative bindings and automatic UI refresh."
    source_url: "https://knockoutjs.com/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check official CanJS releases."
  - "Current CanJS release cadence and maintenance horizon were not pinned in this revision."
spec:
  package_ecosystem: "npm"
  package_name: "canjs"
  install_command: "npm install canjs"
  module_formats: ["esm", "cjs"]
  typescript_types: null
---

# CanJS

## Overview
CanJS is a JavaScript library for building web applications around observable data. DefineMaps and models hold state, Components render with stache templates, and live bindings keep views synchronized when data changes, with realtime data layers for keeping lists updated from a server.

## When to use
- Existing CanJS applications using observable models and live-bound views.
- Data-heavy single-page interfaces where manual view synchronization is the main cost.

## When to avoid
- New mainstream framework applications expecting React/Vue/Angular ecosystem depth.
- Small static pages that do not need observable state or data synchronization.

## Installation and setup
Install CanJS from npm:
```bash
npm install canjs
```

## Configuration and usage
Define an observable model value and bind it from a component:

```javascript
import { DefineMap, Component } from "canjs";

class Todo extends DefineMap {
  title = { type: "string" };
  complete = { type: "boolean", default: false };
}

const todo = new Todo({ title: "Ship it" });
// todo.complete changes propagate to bound views automatically.
```

## Limitations and trade-offs
- CanJS is maintenance-stage upstream; verify release activity before expanding a codebase on it.
- Observable/data-binding conventions are CanJS-specific and differ from React/Vue mental models.
- Ecosystem and hiring familiarity are smaller than mainstream component frameworks.

## Security and trust
- CanJS binds model values into views; escape or sanitize untrusted strings before rendering HTML.
- Validate data received from servers before binding it into observable models.
- License claims are evidenced by ev-001 and product claims by ev-002.

## Version notes
- CanJS versions on major lines with observable and component API changes; pin a major and test upgrade migrations.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | CanJS is distributed under the MIT License in the canjs/canjs repository on GitHub. | https://github.com/canjs/canjs/blob/master/license.md | 2026-12-11 |
| `ev-002` | Official CanJS documentation covers installing CanJS, observable data, Components, stache templates, realtime data, and testing. | https://canjs.com/doc/api.html | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check official CanJS releases. Current CanJS release cadence and maintenance horizon were not pinned in this revision.
