---
schema_version: "2.0.0"
id: "tech:jotai"
record_revision: 2
kind: "library"
name: "Jotai"
aliases: ["jotai"]
summary: "Primitive and flexible atom-based state management for React, with atoms that compose into derived state without provider boilerplate."
primary_category: "application-engineering"
subcategory: "state-data-fetching"
tags: ["open-source", "react", "typescript", "javascript", "state-management"]
maintainer:
  name: "Poimandres (pmndrs)"
  type: "community"
  url: "https://jotai.org"
external_ids:
  context7_id: "/pmndrs/jotai"
  npm_package: "jotai"
  purl: "pkg:npm/jotai"
  github_repo: "pmndrs/jotai"
links:
  official_site: "https://jotai.org"
  documentation: "https://jotai.org/docs/introduction"
  repository: "https://github.com/pmndrs/jotai"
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
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.1.0"
  lts: null
  tracked_majors: [{"major": "3", "status": "current", "released_at": "2026-09-08"}]
fit:
  use_when:
    - {statement: "Your React app shares fine-grained state across distant components that composes well as derived atoms.", evidence_ids: ["ev-002"]}
    - {statement: "You want minimal boilerplate state without wrapping the tree in providers or normalizing a single store shape.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a centralized, time-travel-debuggable store discipline across a very large team.", evidence_ids: ["ev-002"]}
    - {statement: "Your state is server cache; TanStack Query or RTK Query handle fetching semantics better.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Atomic composition keeps state local and simple but offers less global architectural enforcement.", evidence_ids: ["ev-002"]}
    - {statement: "Derived atom graphs are powerful yet can become implicit if naming and ownership conventions are loose.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:react", relation: "requires", status: "verified", conditions: "Jotai's primary React binding reads atoms with hooks inside React components.", evidence_ids: ["ev-002"]}
  - target_id: "tech:zustand"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Jotai docs compare Jotai with Zustand (context-first vs module-first state); both manage React state with different store models."
    status: "verified"
    evidence_ids: ["ev-005"]
  - target_id: "tech:recoil"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Jotai docs include a section comparing Jotai with Recoil as alternative React state libraries."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Do not persist sensitive tokens into atoms backed by localStorage without encryption considerations."
evidence:
  - {id: "ev-001", claim: "Jotai is distributed under the MIT License in the pmndrs/jotai repository on GitHub.", source_url: "https://github.com/pmndrs/jotai/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official documentation for Jotai describes its purpose, installation, and core APIs at the official site.", source_url: "https://jotai.org/docs/introduction", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official pmndrs/jotai release v3.1.0 confirms latest stable version 3.1.0.", source_url: "https://github.com/pmndrs/jotai/releases/tag/v3.1.0", source_tier: "tier1_official_primary", version_scope: "3.1.0", observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official pmndrs/jotai releases page publishes the 3.x release history used for tracked majors.", source_url: "https://github.com/pmndrs/jotai/releases", source_tier: "tier1_official_primary", version_scope: "3.x", observed_at: "2026-12-15"}
  - {id: "ev-005", claim: "Official Jotai comparison documentation asks how Jotai is different from Zustand and compares their state stores.", source_url: "https://jotai.org/docs/basics/comparison", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-006", claim: "Official Jotai comparison documentation includes a section comparing Jotai with Recoil for React state management.", source_url: "https://jotai.org/docs/basics/comparison", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
unknowns:
  - "Latest stable exact patch version was not pinned in this record: Exact latest stable patch version at review time."
spec:
  package_ecosystem: "npm"
  package_name: "jotai"
  install_command: "npm install jotai"
  module_formats: ["esm", "cjs"]
  typescript_types: "bundled"
---

# Jotai

## Overview
Jotai models React state as atoms: small, independent pieces of state that components read with useAtom. Atoms can depend on other atoms to create derived state, and the library also works outside React via its vanilla store.

## When to use
- Your React app shares fine-grained state across distant components that composes well as derived atoms.
- You want minimal boilerplate state without wrapping the tree in providers or normalizing a single store shape.
- See the fit evidence IDs in the frontmatter for the documented basis of these conditions.

## When to avoid
- You need a centralized, time-travel-debuggable store discipline across a very large team.
- Your state is server cache; TanStack Query or RTK Query handle fetching semantics better.

## Installation and setup
```bash
npm install jotai
```

## Configuration and usage
```tsx
import { atom, useAtom } from "jotai";

const countAtom = atom(0);

export function Counter() {
  const [count, setCount] = useAtom(countAtom);
  return (
    <button onClick={() => setCount((c) => c + 1)}>
      Count: {count}
    </button>
  );
}
```

## Limitations and trade-offs
- Atomic composition keeps state local and simple but offers less global architectural enforcement.
- Derived atom graphs are powerful yet can become implicit if naming and ownership conventions are loose.
- Team conventions matter: without naming discipline, atom graphs can become hard to trace.
- Server-side rendering requires care to avoid sharing atom state across requests.

## Security and trust
- Do not persist sensitive tokens into atoms backed by localStorage without encryption considerations.
- Keep jotai patched with your React dependency updates and audit middleware packages you add.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Latest stable patch was not pinned in this record; Jotai follows semantic versioning for the jotai package.
- Exact latest-stable patch versions are not pinned in this record where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | MIT license in official repository | pmndrs/jotai LICENSE | 2026-12-11 |
| `ev-002` | Official documentation and core API description | https://jotai.org/docs/introduction | 2026-12-11 |

**Unknowns:** Latest stable exact patch version was not pinned in this record: Exact latest stable patch version at review time.
