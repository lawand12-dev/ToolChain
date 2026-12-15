---
schema_version: "2.0.0"
id: "tech:mithril"
record_revision: 2
kind: "library"
name: "Mithril.js"
aliases: ["Mithril"]
summary: "Lightweight JavaScript framework for single-page applications built on virtual DOM rendering, hyperscript, routing, and request utilities in a small core."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source", "javascript", "typescript", "frontend", "routing", "performance"]
maintainer: {name: "Mithril contributors", type: "community", url: "https://mithril.js.org"}
external_ids: {npm_package: "mithril", purl: "pkg:npm/mithril", github_repo: "MithrilJS/mithril.js"}
links: {official_site: "https://mithril.js.org", documentation: "https://mithril.js.org/simple-application.html", repository: "https://github.com/MithrilJS/mithril.js", changelog: null, pricing: null, security_advisories: null}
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
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.3.8"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2014-04-02'
    - major: '1'
      status: eol
      released_at: '2017-01-30'
      snapshot_path: "knowledge/versions/tech-mithril/1.md"
      migration_url: "https://registry.npmjs.org/mithril"
    - major: '2'
      status: current
      released_at: '2019-07-24'
    - major: '3'
      status: unknown
      released_at: '2022-06-06'
fit:
  use_when:
    - {statement: "You want a small single-page application framework combining virtual DOM rendering, routing, and request helpers.", evidence_ids: ["ev-002"]}
    - {statement: "Your bundle budget is tight and you prefer hyperscript or JSX-style vnode creation over a heavier framework runtime.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need React Server Components, large first-party ecosystems, or framework conventions shared by most hiring pools.", evidence_ids: ["ev-002"]}
    - {statement: "Your team already standardised on Preact or React component and hooks patterns.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Mithril ships routing, requests, and rendering in one small core, but its ecosystem is much smaller than React's.", evidence_ids: ["ev-002"]}
    - {statement: "Its component and redraw model differs from hooks-based frameworks, so libraries rarely port directly.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:preact", relation: "alternative_to", status: "conditional", conditions: "Both are small virtual DOM libraries; Preact mirrors React hooks, Mithril bundles routing and requests.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:react", relation: "alternative_to", status: "conditional", conditions: "React offers the largest component ecosystem; Mithril offers a smaller integrated routing and request core.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:vue", relation: "alternative_to", status: "conditional", conditions: "Both build browser user interfaces; Mithril provides a small virtual DOM core with routing while Vue provides a component framework with templates.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Mithril escapes text vnodes by default; sanitize any HTML rendered through innerHTML-style attributes from untrusted data."
evidence:
  - {id: "ev-001", claim: "Mithril.js is distributed under the MIT License in the MithrilJS/mithril.js repository on GitHub.", source_url: "https://github.com/MithrilJS/mithril.js/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official Mithril.js site describes installation, virtual DOM rendering, routing, requests, and component APIs.", source_url: "https://mithril.js.org/index.html", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"Official MithrilJS/mithril.js release v2.3.8 confirms latest stable version 2.3.8.","source_url":"https://github.com/MithrilJS/mithril.js/releases/tag/v2.3.8","source_tier":"tier1_official_primary","version_scope":"2.3.8","observed_at":"2026-12-15"}
  - id: ev-004
    claim: 'Official MithrilJS/mithril.js releases page publishes the 2.x release history used for tracked majors.'
    source_url: https://github.com/MithrilJS/mithril.js/releases
    source_tier: tier1_official_primary
    version_scope: 2.x
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Official Mithril.js documentation covers building a simple Mithril application.'
    source_url: https://mithril.js.org/simple-application.html
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-15'
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official Mithril.js releases."
  - "Documentation lives on the official site root, so links.documentation is intentionally null in this record."
spec:
  package_ecosystem: "npm"
  package_name: "mithril"
  install_command: "npm install mithril"
  module_formats: ["esm", "cjs"]
  typescript_types: "bundled"
---

# Mithril.js

## Overview
Mithril.js is a lightweight client-side JavaScript framework for single-page applications. It renders virtual DOM nodes with hyperscript, provides hash or history routing, performs XHR/fetch requests, and includes a small component model designed for low overhead.

## When to use
- Small single-page applications where bundled routing and request utilities avoid extra dependencies.
- Teams comfortable with hyperscript or JSX-style vnode creation and a redraw-based rendering loop.

## When to avoid
- Applications that depend on the React ecosystem, React Server Components, or hooks libraries written for React/Preact.
- Larger teams that want file routing, server rendering frameworks, and extensive first-party tooling.

## Installation and setup
```bash
npm install mithril
```

## Configuration and usage
Mount a routed component with Mithril's router:

```javascript
import m from "mithril";

const Hello = {
  view: () => m("main", [m("h1", "Hello"), m("p", "Mithril app")]),
};

m.route(document.body, "/", {
  "/": Hello,
});
```

## Limitations and trade-offs
- Mithril's community and package ecosystem are far smaller than React or Vue.
- Components use Mithril's own lifecycle and redraw semantics rather than hooks conventions.
- Server-rendering options exist but are less central than browser rendering workflows.

## Security and trust
- Mithril escapes text by default; never inject unsanitized HTML through trusted-content attributes.
- Request helpers send credentials only when configured; review CORS and token handling in your app code.
- Keep mithril patched; license claims are evidenced by ev-001 and product claims by ev-002.

## Version notes
- Mithril versions semantically on the 2.x line; pin a major because routing and redraw behaviour are core APIs.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Mithril.js is distributed under the MIT License in the MithrilJS/mithril.js repository on GitHub. | https://github.com/MithrilJS/mithril.js/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | The official Mithril.js site describes installation, virtual DOM rendering, routing, requests, and component APIs. | https://mithril.js.org/index.html | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Mithril.js releases. Documentation lives on the official site root, so links.documentation is intentionally null in this record.
