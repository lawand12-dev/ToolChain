---
schema_version: "2.0.0"
id: "tech:knockout"
record_revision: 2
kind: "library"
name: "Knockout.js"
aliases: ["Knockout"]
summary: "Client-side JavaScript library for building rich interfaces with declarative bindings, observables, and computed values on a view model."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source", "frontend", "javascript", "state-management", "components"]
maintainer: {name: "Knockout Contributors", type: "community", url: "https://knockoutjs.com"}
external_ids: {github_repo: "knockout/knockout", npm_package: "knockout"}
links: {official_site: "https://knockoutjs.com", documentation: "https://knockoutjs.com/documentation/introduction.html", repository: "https://github.com/knockout/knockout", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source library."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["browser"]
languages: ["JavaScript"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "Upstream project is in maintenance mode with infrequent releases; new projects usually prefer actively maintained reactive frameworks."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.5.3"
  lts: null
  tracked_majors: [{"major": "3", "status": "current", "released_at": "2013-10-25"}]
fit:
  use_when:
    - {statement: "You maintain a legacy browser app built on Knockout observables and declarative bindings and need to keep it working.", evidence_ids: ["ev-002"]}
    - {statement: "A small page needs two-way bindings between a view model and DOM without adopting a component framework.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You are starting a new frontend that needs an actively developed ecosystem, modern tooling, and hiring familiarity.", evidence_ids: ["ev-002"]}
    - {statement: "Your app needs a component ecosystem, SSR, or routing comparable to React, Vue, or Svelte stacks.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Knockout remains functional for existing bindings, but its maintenance cadence and ecosystem are far behind modern reactive frameworks.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:react", relation: "alternative_to", status: "conditional", conditions: "React is the actively maintained component-model alternative for new browser UIs; Knockout binds a view model to the DOM.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:vue", relation: "alternative_to", status: "conditional", conditions: "Vue provides actively maintained reactivity and components; Knockout is the legacy observables-and-bindings approach.", evidence_ids: ["ev-002"]}
  - target_id: "tech:angularjs"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "AngularJS and Knockout both use two-way binding to DOM templates; AngularJS provides a fuller MVC framework while Knockout focuses on observables."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["browser_dom_access"]
  trust_notes: "Knockout renders bound values in the browser: encode untrusted data through text bindings, avoid unsafe HTML bindings, and keep the package patched."
evidence:
  - {id: "ev-001", claim: "Knockout.js is distributed under the MIT License in the knockout/knockout repository on GitHub.", source_url: "https://github.com/knockout/knockout", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Knockout documentation introduces observables, computed observables, declarative bindings, and applyBindings setup.", source_url: "https://knockoutjs.com/documentation/introduction.html", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official knockout/knockout release v3.5.3 confirms latest stable version 3.5.3 published 2026-03-25.", source_url: https://github.com/knockout/knockout/releases/tag/v3.5.3, source_tier: "tier1_official_primary", version_scope: "3.5.3", observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official knockout/knockout releases publish the 3.x release history used for tracked majors.", source_url: https://github.com/knockout/knockout/releases, source_tier: "tier1_official_primary", version_scope: "3.x", observed_at: "2026-12-15"}
  - {id: "ev-005", claim: "Official AngularJS documentation describes its declarative templates, controllers, and two-way data binding.", source_url: https://docs.angularjs.org/guide/introduction, source_tier: "tier1_official_primary", version_scope: "1.x", observed_at: "2026-12-15"}
unknowns:
  - "TypeScript type-package maintenance status was not verified in this revision."
spec:
  package_ecosystem: "npm"
  package_name: "knockout"
  install_command: "npm install knockout"
  module_formats: ["cjs", "umd"]
  runtime_requirements: "Browser DOM"
  typescript_types: "definitely_typed"
---

# Knockout.js

## Overview
Knockout.js is a client-side JavaScript library based on the Model-View-ViewModel (MVVM) pattern. Developers declare bindings in HTML, back them with observables and computed values on a view model, and Knockout keeps the DOM synchronized as state changes.

## When to use
- Maintaining existing Knockout applications and bindings.
- Small legacy pages needing two-way form and list bindings in plain JavaScript.
- See the fit evidence IDs in the frontmatter for the documented basis of these conditions.

## When to avoid
- New applications that should adopt an actively maintained framework such as React, Vue, or Svelte.
- Workloads needing a rich component, routing, or SSR ecosystem.

## Installation and setup
Install Knockout from npm or include the browser build:

```bash
npm install knockout
```

## Configuration and usage
Bind a view model to the DOM with an observable and a text binding:

```html
<p>Name: <input data-bind="value: name, valueUpdate: 'input'" /></p>
<p>Hello, <span data-bind="text: name"></span>!</p>
<script>
  function ViewModel() {
    this.name = ko.observable("world");
  }
  ko.applyBindings(new ViewModel());
</script>
```

## Limitations and trade-offs
- Maintenance honesty: upstream releases are infrequent and the ecosystem has moved to component frameworks.
- No built-in routing, SSR, or modern build tooling story compared with current frameworks.
- Deep observable graphs can become hard to trace in large legacy apps.

## Security and trust
- Knockout renders bound values in the browser: encode untrusted data through text bindings, avoid unsafe HTML bindings, and keep the package patched.
- Treat view-model data from the network as untrusted and validate before binding to HTML.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Knockout majors are infrequent; pin an exact version for legacy apps and plan migration rather than expecting framework-style upgrades.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Knockout.js is distributed under the MIT License in the knockout/knockout repository on GitHub. | https://github.com/knockout/knockout | 2026-12-11 |
| `ev-002` | Official Knockout documentation introduces observables, computed observables, declarative bindings, and applyBindings setup. | https://knockoutjs.com/documentation/introduction.html | 2026-12-11 |

**Unknowns:** TypeScript type-package maintenance status was not verified in this revision.
