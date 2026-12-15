---
schema_version: "2.0.0"
id: "tech:nanostores"
record_revision: 3
kind: "library"
name: "Nanostores"
aliases: []
summary: "Tiny framework-agnostic state manager built around atoms and computed stores, with adapters for React, Vue, Svelte, Angular, and other frameworks."
primary_category: "application-engineering"
subcategory: "state-data-fetching"
tags: ["open-source", "typescript", "javascript", "state-management", "frontend"]
maintainer: {name: "Nanostores contributors", type: "community", url: "https://nanostores.github.io/"}
external_ids: {npm_package: "nanostores", purl: "pkg:npm/nanostores", github_repo: "nanostores/nanostores"}
links: {official_site: "https://nanostores.github.io/", documentation: "https://github.com/nanostores/nanostores/blob/HEAD/README.md", repository: "https://github.com/nanostores/nanostores", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source state library."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["browser"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Framework adapters such as @nanostores/react are separate packages; pin core and adapter versions together."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.5.5"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2021-06-02"
    - major: '1'
      status: current
      released_at: "2025-04-10"
fit:
  use_when:
    - {statement: "You need tiny shared client state across frameworks or vanilla TypeScript without a heavyweight store framework.", evidence_ids: ["ev-002"]}
    - {statement: "Your app benefits from atom-based stores, computed values, and fine-grained subscriptions instead of one central reducer tree.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You want a full Redux-style devtools, middleware, and time-travel ecosystem standardized across many teams.", evidence_ids: ["ev-002"]}
    - {statement: "Your state is mostly server-state fetching and caching, which a data-fetching library handles directly.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Nanostores is tiny and framework-agnostic, traded against a smaller ecosystem and adapter packages to pin separately.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:zustand", relation: "alternative_to", status: "conditional", conditions: "Zustand is a React-first hook store; Nanostores core is framework-agnostic atoms with separate framework adapters.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:jotai", relation: "alternative_to", status: "conditional", conditions: "Jotai provides React atom state with its own primitives; Nanostores targets cross-framework atoms and stores.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:react", relation: "works_with", status: "conditional", conditions: "React apps consume Nanostores through the separate @nanostores/react adapter package.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Nanostores run in-process with no network I/O: keep secrets out of stores persisted to localStorage, pin core and adapter versions, and patch via npm audit."
evidence:
  - {id: "ev-001", claim: "The nanostores/nanostores repository distributes Nanostores under the MIT License.", source_url: "https://github.com/nanostores/nanostores", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official Nanostores site describes tiny atoms and stores for framework-agnostic client state management.", source_url: "https://nanostores.github.io/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official nanostores/nanostores release 1.5.5 publishes Nanostores version 1.5.5.", source_url: "https://github.com/nanostores/nanostores/releases/tag/1.5.5", source_tier: "tier1_official_primary", version_scope: "1.5.5", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official nanostores/nanostores releases page publishes the Nanostores release history used for tracked majors."
    source_url: "https://github.com/nanostores/nanostores/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable nanostores version was not verified in this revision; check official Nanostores releases."
  - "Exact adapter versions for each framework integration were not pinned in this revision; check the adapter package you install."
spec:
  package_ecosystem: "npm"
  package_name: "nanostores"
  install_command: "npm install nanostores"
  module_formats: ["esm"]
  runtime_requirements: "Browser or JS runtime; install a framework adapter such as @nanostores/react for framework bindings"
  typescript_types: "bundled"
  zero_dependencies: true
---

# Nanostores

## Overview
Nanostores is a tiny state manager built from atoms and computed stores.
Core stores work outside any framework and notify subscribers on change.
Framework adapters such as `@nanostores/react` bind stores to components.
Computed stores derive values from other stores without boilerplate.
Persistence helpers can sync selected stores to browser storage.
It aims for a minimal API surface with a very small footprint.

## When to use
- Shared client state in vanilla TypeScript or mixed-framework apps.
- Fine-grained atoms where only subscribed components should re-render.
- Small apps that want stores without Redux or React-only hooks.
- Cross-framework widgets embedded in host applications.
- See the fit evidence IDs in the frontmatter for the documented basis.

## When to avoid
- Server-state fetching and caching as the primary problem.
- Teams standardizing on Redux Toolkit devtools and middleware.
- React-only apps where Zustand or Jotai conventions already fit.
- State that persists secrets; browser stores are not a secret vault.

## Installation and setup
Install the core package, plus an adapter for your framework:

```bash
npm install nanostores
npm install @nanostores/react
```

## Configuration and usage
Create an atom and subscribe from plain TypeScript:

```typescript
import { atom, computed } from "nanostores";

export const $count = atom(0);
export const $doubled = computed($count, (count) => count * 2);

$count.subscribe((value) => console.log("count", value));
$doubled.subscribe((value) => console.log("doubled", value));

$count.set($count.get() + 1);
```

In React, read the same store through the adapter hook:

```tsx
import { useStore } from "@nanostores/react";
import { $count } from "./stores";

export function Counter() {
  const count = useStore($count);
  return <button onClick={() => $count.set(count + 1)}>{count}</button>;
}
```

## Limitations and trade-offs
- Core is tiny, but each framework adapter is a separate package to pin.
- Ecosystem and middleware are smaller than Redux or Zustand ecosystems.
- Atom sprawl needs team conventions for naming and ownership.
- Persisted stores must exclude secrets and stale schema versions.

## Security and trust
- Nanostores run in-process with no network I/O by themselves.
- Never persist tokens or secrets into browser-synced stores.
- Validate external data before writing it into shared stores.
- License and pricing claims are evidenced by ev-001; product claims by ev-002.

## Version notes
- Core and framework adapters publish on separate version trains.
- Pin `nanostores` together with the adapter package you install.
- Exact latest-stable versions are not pinned where unverified; see Unknowns.
- Check changelogs for listen, computed, and persistence API changes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Nanostores is MIT-licensed in nanostores/nanostores. | https://github.com/nanostores/nanostores | 2026-12-11 |
| `ev-002` | Nanostores provides tiny framework-agnostic atoms and stores. | https://nanostores.github.io/ | 2026-12-11 |

**Unknowns:** Exact latest stable nanostores version was not verified in this revision; check official Nanostores releases. Exact adapter versions for each framework integration were not pinned in this revision; check the adapter package you install.
