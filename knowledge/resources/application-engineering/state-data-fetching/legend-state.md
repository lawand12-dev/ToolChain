---
schema_version: "2.0.0"
id: "tech:legend-state"
record_revision: 1
kind: "library"
name: "Legend-State"
aliases: ["Legend State"]
summary: "Fast observable state library for JavaScript and TypeScript with fine-grained reactivity, batching, and framework integrations including React."
primary_category: "application-engineering"
subcategory: "state-data-fetching"
tags: ["open-source", "typescript", "javascript", "state-management", "frontend", "react"]
maintainer: {name: "LegendApp", type: "company", url: "https://legendapp.com"}
external_ids: {npm_package: "@legendapp/state", purl: "pkg:npm/%40legendapp/state", github_repo: "LegendApp/legend-state"}
links: {official_site: "https://legendapp.com", documentation: "https://legendapp.com/open-source/state/", repository: "https://github.com/LegendApp/legend-state", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source state library from LegendApp."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["browser"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Legend-State ships as @legendapp/state with separate framework integrations; pin the core package version you install."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.1.15"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2022-07-21'
    - major: '1'
      status: unknown
      released_at: '2023-05-15'
    - major: '2'
      status: current
      released_at: '2023-10-02'
    - major: '3'
      status: unknown
      released_at: '2024-05-21'
fit:
  use_when:
    - {statement: "You need fast, fine-grained observable client state in TypeScript or React without re-rendering whole component trees.", evidence_ids: ["ev-002"]}
    - {statement: "Your app holds large nested client state and wants direct mutation-style updates tracked by observables.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your team standardises on Redux Toolkit, MobX, or Zustand conventions and tooling across many applications.", evidence_ids: ["ev-002"]}
    - {statement: "Your primary problem is server-state fetching and caching, which a data-fetching library handles directly.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Legend-State optimises fine-grained observable updates, traded against a smaller ecosystem and observable-specific mental models.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:zustand", relation: "alternative_to", status: "conditional", conditions: "Zustand is a React hook store; Legend-State provides observable state usable outside React with fine-grained tracking.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:redux", relation: "alternative_to", status: "conditional", conditions: "Redux uses dispatched actions and a single store; Legend-State uses mutable observables with automatic dependency tracking.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:react", relation: "works_with", status: "conditional", conditions: "React components consume Legend-State observables through its React integration and hooks.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Legend-State runs in-process with no network I/O by itself: keep secrets out of persisted observables, validate external data, and pin @legendapp/state via npm audit."
evidence:
  - {id: "ev-001", claim: "Legend-State is distributed under the MIT License in the LegendApp/legend-state repository on GitHub.", source_url: "https://github.com/LegendApp/legend-state", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official LegendApp state documentation describes Legend-State as a fast observable state library for JavaScript and TypeScript with React and other integrations.", source_url: "https://legendapp.com/open-source/state/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"npm registry confirms @legendapp/state latest stable version 2.1.15 (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/@legendapp%2fstate","source_tier":"tier2_registry_advisory","version_scope":"2.1.15","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:legend-state: versions.tracked_majors (source: https://registry.npmjs.org/%40legendapp%2Fstate).'
    source_url: https://registry.npmjs.org/%40legendapp%2Fstate
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/%40legendapp%2Fstate). npm time: major 0 last published 2023-02-09; major 3 first published 2024-05-21; zero publishes since'
    source_url: https://registry.npmjs.org/%40legendapp%2Fstate
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable @legendapp/state patch version was not verified in this revision; check official Legend-State releases."
  - "Exact v3 migration specifics and per-framework integration versions were not pinned in this revision."
spec:
  package_ecosystem: "npm"
  package_name: "@legendapp/state"
  install_command: "npm install @legendapp/state"
  module_formats: ["esm", "cjs"]
  typescript_types: "bundled"
---

# Legend-State

## Overview
Legend-State is an observable state library for JavaScript and TypeScript.
State is held in observables that track reads automatically.
Components re-render only when the values they read actually change.
Updates use direct, mutation-style writes onto observable objects.
Batching and persistence helpers cover common client-state patterns.
React integration binds observables to components with hooks.

## When to use
- Large nested client state needing fine-grained, fast updates.
- TypeScript apps wanting observable state outside a single framework.
- React screens where whole-tree re-renders became a bottleneck.
- See the fit evidence IDs in the frontmatter for the documented basis.

## When to avoid
- Redux Toolkit standardisation with devtools and middleware ecosystems.
- Server-state fetching and caching as the primary state problem.
- Teams wanting immutable action-based state updates only.
- Persisting secrets inside browser-observable state.

## Installation and setup
Install the core package from npm:

```bash
npm install @legendapp/state
```

## Configuration and usage
Create an observable and read it from React:

```tsx
import { observable } from "@legendapp/state";
import { useSelector } from "@legendapp/state/react";

const state$ = observable({ count: 0, user: { name: "Ada" } });

export function Counter() {
  const count = useSelector(state$.count);
  return <button onClick={() => state$.count.set(count + 1)}>{count}</button>;
}
```

Direct writes such as `state$.user.name.set("Grace")` update only subscribers.

## Limitations and trade-offs
- Observable mutation style differs from Redux and Zustand conventions.
- Ecosystem, middleware, and hiring familiarity are smaller than Redux.
- Fine-grained tracking needs discipline about where state lives.
- Persisted observables must exclude secrets and stale data shapes.

## Security and trust
- Legend-State runs in-process; it makes no network calls by itself.
- Never persist tokens or secrets into synced browser observables.
- Validate untrusted data before writing it into shared state.
- License claims are evidenced by ev-001; product claims by ev-002.

## Version notes
- Legend-State versions semantically; framework integrations track core.
- Pin `@legendapp/state` together with any integration packages.
- Exact latest-stable versions are not pinned where unverified; see Unknowns.
- Check migration notes before moving across major versions.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Legend-State is MIT-licensed in LegendApp/legend-state. | https://github.com/LegendApp/legend-state | 2026-12-11 |
| `ev-002` | Legend-State is a fast observable state library for JS/TS. | https://legendapp.com/open-source/state/ | 2026-12-11 |

**Unknowns:** Exact latest stable @legendapp/state patch version was not verified in this revision; check official Legend-State releases. Exact v3 migration specifics and per-framework integration versions were not pinned in this revision.
