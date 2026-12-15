---
schema_version: "2.0.0"
id: "tech:marionette"
record_revision: 2
kind: "library"
name: "Marionette.js"
aliases: ["Backbone.Marionette"]
summary: "JavaScript library on Backbone that adds Application, Regions, LayoutViews, CompositeViews, and Behaviors for structured single-page interface lifecycles."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source", "javascript", "frontend", "components", "routing"]
maintainer: {name: "Marionette contributors", type: "community", url: "https://marionettejs.org"}
external_ids: {npm_package: "backbone.marionette", purl: "pkg:npm/backbone.marionette", github_repo: "marionettejs/backbone.marionette"}
links: {official_site: "https://marionettejs.org", documentation: "https://marionettejs.com/", repository: "https://github.com/marionettejs/backbone.marionette", changelog: null, pricing: null, security_advisories: null}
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
languages: ["JavaScript"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "Marionette is maintained for existing Backbone applications; new builds should check current upstream activity."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "4.1.3"
  lts: null
  tracked_majors:
    - major: '1'
      status: unknown
      released_at: '2013-03-24'
    - major: '2'
      status: eol
      released_at: '2014-06-18'
      snapshot_path: "knowledge/versions/tech-marionette/2.md"
      migration_url: "https://registry.npmjs.org/backbone.marionette"
    - major: '3'
      status: unknown
      released_at: '2016-08-23'
    - major: '4'
      status: current
      released_at: '2018-08-06'
fit:
  use_when:
    - {statement: "You maintain a Backbone single-page application and want explicit Regions, LayoutViews, and application lifecycle management.", evidence_ids: ["ev-002"]}
    - {statement: "You need structured composite and collection views over Backbone Models and Collections.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You are starting a new application and prefer a maintained reactive component framework such as React or Vue.", evidence_ids: ["ev-002"]}
    - {statement: "You do not use Backbone and do not want its Model, View, and event conventions.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Marionette organises Backbone views and lifecycles well, traded against staying on jQuery-era Backbone patterns and templates.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:backbone", relation: "works_with", status: "conditional", conditions: "Marionette v4 applications build on Backbone Models, Collections, Views, and events.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:vue", relation: "alternative_to", status: "conditional", conditions: "Vue provides reactive components and templates; Marionette composes Backbone views through Regions and LayoutViews.", evidence_ids: ["ev-002"]}
  - target_id: "tech:underscore"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Marionette 4.1.3 peerDependencies require underscore ^1.8.3 (and backbone ^1.3.3) per its package.json."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Marionette runs in the browser over your templates: escape model data before rendering, keep Backbone and jQuery-era dependencies patched, and audit template helpers."
evidence:
  - {id: "ev-001", claim: "Marionette.js is distributed under the MIT License in the marionettejs/backbone.marionette repository.", source_url: "https://github.com/marionettejs/backbone.marionette/blob/master/license.txt", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Marionette.js documentation describes Application, Regions, LayoutViews, CompositeViews, Behaviors, and view lifecycles on Backbone.", source_url: "https://marionettejs.org", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official marionettejs/marionette release v4.1.3 confirms latest stable version 4.1.3 (canonical repo; backbone.marionette redirects here).", source_url: "https://github.com/marionettejs/marionette/releases/tag/v4.1.3", source_tier: "tier1_official_primary", version_scope: "4.1.3", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official marionettejs/marionette releases page publishes the 4.x release history used for tracked majors."
    source_url: "https://github.com/marionettejs/marionette/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official marionettejs/marionette releases page lists 4.x releases with publication dates used for tracked majors."
    source_url: "https://github.com/marionettejs/marionette/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official backbone.marionette 4.1.3 package.json lists underscore ^1.8.3 under peerDependencies."
    source_url: "https://raw.githubusercontent.com/marionettejs/marionette/v4.1.3/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.1.3"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the installed backbone.marionette package and official releases."
  - "Current upstream release cadence for backbone.marionette was not pinned in this revision."
spec:
  package_ecosystem: "npm"
  package_name: "backbone.marionette"
  install_command: "npm install backbone.marionette"
  module_formats: ["esm", "cjs"]
  typescript_types: "definitely_typed"
---

# Marionette.js

## Overview
Marionette.js (Backbone.Marionette) is a JavaScript library that structures Backbone applications. An Application owns Regions mounted on DOM elements, LayoutViews compose child views into named regions, CompositeViews render collections, and Behaviors attach reusable logic to views.

It deliberately builds on Backbone Models, Collections, and Views rather than replacing them, so teams keep their REST sync while gaining predictable view lifecycles and teardown.

## When to use
- You maintain a Backbone single-page application and want explicit Regions, LayoutViews, and application lifecycle management.
- You need structured composite and collection views over Backbone Models and Collections.

## When to avoid
- You are starting a new application and prefer a maintained reactive component framework such as React or Vue.
- You do not use Backbone and do not want its Model, View, and event conventions.

## Installation and setup
```bash
npm install backbone.marionette
```

## Configuration and usage
Start a Marionette application, declare a region, and show a view:

```javascript
const App = new Backbone.Marionette.Application({ regionRoot: "#app" });
App.addRegions({ main: "#main" });
App.on("start", () => {
  App.main.show(new Backbone.Marionette.View({
    template: () => "<h1>Hello Marionette</h1>",
  }));
});
App.start();
```

## Limitations and trade-offs
- View lifecycle and region management are Marionette's strength; rendering itself stays template-based, not reactive.
- Staying on Backbone and underscore-style templates means older patterns than current component frameworks.
- Check the installed major before upgrading: Marionette v4 and later releases changed application and region APIs.

## Security and trust
- Marionette runs in the browser over your templates: escape model data before rendering, keep Backbone and jQuery-era dependencies patched, and audit template helpers.
- Escape untrusted model values in templates and review any custom template helpers as executable code.
- License claims are evidenced by ev-001 and product claims are evidenced by ev-002.

## Version notes
- Marionette versions semantically on the backbone.marionette line; pin a minor because Region and lifecycle APIs changed between majors.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Marionette.js is distributed under the MIT License in the marionettejs/backbone.marionette repository. | https://github.com/marionettejs/backbone.marionette/blob/master/license.txt | 2026-12-11 |
| `ev-002` | Official Marionette.js documentation describes Application, Regions, LayoutViews, CompositeViews, Behaviors, and view lifecycles on Backbone. | https://marionettejs.org | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the installed backbone.marionette package and official releases. Current upstream release cadence for backbone.marionette was not pinned in this revision.
