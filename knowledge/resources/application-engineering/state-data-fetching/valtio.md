---
schema_version: "2.0.0"
id: "tech:valtio"
record_revision: 2
kind: "library"
name: "Valtio"
aliases: ["Valtio"]
summary: "Proxy-based state library for React that wraps mutable objects in proxies to provide simple, fine-grained reactive subscriptions without boilerplate."
primary_category: "application-engineering"
subcategory: "state-data-fetching"
tags: ["open-source", "typescript", "javascript", "react", "state-management", "frontend"]
maintainer: {name: "pmndrs", type: "community", url: "https://valtio.pmnd.rs"}
external_ids: {npm_package: "valtio", purl: "pkg:npm/valtio", github_repo: "pmndrs/valtio"}
links: {official_site: "https://valtio.pmnd.rs", documentation: "https://valtio.pmnd.rs/docs/getting-started/introduction", repository: "https://github.com/pmndrs/valtio", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["browser", "linux", "macos", "windows"]
languages: ["TypeScript", "JavaScript"]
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
  latest_stable: "2.3.2"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2020-11-16'
    - major: '1'
      status: unknown
      released_at: '2021-03-21'
    - major: '2'
      status: current
      released_at: '2024-08-29'
fit:
  use_when:
    - {statement: "You want mutable-style state in React with automatic fine-grained re-renders via proxy snapshots.", evidence_ids: ["ev-002"]}
    - {statement: "Your state is a nested object graph where writing reducers for every change is friction.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need strict immutable-update architecture or devtools-heavy action tracing for compliance.", evidence_ids: ["ev-002"]}
    - {statement: "Your state includes complex class instances or non-serializable structures proxies complicate.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Proxy mutation feels simple and fast, but hides reactivity mechanics that teams must understand when debugging.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:react", relation: "works_with", status: "verified", conditions: "Valtio integrates with React through useSnapshot.", evidence_ids: ["ev-002"]}
  - target_id: "tech:zustand"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both manage React state; Valtio tracks mutations on proxy state through useSnapshot, while Zustand provides a small hooks-first external store."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
  - target_id: "tech:jotai"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both manage React state; Valtio uses proxy objects, while Jotai builds global React state from atoms."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-007"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "State objects are plain local data; validate untrusted input before assigning it into proxied state."
evidence:
  - {id: "ev-001", claim: "Valtio is distributed under the MIT License in the pmndrs/valtio repository on GitHub.", source_url: "https://github.com/pmndrs/valtio/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Valtio documentation describes proxy state, useSnapshot, and vanilla usage.", source_url: "https://valtio.pmnd.rs/docs/getting-started/introduction", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official pmndrs/valtio release tag v2.3.2 confirms latest stable version 2.3.2.", source_url: "https://github.com/pmndrs/valtio/releases/tag/v2.3.2", source_tier: "tier1_official_primary", version_scope: "2.3.2", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official pmndrs/valtio releases page publishes the 2.x release history used for tracked majors."
    source_url: "https://github.com/pmndrs/valtio/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official pmndrs/valtio releases page lists versioned releases with their publication dates."
    source_url: "https://github.com/pmndrs/valtio/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Zustand documentation describes Zustand as bear necessities for React state, a tiny predictable store with hooks-first ergonomics."
    source_url: "https://zustand.docs.pmnd.rs/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Jotai site describes Jotai as primitive and flexible state management for React, taking an atomic approach to global React state."
    source_url: "https://jotai.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official Valtio releases."
spec:
  package_ecosystem: "npm"
  package_name: "valtio"
  install_command: "npm install valtio"
  module_formats: ["esm", "cjs"]
  typescript_types: "bundled"
---

# Valtio

## Overview
Valtio is a proxy-based state management library. You mutate a plain object wrapped in a proxy, and React components subscribe to immutable snapshots of exactly the properties they read, avoiding manual selectors and boilerplate.

## When to use
- React state that is naturally a mutable nested object.
- Fine-grained subscriptions without writing actions/reducers.

## When to avoid
- Codebases mandating immutable updates and action logs for every mutation.
- State graphs with class instances that proxies handle poorly.

## Installation and setup
```bash
npm install valtio
```

## Configuration and usage
Proxy state with a React snapshot hook:

```tsx
import { proxy, useSnapshot } from "valtio";

const state = proxy({ count: 0, text: "hello" });

function Counter() {
  const snap = useSnapshot(state);
  return <button onClick={() => state.count++}>{snap.count}</button>;
}
```

## Limitations and trade-offs
- Proxy mutation feels simple and fast, but hides reactivity mechanics that teams must understand when debugging.
- Mutation-based flow is less auditable than action-based stores.
- Non-serializable values in proxied state need care.

## Security and trust
- State objects are plain local data; validate untrusted input before assigning it into proxied state.
- Keep valtio patched via npm audit; risk is mainly your own exposed state shape.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Valtio versions semantically; check release notes on majors.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Valtio is distributed under the MIT License in the pmndrs/valtio repository on GitHub. | https://github.com/pmndrs/valtio/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Valtio documentation describes proxy state, useSnapshot, and vanilla usage. | https://valtio.pmnd.rs/docs/getting-started/introduction | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Valtio releases.
