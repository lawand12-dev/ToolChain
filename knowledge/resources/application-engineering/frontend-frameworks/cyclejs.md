---
schema_version: "2.0.0"
id: "tech:cyclejs"
record_revision: 2
kind: "library"
name: "Cycle.js"
aliases: ["Cycle"]
summary: "Reactive JavaScript framework built on Rx streams and MV* drivers for predictable, highly testable single-page applications."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source", "javascript", "typescript", "frontend", "state-management"]
maintainer: {name: "Cycle.js contributors", type: "community", url: "https://cyclejs.org"}
external_ids: {npm_package: "@cycle/core", purl: "pkg:npm/%40cycle/core", github_repo: "cyclejs/cyclejs"}
links: {official_site: "https://cyclejs.org", documentation: "https://cyclejs.org/docs/", repository: "https://github.com/cyclejs/cyclejs", changelog: null, pricing: null, security_advisories: null}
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
  latest_stable: "7.0.0"
  lts: null
  tracked_majors:
    - major: '1'
      status: unknown
      released_at: "2015-06-30"
    - major: '2'
      status: unknown
      released_at: "2015-08-08"
    - major: '3'
      status: unknown
      released_at: "2015-08-17"
    - major: '4'
      status: unknown
      released_at: "2015-10-14"
    - major: '5'
      status: unknown
      released_at: "2015-10-19"
    - major: '6'
      status: unknown
      released_at: "2015-12-21"
    - major: '7'
      status: current
      released_at: "2016-06-27"
fit:
  use_when:
    - {statement: "You want a functional reactive architecture where inputs and outputs are explicit streams managed by drivers.", evidence_ids: ["ev-002"]}
    - {statement: "Your team values testability and isolates application logic from the DOM and network behind drivers.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You want a component framework with templates, server rendering, and a large ecosystem like React or Vue.", evidence_ids: ["ev-002"]}
    - {statement: "You need a framework already integrated with your build tooling and hiring pool without adopting the Rx model.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Cycle.js gives predictable unidirectional data flow, but the stream-plus-driver model is a substantial learning investment.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:rxjs", relation: "works_with", status: "conditional", conditions: "Cycle.js drivers commonly adapt DOM and HTTP interations as RxJS streams.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:react", relation: "alternative_to", status: "conditional", conditions: "React renders component trees; Cycle.js models the whole app as streams flowing through drivers.", evidence_ids: ["ev-002"]}
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "@cycle/dom is built from TypeScript sources with tsc and ships .d.ts typings for TypeScript consumers."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Cycle.js applications render driver output into the DOM; encode untrusted values and treat HTTP driver responses as untrusted input."
evidence:
  - {id: "ev-001", claim: "Cycle.js is distributed under the MIT License in the cyclejs/cyclejs repository on GitHub.", source_url: "https://github.com/cyclejs/cyclejs/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Cycle.js documentation describes main/sources, drivers, run(), and building applications as streams.", source_url: "https://cyclejs.org/docs/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official cyclejs/cyclejs release v7.0.0 (Cycle Diversity) confirms latest stable version 7.0.0.", source_url: "https://github.com/cyclejs/cyclejs/releases/tag/v7.0.0", source_tier: "tier1_official_primary", version_scope: "7.0.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official cyclejs/cyclejs releases page publishes Cycle.js releases used for tracked majors."
    source_url: "https://github.com/cyclejs/cyclejs/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official @cycle/dom package manifest builds with tsc, ships TypeScript typings, and lists typescript as a devDependency."
    source_url: "https://github.com/cyclejs/cyclejs/blob/master/dom/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official Cycle.js releases."
  - "Current release cadence and maintainer activity level were not pinned in this revision."
spec:
  package_ecosystem: "npm"
  package_name: "@cycle/core"
  install_command: "npm install @cycle/core @cycle/dom @cycle/rxjs"
  module_formats: ["esm", "cjs"]
  typescript_types: "bundled"
---

# Cycle.js

## Overview
Cycle.js is a functional reactive JavaScript framework in which an application is a pure function from sources (inputs) to sinks (outputs). Drivers adapt external systems such as the DOM, HTTP, and history into streams, which keeps core logic isolated and easy to test.

## When to use
- Applications built around explicit input/output streams and driver boundaries.
- Teams that want highly testable logic separated from DOM and network side effects.

## When to avoid
- New web apps that want React/Vue-style components, templates, and server rendering out of the box.
- Teams unwilling to adopt Rx-style stream composition across the whole UI.

## Installation and setup
```bash
npm install @cycle/core @cycle/dom @cycle/rxjs
```

## Configuration and usage
A minimal Cycle.js app with the DOM driver:
```javascript
import { run } from "@cycle/core";
import { makeDOMDriver, div, h1 } from "@cycle/dom";

function main(sources) {
  const clicks$ = sources.DOM.select("button").events("click");
  return {
    DOM: clicks$.mapTo(div([h1("Hello Cycle.js")])).startWith(div([h1("Click me")])),
  };
}

run(main, { DOM: makeDOMDriver("#app") });
```

## Limitations and trade-offs
- The stream/driver model is powerful but unfamiliar to developers raised on component frameworks.
- The ecosystem and driver packages are smaller than React or Vue tooling.
- Server rendering and hydration require extra driver and setup work.

## Security and trust
- Cycle.js applications render driver output into the DOM; encode untrusted values and treat HTTP driver responses as untrusted input.
- Escape values rendered through drivers; Cycle.js does not sanitize sink output for you.
- Keep @cycle/* and rxjs patched; license claims are evidenced by ev-001 and product claims by ev-002.

## Version notes
- Cycle.js packages version semantically; pin the @cycle/* family together because drivers share the run() API.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Cycle.js is distributed under the MIT License in the cyclejs/cyclejs repository on GitHub. | https://github.com/cyclejs/cyclejs/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Cycle.js documentation describes main/sources, drivers, run(), and building applications as streams. | https://cyclejs.org/docs/ | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Cycle.js releases. Current release cadence and maintainer activity level were not pinned in this revision.
