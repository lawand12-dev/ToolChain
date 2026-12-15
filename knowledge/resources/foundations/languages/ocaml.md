---
schema_version: "2.0.0"
id: "tech:ocaml"
record_revision: 2
kind: "language"
name: OCaml
aliases: []
summary: ML language with Hindley-Milner inference and a native compiler, used for parsers, compilers, finance, and theorem provers.
primary_category: "foundations"
subcategory: "languages"
tags: [open-source, typed, memory-safe, compiler, cross-platform]
maintainer: {name: OCaml Contributors, type: community, url: 'https://ocaml.org'}
external_ids: {github_repo: ocaml/ocaml}
links:
  official_site: https://ocaml.org
  documentation: https://ocaml.org/docs/
  repository: https://github.com/ocaml/ocaml
  changelog: https://github.com/ocaml/ocaml/releases
  pricing: null
  security_advisories: null
license: {spdx: LGPL-2.1-or-later, status: verified, evidence_ids: [ev-001]}
pricing: {model: open_source_free, summary: LGPL-2.1-or-later with a linking exception for generated code., status: verified, evidence_ids: [ev-001]}
platforms: [linux, macos, windows, cross-platform]
languages: [OCaml]
software_status:
  state: "active"
  replaced_by: null
  note: Native compiler plus bytecode interpreter; opam manages switches and packages.
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"5.5.2","lts":null,"tracked_majors":[{"major":"4","status":"current","released_at":"2018-06-12"},{"major":"5","status":"current","released_at":"2022-12-16"}]}
fit:
  use_when:
    - statement: You build parsers, compilers, static analysis, or type-heavy domain logic and want ML inference with native speed.
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: Your team has no ML-functional background and needs a mainstream hiring pool or mobile/web ecosystem.
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: Correct-by-type inference and fast native code versus a smaller ecosystem than mainstream languages.
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: 'tech:haskell', relation: alternative_to, source_version_range: null, target_version_range: null, conditions: Both are ML/Haskell-family functional languages with strong static inference; OCaml targets native code and OCaml-style effects., status: verified, evidence_ids: [ev-002]}
  - target_id: "tech:opam"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Install and manage OCaml compilers and packages with opam and its switches."
    status: "verified"
    evidence_ids: ["ev-006"]
  - target_id: "tech:fsharp"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are statically typed functional languages; OCaml targets native code with Hindley-Milner inference, F# targets .NET and JavaScript ecosystems."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-007"]
security: {execution_model: local_code, osv_ecosystem: null, openssf_scorecard: null, permissions_required: [filesystem_read_write], trust_notes: Compiled OCaml runs locally; audit opam packages and any C stubs before linking them.}
evidence:
  - {id: ev-001, claim: 'The ocaml/ocaml LICENSE states the OCaml compiler and standard library are distributed under the GNU LGPL 2.1 or later, with an exception for linking.', source_url: 'https://github.com/ocaml/ocaml/blob/trunk/LICENSE', source_tier: tier1_official_primary, version_scope: all, observed_at: '2026-12-11'}
  - {id: ev-002, claim: 'Official OCaml documentation describes OCaml as a functional language with type inference, objects, and a native-code compiler.', source_url: 'https://ocaml.org/docs/', source_tier: tier1_official_primary, version_scope: current, observed_at: '2026-12-11'}
  - {id: "ev-003", claim: "Official ocaml/ocaml release 5.5.2 confirms latest stable version 5.5.2.", source_url: "https://github.com/ocaml/ocaml/releases/tag/5.5.2", source_tier: "tier1_official_primary", version_scope: "5.5.2", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official ocaml/ocaml releases page publishes the versioned release history used for tracked majors."
    source_url: "https://github.com/ocaml/ocaml/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official ocaml/ocaml release 5.5.2 page publishes the 5.5.2 release."
    source_url: "https://github.com/ocaml/ocaml/releases/tag/5.5.2"
    source_tier: "tier1_official_primary"
    version_scope: "5.5.2"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official opam site describes opam as a source-based package manager for OCaml supporting multiple simultaneous compiler installations."
    source_url: "https://opam.ocaml.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official F# site describes F# as functional-first and immutable by default with strong typing for succinct, robust and performant code."
    source_url: "https://fsharp.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - The exact SPDX expression for OCaml's LGPL plus linking exception was not recorded; read the LICENSE exception text before redistribution.
  - The exact latest stable OCaml minor release was not recorded; check ocaml.org/releases before pinning.
spec:
  paradigms: [functional, imperative, object-oriented]
  typing_discipline: static, strong, inferred (Hindley-Milner)
  memory_model: Garbage collection (generational); no manual memory management
  execution_modes: [ahead_of_time_native, bytecode]
  standard_body: null
  package_ecosystems: [opam]
  interop_targets: [C FFI, JavaScript via Js_of_ocaml]
  edition_or_spec: OCaml language reference (current)
---

# OCaml

## Overview
OCaml is a statically typed ML language whose Hindley-Milner inference infers most types without annotations. Variants, pattern matching, and modules make it popular for parsers, compilers, and verified or finance-grade logic. It compiles to fast native code, runs as bytecode, and manages packages with opam.

## When to use
- You build parsers, compilers, static analysis, or type-heavy domain logic and want ML inference with native speed.
- Compilers and language tooling (OCaml itself), protocol parsers, static analysers, and quantitative/finance systems.

## When to avoid
- Your team has no ML-functional background and needs a mainstream hiring pool or mobile/web ecosystem.
- CRUD web backends and mobile apps where mainstream frameworks and hiring pools dominate.

## Installation and setup
Install opam (the OCaml package manager), then create a switch:
```bash
opam init -y
opam switch create default ocaml-base-compiler
eval $(opam env)
```

## Configuration and usage
A minimal OCaml program:
```ocaml
let squares = List.map (fun x -> x * x) [ 1; 2; 3; 4; 5 ]
let () = List.iter (Printf.printf "%d\n") squares
```

## Limitations and trade-offs
- Smaller ecosystem and documentation surface than mainstream languages; some libraries are thinly maintained.
- Effects/handlers and multicore are evolving, so concurrency choices need care on recent versions.
- Correct-by-type inference and fast native code versus a smaller ecosystem than mainstream languages.

## Security and trust
- Native OCaml binaries run locally; audit C stubs (`foreign stubs`) which cross into unsafe C code.
- Pin switch compiler and opam package versions in CI to keep builds reproducible.

## Version notes
- OCaml ships periodic minor releases with new language features; exact latest minor was not recorded.
- Pin the switch compiler (`opam switch`) rather than tracking latest blindly in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The ocaml/ocaml LICENSE states the OCaml compiler and standard library are distributed under the GNU LGPL 2.1 or later, with an exception for linking. | github.com/ocaml/ocaml/blob/trunk/LICENSE | 2026-12-11 |
| `ev-002` | Official OCaml documentation describes OCaml as a functional language with type inference, objects, and a native-code compiler. | ocaml.org/docs/ | 2026-12-11 |

**Unknowns:** The exact SPDX expression for OCaml's LGPL plus linking exception was not recorded; read the LICENSE exception text before redistribution. The exact latest stable OCaml minor release was not recorded; check ocaml.org/releases before pinning.
