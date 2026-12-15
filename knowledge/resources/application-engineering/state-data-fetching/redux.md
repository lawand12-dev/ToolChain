---
schema_version: "2.0.0"
id: "tech:redux"
record_revision: 2
kind: "library"
name: "Redux"
aliases: ["Redux.js"]
summary: "Redux is a predictable state container for JavaScript apps that centralizes state in a store updated by pure reducers and observed via subscriptions."
primary_category: "application-engineering"
subcategory: "state-data-fetching"
tags: ["open-source", "javascript", "typescript", "state-management"]
maintainer: {name: "Redux team", type: "community", url: "https://redux.js.org"}
external_ids: {context7_id: "/reduxjs/redux", npm_package: "redux", purl: "pkg:npm/redux", github_repo: "reduxjs/redux"}
links: {official_site: "https://redux.js.org", documentation: "https://redux.js.org/introduction/getting-started", repository: "https://github.com/reduxjs/redux", changelog: null, pricing: null, security_advisories: null}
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
  latest_stable: "5.0.1"
  lts: null
  tracked_majors: [{"major": "5", "status": "current", "released_at": "2023-12-04"}]
fit:
  use_when:
    - {statement: "You need a framework-agnostic predictable state container with pure reducers, subscriptions, and middleware.", evidence_ids: ["ev-002"]}
    - {statement: "Your app has complex shared state where explicit actions/reducers and time-travelling debugging help.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your shared state is small; the official Redux Toolkit (@reduxjs/toolkit) is the recommended way to write Redux logic today.", evidence_ids: ["ev-002"]}
    - {statement: "You mainly need server-state caching/fetching, where a data-fetching library fits better than a client store alone.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Core Redux is small and predictable, but modern apps should adopt Redux Toolkit for slices, immutable helpers, and RTK Query rather than hand-wiring store boilerplate.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:redux-toolkit", relation: "alternative_to", status: "conditional", conditions: "Redux Toolkit is the Redux team's recommended successor toolset for writing Redux logic.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:react", relation: "works_with", status: "conditional", conditions: "Redux is framework-agnostic and commonly paired with React through bindings.", evidence_ids: ["ev-002"]}
  - target_id: "tech:zustand"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Redux and Zustand both manage application state; Redux uses a central store with reducers and middleware while Zustand uses a minimal hook-based store."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Never store secrets in the Redux store; validate/sanitize actions entering reducers from untrusted sources."
evidence:
  - {id: "ev-001", claim: "Redux is distributed under the MIT License in the reduxjs/redux repository on GitHub.", source_url: "https://github.com/reduxjs/redux/blob/master/LICENSE.md", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Redux introduction explains stores, actions, reducers, and the three principles of predictable state.", source_url: "https://redux.js.org/introduction/getting-started", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official reduxjs/redux release v5.0.1 confirms version 5.0.1 in this record.", source_url: "https://github.com/reduxjs/redux/releases/tag/v5.0.1", source_tier: "tier1_official_primary", version_scope: "5.0.1", observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official reduxjs/redux releases page publishes the Redux release history used for tracked majors.", source_url: "https://github.com/reduxjs/redux/releases", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-005", claim: "Official pmndrs/zustand repository describes Zustand as a small, fast and scalable state-management solution.", source_url: "https://github.com/pmndrs/zustand", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check official Redux releases."
spec:
  package_ecosystem: "npm"
  package_name: "redux"
  install_command: "npm install redux"
  module_formats: ["esm", "cjs"]
  typescript_types: "bundled"
---

# Redux

## Overview
Redux is a state container that holds application state in a single store. State changes only through dispatched actions processed by pure reducer functions, subscribers are notified of changes, and middleware can enhance dispatch for async work, logging, or side effects.

## When to use
- You need a framework-agnostic predictable state container with pure reducers, subscriptions, and middleware.
- Your app has complex shared state where explicit actions/reducers and time-travelling debugging help.
- See the fit evidence IDs in the frontmatter for the documented basis of these conditions.

## When to avoid
- Your shared state is small; the official Redux Toolkit (@reduxjs/toolkit) is the recommended way to write Redux logic today.
- You mainly need server-state caching/fetching, where a data-fetching library fits better than a client store alone.

## Installation and setup
Install the core store package:

```bash
npm install redux
```

## Configuration and usage
```javascript
import { createStore } from 'redux';

function counter(state = 0, action) {
  switch (action.type) {
    case 'counter/increment':
      return state + 1;
    default:
      return state;
  }
}

const store = createStore(counter);
store.dispatch({ type: 'counter/increment' });
```

## Limitations and trade-offs
- Core Redux is small and predictable, but modern apps should adopt Redux Toolkit for slices, immutable helpers, and RTK Query rather than hand-wiring store boilerplate.
- Hand-written core Redux needs separate tooling for immutable updates and async logic; Redux Toolkit bundles those defaults.
- Single-store architecture is heavier than atom/hook stores for small or transient UI state.

## Security and trust
- Never store secrets in the Redux store; validate/sanitize actions entering reducers from untrusted sources.
- Keep secrets out of the store and persisted state, validate action payloads, and patch redux via npm audit.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Redux follows semantic versioning for the redux package; new applications should check Redux Toolkit guidance.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Redux is distributed under the MIT License in the reduxjs/redux repository on GitHub. | https://github.com/reduxjs/redux/blob/master/LICENSE.md | 2026-12-11 |
| `ev-002` | Official Redux introduction explains stores, actions, reducers, and the three principles of predictable state. | https://redux.js.org/introduction/getting-started | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check official Redux releases.
