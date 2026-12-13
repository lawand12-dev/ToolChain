---
schema_version: "2.0.0"
id: "tech:redux-toolkit"
record_revision: 1
kind: "library"
name: "Redux Toolkit"
aliases: ["RTK"]
summary: "Official Redux team's toolset for Redux state management, bundling createSlice, configureStore, RTK Query, and batteries-included best practices."
primary_category: "application-engineering"
subcategory: "state-data-fetching"
tags: ["open-source", "react", "typescript", "javascript", "state-management"]
maintainer:
  name: "Redux Team"
  type: "community"
  url: "https://redux-toolkit.js.org"
external_ids:
  context7_id: "/reduxjs/redux-toolkit"
  npm_package: "@reduxjs/toolkit"
  github_repo: "reduxjs/redux-toolkit"
links:
  official_site: "https://redux-toolkit.js.org"
  documentation: "https://redux-toolkit.js.org/introduction/getting-started"
  repository: "https://github.com/reduxjs/redux-toolkit"
  changelog: null
  pricing: null
  security_advisories: null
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
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.16.0"
  lts: null
  tracked_majors: [{"major": "2", "status": "current", "released_at": "2023-12-04"}]
fit:
  use_when:
    - {statement: "You need predictable, debuggable client state with DevTools across a large React application.", evidence_ids: ["ev-002"]}
    - {statement: "Your team wants RTK Query for server-state caching alongside slice-based reducers in one official package.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your shared UI state is small and local; Context, Zustand, or Jotai would be far lighter to operate.", evidence_ids: ["ev-002"]}
    - {statement: "You are outside React and do not want Redux's store and middleware ceremony for simple state needs.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Redux Toolkit removes old Redux boilerplate but still imposes a store-shaped architecture on the team.", evidence_ids: ["ev-002"]}
    - {statement: "RTK Query caching is powerful yet must be modelled carefully to avoid duplicated server-state owners.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:react", relation: "works_with", status: "verified", conditions: "Redux Toolkit is most commonly paired with React through react-redux bindings.", evidence_ids: ["ev-002"]}
  - target_id: tech:immer
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:redux
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:redux-thunk
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Never store secrets in the Redux store or persist middleware backed by localStorage."
evidence:
  - {id: "ev-001", claim: "Redux Toolkit is distributed under the MIT License in the reduxjs/redux-toolkit repository on GitHub.", source_url: "https://github.com/reduxjs/redux-toolkit/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official documentation for Redux Toolkit describes its purpose, installation, and core APIs at the official site.", source_url: "https://redux-toolkit.js.org/introduction/getting-started", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"npm registry confirms @reduxjs/toolkit latest stable version 2.16.0 (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/@reduxjs%2ftoolkit","source_tier":"tier2_registry_advisory","version_scope":"2.16.0","observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "Tracked majors (2) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://registry.npmjs.org/%40reduxjs%2Ftoolkit", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:immer for tech:redux-toolkit: npm registry dependencies of @reduxjs/toolkit@2.16.0: ^11.2.14 (source: https://registry.npmjs.org/%40reduxjs%2Ftoolkit).'
    source_url: https://registry.npmjs.org/%40reduxjs%2Ftoolkit
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:redux for tech:redux-toolkit: npm registry dependencies of @reduxjs/toolkit@2.16.0: ^5.0.1 (source: https://registry.npmjs.org/%40reduxjs%2Ftoolkit).'
    source_url: https://registry.npmjs.org/%40reduxjs%2Ftoolkit
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:redux-thunk for tech:redux-toolkit: npm registry dependencies of @reduxjs/toolkit@2.16.0: ^3.1.0 (source: https://registry.npmjs.org/%40reduxjs%2Ftoolkit).'
    source_url: https://registry.npmjs.org/%40reduxjs%2Ftoolkit
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Latest stable exact patch version was not pinned in this record: Exact latest stable patch version at review time."
spec:
  package_ecosystem: "npm"
  package_name: "@reduxjs/toolkit"
  install_command: "npm install @reduxjs/toolkit react-redux"
  module_formats: ["esm", "cjs"]
  typescript_types: "bundled"
---

# Redux Toolkit

## Overview
Redux Toolkit (RTK) is the official recommended way to write Redux logic, providing createSlice for immutable reducer writing, configureStore with sensible defaults, and RTK Query for data fetching and caching.

## When to use
- You need predictable, debuggable client state with DevTools across a large React application.
- Your team wants RTK Query for server-state caching alongside slice-based reducers in one official package.
- See the fit evidence IDs in the frontmatter for the documented basis of these conditions.

## When to avoid
- Your shared UI state is small and local; Context, Zustand, or Jotai would be far lighter to operate.
- You are outside React and do not want Redux's store and middleware ceremony for simple state needs.

## Installation and setup
```bash
npm install @reduxjs/toolkit react-redux
```

## Configuration and usage
```typescript
import { configureStore, createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
  name: "counter",
  initialState: { value: 0 },
  reducers: {
    increment: (state) => {
      state.value += 1;
    },
  },
});

export const store = configureStore({
  reducer: { counter: counterSlice.reducer },
});
```

## Limitations and trade-offs
- Redux Toolkit removes old Redux boilerplate but still imposes a store-shaped architecture on the team.
- RTK Query caching is powerful yet must be modelled carefully to avoid duplicated server-state owners.
- Store-centric architecture is heavier than atom or hook-store alternatives for transient UI state.
- Server state owned by both RTK Query and component state creates duplication risks if modelled loosely.

## Security and trust
- Never store secrets in the Redux store or persist middleware backed by localStorage.
- Validate and sanitize data entering reducers from untrusted sources before rendering it.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Latest stable patch was not pinned in this record; Redux Toolkit follows semantic versioning for @reduxjs/toolkit.
- Exact latest-stable patch versions are not pinned in this record where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | MIT license in official repository | reduxjs/redux-toolkit LICENSE | 2026-12-11 |
| `ev-002` | Official documentation and core API description | https://redux-toolkit.js.org/introduction/getting-started | 2026-12-11 |

**Unknowns:** Latest stable exact patch version was not pinned in this record: Exact latest stable patch version at review time.
