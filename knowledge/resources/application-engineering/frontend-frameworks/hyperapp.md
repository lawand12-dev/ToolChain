---
schema_version: "2.0.0"
id: "tech:hyperapp"
record_revision: 2
kind: "library"
name: "HyperApp"
aliases: ["HyperApp.js"]
summary: "Tiny JavaScript framework for building frontend applications with a single state container, actions, effects, subscriptions, and virtual DOM rendering."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source", "javascript", "frontend", "state-management", "performance"]
maintainer: {name: "Jorge Bucaran", type: "individual", url: "https://hyperapp.js.org"}
external_ids: {npm_package: "hyperapp", purl: "pkg:npm/hyperapp", github_repo: "jorgebucaran/hyperapp"}
links: {official_site: "https://hyperapp.js.org/", documentation: "https://hyperapp.dev/", repository: "https://github.com/jorgebucaran/hyperapp", changelog: null, pricing: null, security_advisories: null}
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
  latest_stable: "2.0.22"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2017-01-05'
    - major: '1'
      status: unknown
      released_at: '2017-12-28'
    - major: '2'
      status: current
      released_at: '2019-07-26'
fit:
  use_when:
    - {statement: "You want a tiny frontend framework built around one immutable state value, actions, effects, and subscriptions.", evidence_ids: ["ev-002"]}
    - {statement: "Your application logic fits declarative state-to-view rendering and you value a minimal API surface.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a large component ecosystem, server rendering framework, or React/Preact hook compatibility.", evidence_ids: ["ev-002"]}
    - {statement: "Your team is unfamiliar with The Elm Architecture style state and effects model.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "HyperApp's small core keeps apps predictable, but routing, DevTools, and integrations are DIY or third-party.", evidence_ids: ["ev-002"]}
    - {statement: "The single-state model is elegant at small scale and can become boilerplate-heavy as features grow.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:preact", relation: "alternative_to", status: "conditional", conditions: "Both are small browser UI libraries; Preact mirrors React components and hooks, HyperApp uses actions and effects.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:react", relation: "alternative_to", status: "conditional", conditions: "React provides the largest ecosystem; HyperApp provides a minimal stateful framework core.", evidence_ids: ["ev-002"]}
  - target_id: "tech:npm"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "HyperApp is installed with npm install hyperapp."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "HyperApp escapes text children by default; sanitize HTML before using any markup-injection props with untrusted data."
evidence:
  - {id: "ev-001", claim: "HyperApp is distributed under the MIT License in the jorgebucaran/hyperapp repository on GitHub.", source_url: "https://github.com/jorgebucaran/hyperapp/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official HyperApp site describes the framework, its state container, actions, effects, and getting-started usage.", source_url: "https://hyperapp.js.org/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official hyperapp/hyperapp release 2.0.22 confirms latest stable version 2.0.22.", source_url: "https://github.com/hyperapp/hyperapp/releases/tag/2.0.22", source_tier: "tier1_official_primary", version_scope: "2.0.22", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official hyperapp/hyperapp releases page publishes the 2.x release history used for tracked majors."
    source_url: "https://github.com/hyperapp/hyperapp/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official hyperapp/hyperapp tags page lists tagged releases used for tracked-major lifecycle classification."
    source_url: "https://github.com/hyperapp/hyperapp/tags"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official HyperApp README Installation section shows npm install hyperapp as the installation command."
    source_url: "https://github.com/hyperapp/hyperapp/blob/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official HyperApp releases."
  - "Documentation lives on the official site root, so links.documentation is intentionally null in this record."
spec:
  package_ecosystem: "npm"
  package_name: "hyperapp"
  install_command: "npm install hyperapp"
  module_formats: ["esm"]
---

# HyperApp

## Overview
HyperApp is a tiny JavaScript framework for building frontend applications. A single app holds one state value, actions return new state or schedule effects, subscriptions connect external events, and a view function renders virtual DOM from current state.

## When to use
- Small to medium browser applications that fit a single-state, actions-and-effects architecture.
- Teams that prefer a minimal framework API and are willing to add routing and tooling themselves.

## When to avoid
- Applications dependent on React/Preact ecosystems, hooks libraries, or server-component frameworks.
- Teams that find Elm-style state modelling unfamiliar or overly ceremonial for simple flag state.

## Installation and setup
```bash
npm install hyperapp
```

## Configuration and usage
Bootstrap an app with initial state and a view:

```javascript
import { app, h } from "hyperapp";

app({
  node: document.body,
  init: { count: 0 },
  view: (state) => h("button", {}, `Count ${state.count}`),
});
```

Actions, effects, and subscriptions extend this bootstrap as the application grows.

## Limitations and trade-offs
- Routing, forms helpers, and DevTools are not bundled; you compose third-party or hand-written pieces.
- The ecosystem is small, so most integrations are your own responsibility.
- One global state shape keeps data flow clear but can centralise too much in large applications.

## Security and trust
- HyperApp renders text safely by default; avoid raw HTML injection from untrusted input.
- Effects run arbitrary code you supply; audit effect dispatchers that touch network or storage.
- Keep hyperapp patched; license claims are evidenced by ev-001 and product claims by ev-002.

## Version notes
- HyperApp v2 is the current major line with a breaking API relative to v1; pin a major when upgrading.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | HyperApp is distributed under the MIT License in the jorgebucaran/hyperapp repository on GitHub. | https://github.com/jorgebucaran/hyperapp/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | The official HyperApp site describes the framework, its state container, actions, effects, and getting-started usage. | https://hyperapp.js.org/ | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official HyperApp releases. Documentation lives on the official site root, so links.documentation is intentionally null in this record.
