---
schema_version: "2.0.0"
id: "tech:purescript"
record_revision: 2
kind: "language"
name: "PureScript"
aliases: []
summary: "Strongly typed functional language compiling to JavaScript with row-polymorphic records and a Haskell-inspired type system for web applications."
primary_category: "foundations"
subcategory: "languages"
tags: ["typed", "javascript", "cross-platform", "open-source"]
maintainer: {name: "PureScript contributors", type: "community", url: "https://www.purescript.org/"}
external_ids: {github_repo: "purescript/purescript"}
links:
  official_site: "https://www.purescript.org/"
  documentation: "https://www.purescript.org/docs"
  repository: "https://github.com/purescript/purescript"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD-3-Clause", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD-3-Clause licensed open-source compiler and libraries.", status: "verified", evidence_ids: ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["PureScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "PureScript compiles to readable JavaScript and interoperates with TypeScript/JavaScript libraries through FFI modules."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.15.17", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2014-04-27"}]}
fit:
  use_when:
    - statement: "You build browser or Node applications where a strongly typed functional language compiling to JavaScript improves correctness."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need direct TypeScript tooling, React Server Components, or the largest hiring pool; TypeScript fits better there."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Strong static typing and safer refactors versus a smaller ecosystem and an extra compile-to-JS step."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:typescript", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "TypeScript is the mainstream statically typed alternative that compiles to JavaScript without a Haskell-style type system.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:elm", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Elm is a simpler strongly typed functional language compiling to JS, focused on single-page applications.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:haskell"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "PureScript and Haskell are both strongly typed functional languages; PureScript compiles to JavaScript and was inspired by Haskell."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-005"]
security: {execution_model: "local_code", osv_ecosystem: null, openssf_scorecard: null, permissions_required: ["filesystem_read_write"], trust_notes: "PureScript compiles to JavaScript that runs with page/Node privileges; audit FFI modules and npm dependencies as normal JS code."}
evidence:
  - {id: "ev-001", claim: "The purescript/purescript repository LICENSE states PureScript is distributed under the BSD 3-Clause license.", source_url: "https://github.com/purescript/purescript/blob/master/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The PureScript website describes PureScript as a strongly typed functional language compiling to JavaScript, inspired by Haskell.", source_url: "https://www.purescript.org/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official purescript/purescript release v0.15.17 confirms latest stable version 0.15.17.", source_url: "https://github.com/purescript/purescript/releases/tag/v0.15.17", source_tier: "tier1_official_primary", version_scope: "0.15.17", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official purescript/purescript releases page publishes the PureScript release history used for tracked majors."
    source_url: "https://github.com/purescript/purescript/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Haskell site describes Haskell as a purely functional programming language."
    source_url: "https://www.haskell.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "The exact latest stable PureScript minor was not recorded; check purescript.org/npm before pinning."
spec:
  paradigms: ["functional"]
  typing_discipline: "static, strong, inferred (Hindley-Milner with row types)"
  memory_model: "Immutable values compiled to JavaScript objects"
  execution_modes: ["compiled"]
  standard_body: null
  package_ecosystems: ["Pursuit package registry"]
  interop_targets: ["JavaScript via FFI modules"]
  edition_or_spec: null
---

# PureScript

## Overview
Strongly typed functional language compiling to JavaScript with row-polymorphic records and a Haskell-inspired type system for web applications. PureScript compiles to readable JavaScript and interoperates with TypeScript/JavaScript libraries through FFI modules.

## When to use
- You build browser or Node applications where a strongly typed functional language compiling to JavaScript improves correctness.

## When to avoid
- You need direct TypeScript tooling, React Server Components, or the largest hiring pool; TypeScript fits better there.

## Installation and setup
Install the PureScript compiler via npm, then verify purs:
```bash
npm install -g purescript
purs --version
```

## Configuration and usage
A minimal PureScript module with an effectful greeting:
```purescript
module Main where

import Effect (Effect)
import Effect.Console (log)

double :: Int -> Int
double n = n * 2

main :: Effect Unit
main = log ("Hello from PureScript: " <> show (double 21))
```

## Limitations and trade-offs
- Row polymorphism and pure functional style have a learning curve for teams coming from TypeScript classes/mutation.
- Ecosystem packages are fewer than TypeScript's; many libraries need hand-written FFI.
- Strong static typing and safer refactors versus a smaller ecosystem and an extra compile-to-JS step.

## Security and trust
- PureScript compiles to JavaScript that runs with page/Node privileges; audit FFI modules and npm dependencies as normal JS code.
- Pin the exact version you deploy and track upstream security advisories for your release line.

## Version notes
- PureScript follows semver with occasional breaking compiler changes; pin purs and library versions together.
- Exact latest stable release was not recorded in this record (see unknowns); verify before pinning in production.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The purescript/purescript repository LICENSE states PureScript is distributed under the BSD 3-Clause license. | github.com/purescript/purescript/blob/master/LICENSE | 2026-12-11 |
| `ev-002` | The PureScript website describes PureScript as a strongly typed functional language compiling to JavaScript, inspired by Haskell. | www.purescript.org | 2026-12-11 |

**Unknowns:** The exact latest stable PureScript minor was not recorded; check purescript.org/npm before pinning.
