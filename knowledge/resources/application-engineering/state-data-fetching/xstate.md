---
schema_version: "2.0.0"
id: "tech:xstate"
record_revision: 2
kind: "library"
name: "XState"
aliases: ["XState Machines"]
summary: "State machine and actor-model library for modelling predictable application workflows, async flows, and UI state as declarative machines."
primary_category: "application-engineering"
subcategory: "state-data-fetching"
tags: ["open-source", "typescript", "javascript", "state-management", "workflows"]
maintainer:
  name: "Stately"
  type: "company"
  url: "https://xstate.js.org"
external_ids:
  context7_id: "/statelyai/xstate"
  npm_package: "xstate"
  purl: "pkg:npm/xstate"
  github_repo: "statelyai/xstate"
links:
  official_site: "https://xstate.js.org"
  documentation: "https://stately.ai/docs/xstate"
  repository: "https://github.com/statelyai/xstate"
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
platforms: ["browser", "linux", "macos", "windows", "cross-platform"]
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
  latest_stable: "5.33.5"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2017-05-24'
    - major: '1'
      status: eol
      released_at: '2017-08-24'
      snapshot_path: "knowledge/versions/tech-xstate/1.md"
      migration_url: "https://registry.npmjs.org/xstate"
    - major: '2'
      status: eol
      released_at: '2017-11-22'
      snapshot_path: "knowledge/versions/tech-xstate/2.md"
      migration_url: "https://registry.npmjs.org/xstate"
    - major: '3'
      status: eol
      released_at: '2017-12-23'
      snapshot_path: "knowledge/versions/tech-xstate/3.md"
      migration_url: "https://registry.npmjs.org/xstate"
    - major: '4'
      status: eol
      released_at: '2018-10-29'
      snapshot_path: "knowledge/versions/tech-xstate/4.md"
      migration_url: "https://registry.npmjs.org/xstate"
    - major: '5'
      status: current
      released_at: '2023-12-01'
    - major: '6'
      status: unknown
      released_at: '2026-06-20'
fit:
  use_when:
    - {statement: "Your UI or backend workflow has explicit states and transitions, such as checkout, media players, or request lifecycles.", evidence_ids: ["ev-002"]}
    - {statement: "You need testable, visualizable state logic with actors for async work, timers, and child processes.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your state is simple flags and derived values where a small store or atom library communicates intent faster.", evidence_ids: ["ev-002"]}
    - {statement: "Your team will not invest in modelling transitions explicitly and would treat the machine as ceremony.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Explicit machines make impossible states unrepresentable but require upfront modelling effort.", evidence_ids: ["ev-002"]}
    - {statement: "Actor hierarchies scale to complex workflows at the cost of a steeper API learning curve.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:react", relation: "works_with", status: "verified", conditions: "XState integrates with React through @xstate/react bindings.", evidence_ids: ["ev-002"]}
  - target_id: "tech:vue"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "XState integrates with Vue through the @xstate/vue package and its useMachine composition function."
    status: "verified"
    evidence_ids: ["ev-006"]
  - target_id: "tech:redux"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both manage JavaScript application state; XState models explicit state machines and actors while Redux uses a central store updated by reducers."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-007"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Machine inputs are events; validate payloads from user input before using them in guards or actions."
evidence:
  - {id: "ev-001", claim: "XState is distributed under the MIT License in the statelyai/xstate repository on GitHub.", source_url: "https://github.com/statelyai/xstate/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official documentation for XState describes its purpose, installation, and core APIs at the official site.", source_url: "https://stately.ai/docs/xstate", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official statelyai/xstate release xstate@5.33.5 confirms latest stable version 5.33.5.", source_url: "https://github.com/statelyai/xstate/releases/tag/xstate%405.33.5", source_tier: "tier1_official_primary", version_scope: "5.33.5", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official statelyai/xstate releases page publishes the 5.x release history used for tracked majors."
    source_url: "https://github.com/statelyai/xstate/releases"
    source_tier: "tier1_official_primary"
    version_scope: "5.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official statelyai/xstate releases page lists versioned releases."
    source_url: "https://github.com/statelyai/xstate/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official @xstate/vue package README describes utilities for using XState with Vue, installed alongside xstate via npm."
    source_url: "https://raw.githubusercontent.com/statelyai/xstate/main/packages/xstate-vue/README.md"
    source_tier: "tier1_official_primary"
    version_scope: "5.x"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Redux site describes Redux as a JS library for predictable and maintainable global state management that works with any UI layer."
    source_url: "https://redux.js.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable exact patch version was not pinned in this record: Exact latest stable patch version at review time."
spec:
  package_ecosystem: "npm"
  package_name: "xstate"
  install_command: "npm install xstate"
  module_formats: ["esm", "cjs"]
  typescript_types: "bundled"
---

# XState

## Overview
XState is a state machine library implementing the actor model: machines describe states and transitions, and actors execute them while handling events. It integrates with React, Vue, and other frameworks through adapters.

## When to use
- Your UI or backend workflow has explicit states and transitions, such as checkout, media players, or request lifecycles.
- You need testable, visualizable state logic with actors for async work, timers, and child processes.
- See the fit evidence IDs in the frontmatter for the documented basis of these conditions.

## When to avoid
- Your state is simple flags and derived values where a small store or atom library communicates intent faster.
- Your team will not invest in modelling transitions explicitly and would treat the machine as ceremony.

## Installation and setup
```bash
npm install xstate
```

## Configuration and usage
```typescript
import { createActor, createMachine } from "xstate";

const machine = createMachine({
  initial: "idle",
  states: {
    idle: { on: { START: "running" } },
    running: {},
  },
});

const actor = createActor(machine).start();
actor.send({ type: "START" });
```

## Limitations and trade-offs
- Explicit machines make impossible states unrepresentable but require upfront modelling effort.
- Actor hierarchies scale to complex workflows at the cost of a steeper API learning curve.
- Modelling overhead pays off only when workflows genuinely have discrete states and transitions.
- Large actor systems need ownership conventions to remain readable across teams.

## Security and trust
- Machine inputs are events; validate payloads from user input before using them in guards or actions.
- Keep xstate patched; machines running in browsers inherit your app's normal dependency risk.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Latest stable patch was not pinned in this record; XState v5 is the current major documented at xstate.js.org.
- Exact latest-stable patch versions are not pinned in this record where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | MIT license in official repository | statelyai/xstate LICENSE | 2026-12-11 |
| `ev-002` | Official documentation and core API description | https://stately.ai/docs/xstate | 2026-12-11 |

**Unknowns:** Latest stable exact patch version was not pinned in this record: Exact latest stable patch version at review time.
