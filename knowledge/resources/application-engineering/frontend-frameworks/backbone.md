---
schema_version: "2.0.0"
id: "tech:backbone"
record_revision: 1
kind: "library"
name: "Backbone.js"
aliases: ["Backbone"]
summary: "Lightweight JavaScript MV* library providing Models, Views, Collections, events, and a Router synced to REST endpoints for single-page applications."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source", "javascript", "frontend", "routing", "components"]
maintainer: {name: "Jeremy Ashkenas", type: "individual", url: "https://backbonejs.org"}
external_ids: {context7_id: "/jashkenas/backbone", npm_package: "backbone", purl: "pkg:npm/backbone", github_repo: "jashkenas/backbone"}
links: {official_site: "https://backbonejs.org", documentation: "https://backbonejs.org/docs/backbone.html", repository: "https://github.com/jashkenas/backbone", changelog: null, pricing: null, security_advisories: null}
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
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.6.1"
  tracked_majors: [{"major": "1", "status": "current", "released_at": "2013-03-20"}]
  lts: null
fit:
  use_when:
    - {statement: "You are building a classic single-page application around REST-backed Models, Collections, Views, and a client Router.", evidence_ids: ["ev-002"]}
    - {statement: "You want to add structure and event-driven models to an existing page without adopting a full component framework.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need declarative reactive rendering, TypeScript-first components, and server rendering from a modern framework such as React or Vue.", evidence_ids: ["ev-002"]}
    - {statement: "Your team expects a batteries-included CLI, file routing, and a large first-party ecosystem.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Backbone is small and unopinionated, so DOM rendering, templating, and component composition remain your responsibility.", evidence_ids: ["ev-002"]}
    - {statement: "The optional Underscore dependency and jQuery-era patterns feel dated beside modern framework tooling.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:emberjs", relation: "alternative_to", status: "conditional", conditions: "Ember.js is a batteries-included framework; Backbone.js is a minimal MV* core you assemble yourself.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:vue", relation: "alternative_to", status: "conditional", conditions: "Vue provides reactive components and templates; Backbone provides models, views, and REST sync without a renderer.", evidence_ids: ["ev-002"]}
  - target_id: tech:underscore
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Backbone syncs models to REST endpoints; validate server responses and encode model values before inserting them into the DOM."
evidence:
  - {id: "ev-001", claim: "Backbone.js is distributed under the MIT License in the jashkenas/backbone repository on GitHub.", source_url: "https://github.com/jashkenas/backbone/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Backbone.js documentation describes Models, Views, Collections, events, the Router, and REST sync.", source_url: "https://backbonejs.org/docs/backbone.html", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"npm registry confirms backbone latest stable version 1.6.1 (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/backbone","source_tier":"tier2_registry_advisory","version_scope":"1.6.1","observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "Tracked majors (1) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://registry.npmjs.org/backbone", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-005", "claim": "Tracked majors (1) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://registry.npmjs.org/backbone", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:underscore for tech:backbone: npm registry dependencies of backbone@1.6.1: >=1.8.3 (source: https://registry.npmjs.org/backbone).'
    source_url: https://registry.npmjs.org/backbone
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official Backbone.js releases."
  - "Current release cadence and maintainer activity level were not pinned in this revision."
spec:
  package_ecosystem: "npm"
  package_name: "backbone"
  install_command: "npm install backbone"
  module_formats: ["esm", "cjs"]
  typescript_types: "definitely_typed"
---

# Backbone.js

## Overview
Backbone.js is a lightweight JavaScript library that gives web applications structure with a separation between models, views, collections, and events. Models and collections sync to REST endpoints, views render from templates, and a Router maps URLs to view actions for single-page applications.

## When to use
- Classic single-page applications that want REST-backed models, collections, and URL routing without a renderer.
- Adding data modelling and routing structure to an existing server-rendered or jQuery-based page.

## When to avoid
- New applications that want reactive components, TypeScript-first tooling, and server rendering from React, Vue, or Angular.
- Teams that need a large component ecosystem, CLI scaffolding, and file-based routing out of the box.

## Installation and setup
```bash
npm install backbone
```

## Configuration and usage
Define a model synced to a REST endpoint and render it from a view:

```javascript
import Backbone from "backbone";

const Todo = Backbone.Model.extend({ urlRoot: "/todos" });
const todoView = new Backbone.View({
  el: document.body,
  initialize() { this.listenTo(todo, "change", this.render); },
  render() { this.el.textContent = todo.get("title"); return this; },
});
const todo = new Todo({ title: "Ship it" });
todo.fetch();
```

## Limitations and trade-offs
- Backbone's unopinionated core leaves templating, rendering, and component composition to your own code.
- Views do not re-render automatically from model state; you wire events yourself.
- The ecosystem and tooling are older than modern component frameworks, with fewer maintained packages.

## Security and trust
- Backbone sync sends model data to REST endpoints; validate server responses before trusting attribute values.
- Escape model values before inserting them into HTML; Backbone does not sanitize view output for you.
- Keep backbone and its dependencies patched; license claims are evidenced by ev-001 and product claims by ev-002.

## Version notes
- Backbone versions semantically on the 1.x line; pin a minor version because sync and event behaviour rarely change.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Backbone.js is distributed under the MIT License in the jashkenas/backbone repository on GitHub. | https://github.com/jashkenas/backbone/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Backbone.js documentation describes Models, Views, Collections, events, the Router, and REST sync. | https://backbonejs.org/docs/backbone.html | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Backbone.js releases. Current release cadence and maintainer activity level were not pinned in this revision.
