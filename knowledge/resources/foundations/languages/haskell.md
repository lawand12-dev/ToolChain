---
schema_version: "2.0.0"
id: "tech:haskell"
record_revision: 2
kind: "language"
name: "Haskell"
aliases: []
summary: "Pure functional language with lazy evaluation, strong static typing, and typeclasses, compiled by GHC for expressive domain modelling and correct concurrent programs."
primary_category: "foundations"
subcategory: "languages"
tags: ["open-source", "typed", "memory-safe", "cross-platform", "compiler"]
maintainer: {"name": "GHC Team", "type": "community", "url": "https://www.haskell.org"}
external_ids: {"github_repo": "haskell/ghc"}
links:
  official_site: "https://www.haskell.org"
  documentation: "https://www.haskell.org/documentation/"
  repository: "https://github.com/haskell/ghc"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "BSD-3-Clause", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "BSD-3-Clause licensed open-source compiler and language.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Haskell"]
software_status:
  state: "active"
  replaced_by: null
  note: "GHC is the reference compiler; GHCi provides an interactive interpreter."
verification: {"status": "partially_verified", "last_verified_at": "2026-12-15", "review_interval_days": 180}
versions: {"scheme": "major_minor", "latest_stable": "9.14.2", "lts": null, "tracked_majors": [{"major": "9", "status": "current", "released_at": null}]}
fit:
  use_when:
    - statement: "You model domain logic, parsers, compilers, or concurrent systems where purity, typeclasses, and compile-time correctness reduce whole classes of bugs."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need to staff a large product quickly from the mainstream hiring pool or depend on rapidly hiring JS/Python ecosystem tooling and frameworks."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Expressiveness and correctness versus a smaller hiring pool, steep type-class and monad learning curve, and lazy-evaluation space behaviour to manage."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:elixir", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Elixir is also a functional language, but runs on the BEAM VM with eager per-process execution rather than GHC lazy evaluation.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:scala", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Scala combines functional and object-oriented programming on the JVM as a more mainstream alternative to pure Haskell.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {target_id: "tech:ocaml", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "Both are strongly typed functional languages, with Haskell using lazy pure evaluation and OCaml using eager evaluation with effects.", status: "conditional", evidence_ids: ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": "Hackage", "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "GHC compiles and runs build-time code from Hackage packages; audit dependencies and pin versions in cabal.project/stack.yaml lockfiles."}
evidence:
  - {"id": "ev-001", "claim": "The GHC repository LICENSE states GHC is distributed under the BSD 3-clause license.", "source_url": "https://github.com/haskell/ghc/blob/master/LICENSE", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official Haskell documentation describes Haskell as a purely functional language with lazy evaluation and the GHC compiler/GHCi interpreter.", "source_url": "https://www.haskell.org/documentation/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 9.14.2 confirmed via Official GHC page (haskell.org/ghc) Latest News: 'GHC 9.14.2 Released!'. Version is the GHC compiler release. (accessed 2026-12-12).", "source_url": "https://www.haskell.org/ghc/", "source_tier": "tier1_official_primary", "version_scope": "9.14.2", "observed_at": "2026-12-12"}
unknowns:
  - "The exact latest stable GHC minor release was not recorded; check haskell.org/downloads before pinning a compiler version."
spec:
  paradigms: ["functional", "pure", "lazy"]
  typing_discipline: "static, strong, inferred, Hindley-Milner with typeclasses"
  memory_model: "immutable values with garbage collection and lazy evaluation"
  execution_modes: ["ahead_of_time_native", "interpreted"]
  standard_body: "Haskell Community"
  package_ecosystems: ["Hackage"]
  interop_targets: ["C FFI", "JavaScript via GHCJS"]
  edition_or_spec: "Haskell 2010"
---

# Haskell

## Overview
Haskell is a purely functional language evaluated lazily by default, so expressions are computed only when needed and programs are composed from pure functions with effects isolated in `IO`. Types are inferred statically, and typeclasses provide principled ad-hoc polymorphism. GHC, its reference compiler, compiles to native code and ships the GHCi interpreter, Cabal, and a large Hackage library ecosystem.

## When to use
- You model domain logic, parsers, compilers, or concurrent systems where purity, typeclasses, and compile-time correctness reduce whole classes of bugs.
- Compilers, DSLs, financial/rule engines, and concurrency-heavy services where referential transparency pays off.

## When to avoid
- You need to staff a large product quickly from the mainstream hiring pool or depend on rapidly hiring JS/Python ecosystem tooling and frameworks.
- Mainstream CRUD web products where team hiring and framework ecosystems in TypeScript/Python dominate.

## Installation and setup
Install GHC and Cabal with the official GHCup installer:
```bash
curl --proto '=https' --tlsv1.2 -sSf https://get-ghcup.haskell.org | sh
ghcup --version
```

## Configuration and usage
A minimal program (`Main.hs`), run with `runghc Main.hs`:
```haskell
main :: IO ()
main = putStrLn "Hello from Haskell"
```

## Limitations and trade-offs
- Lazy evaluation can retain thunks and use more memory than expected until strictness (`seq`, bang patterns, strict fields) is added.
- Library and hiring ecosystems are smaller than mainstream languages, and advanced type-level code can be hard to debug.
- Expressiveness and correctness versus a smaller hiring pool, steep type-class and monad learning curve, and lazy-evaluation space behaviour to manage.

## Security and trust
- Treat Hackage dependencies and Cabal `setup` scripts as build-time code execution; review new packages before building.
- Pin the GHC version (e.g. in `cabal.project`) so CI and developers compile with the same compiler.

## Version notes
- GHC releases follow a major.minor cadence; the exact latest stable minor was not recorded (see unknowns).
- Set the project GHC version deliberately: language extensions and base library APIs differ between GHC majors.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The GHC repository LICENSE states GHC is distributed under the BSD 3-clause license. | github.com/haskell/ghc/blob/master/LICENSE | 2026-12-11 |
| `ev-002` | Official Haskell documentation describes Haskell as a purely functional language with lazy evaluation and the GHC compiler/GHCi interpreter. | www.haskell.org/documentation/ | 2026-12-11 |

**Unknowns:** The exact latest stable GHC minor release was not recorded; check haskell.org/downloads before pinning a compiler version.
