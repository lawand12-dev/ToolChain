---
schema_version: "2.0.0"
id: "tech:elm"
record_revision: 1
kind: "language"
name: "Elm"
aliases: []
summary: "Functional language compiling to JavaScript for guaranteed-runtime-error-free browser frontends with a famously helpful compiler and package manager."
primary_category: "foundations"
subcategory: "languages"
tags: ["open-source", "typed", "frontend", "compiler", "memory-safe"]
maintainer: {"name": "Elm Community", "type": "community", "url": "https://elm-lang.org"}
external_ids: {"github_repo": "elm/compiler"}
links:
  official_site: "https://elm-lang.org"
  documentation: "https://elm-lang.org/documentation"
  repository: "https://github.com/elm/compiler"
  changelog: "https://github.com/elm/compiler/releases"
  pricing: null
  security_advisories: null
license: {"spdx": "BSD-3-Clause", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "BSD-3-Clause licensed open-source software (Elm).", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "browser", "cross-platform"]
languages: ["Elm", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Elm package manager resolves and compiles packages; output is plain JavaScript."
verification: {"status": "partially_verified", "last_verified_at": "2026-12-11", "review_interval_days": 180}
versions: {"scheme": "semver", "latest_stable": "0.19.3", "lts": null, "tracked_majors": [{major: "0", status: "current", released_at: "2018-08-21"}]}
fit:
  use_when:
    - statement: "You build browser frontends where eliminating runtime exceptions and keeping UI state models explicit matters most."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need full-stack framework integration, huge npm ecosystem leverage, or server-side rendering out of the box."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Compile-time guarantees and tiny runtime versus a small ecosystem and no direct npm interop."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:typescript", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "TypeScript compiles to JavaScript with the full npm ecosystem; Elm compiles to guarantee absence of runtime errors instead.", "status": "verified", "evidence_ids": ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write", "network_outbound"], "trust_notes": "Elm wraps JavaScript ports/flags at boundaries; audit port code and published packages as you would npm code."}
evidence:
  - {"id": "ev-001", "claim": "The elm/compiler repository LICENSE states Elm is distributed under the BSD 3-clause license.", "source_url": "https://github.com/elm/compiler/blob/master/LICENSE", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official Elm documentation describes Elm as a functional language compiling to JavaScript with no runtime errors and automated refactoring tools.", "source_url": "https://elm-lang.org/documentation", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:elm: versions.latest_stable (source: https://github.com/elm/compiler/releases/tag/0.19.3).'
    source_url: https://github.com/elm/compiler/releases/tag/0.19.3
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:elm: versions.tracked_majors (source: https://github.com/elm/compiler/releases).'
    source_url: https://github.com/elm/compiler/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "The exact latest stable Elm compiler minor was not recorded; check elm-lang.org/get-started before pinning in CI."
spec:
  paradigms: ["functional"]
  typing_discipline: "static, strong, inferred (Hindley-Milner) with custom types"
  memory_model: "immutable values with garbage collection in the generated JavaScript"
  execution_modes: ["compiled_to_javascript"]
  standard_body: "Elm Community"
  package_ecosystems: ["Elm packages (package.elm-lang.org)"]
  interop_targets: ["JavaScript via ports/flags", "HTML/CSS"]
  edition_or_spec: "Elm 0.19.x (current)"
---

# Elm

## Overview
Elm is a functional language that compiles to JavaScript, designed to make runtime errors impossible in frontend code: strong inferred types, immutability, exhaustive pattern matching, and an Elm Architecture (model-update-subscriptions) for predictable UI state. Its compiler gives famously guided error messages, and the package manager publishes versioned, API-checked libraries. Elm runs in the browser; host integration happens through ports and flags.

## When to use
- You build browser frontends where eliminating runtime exceptions and keeping UI state models explicit matters most.
- Complex single-page frontends, dashboards, and tools where refactoring safety and no-runtime-error guarantees justify a JS-only target.

## When to avoid
- You need full-stack framework integration, huge npm ecosystem leverage, or server-side rendering out of the box.
- Full-stack apps needing SSR frameworks, native mobile, or deep npm integration without port shims.

## Installation and setup
Install Elm with npm or the official installer, then verify:
```bash
npm install -g elm
elm --version
```

## Configuration and usage
A minimal Elm app (`src/Main.elm`), run with `elm reactor`:
```elm
module Main exposing (main)

import Html exposing (Html, text)

main : Html msg
main = text "Hello from Elm"
```

## Limitations and trade-offs
- There is no direct npm interop; JavaScript integration goes through ports, which need hand-written glue.
- The ecosystem and hiring pool are niche compared with React/TypeScript, and SSR/full-stack tooling is limited.
- Compile-time guarantees and tiny runtime versus a small ecosystem and no direct npm interop.

## Security and trust
- Audit Elm packages and any JavaScript port code; generated JS runs in the page, so review boundaries like npm code.
- Pin elm.json dependencies exactly; the package manager's API-diff checks are part of the safety story.

## Version notes
- Elm releases are gradual (0.19.x line); exact latest compiler minor was not recorded (see unknowns).
- Elm major bumps enforce API-diff checks; plan ports/flags changes when moving between compiler majors.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The elm/compiler repository LICENSE states Elm is distributed under the BSD 3-clause license. | Elm distributed under BSD-3-Clause License | 2026-12-11 |
| `ev-002` | Official Elm documentation describes Elm as a functional language compiling to JavaScript with no runtime errors and automated refactoring tools. | elm-lang.org informs language guarantees | 2026-12-11 |

**Unknowns:** The exact latest stable Elm compiler minor was not recorded; check elm-lang.org/get-started before pinning in CI.
