---
schema_version: "2.0.0"
id: "tech:agda"
record_revision: 2
kind: "language"
name: "Agda"
aliases: []
summary: "Dependently typed proof assistant and programming language for specifying and proving programs and mathematical constructions in dependent type theory."
primary_category: "foundations"
subcategory: "languages"
tags: ["typed", "open-source", "cross-platform"]
maintainer: {name: "Agda team (Chalmers)", type: "community", url: "https://wiki.portal.chalmers.se/agda/"}
external_ids: {github_repo: "agda/agda"}
links:
  official_site: "https://wiki.portal.chalmers.se/agda/"
  documentation: "https://agda.readthedocs.io/"
  repository: "https://github.com/agda/agda"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD-3-Clause", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD-3-Clause licensed open-source Agda system.", status: "verified", evidence_ids: ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Agda"]
software_status:
  state: "active"
  replaced_by: null
  note: "Agda programs are constructive proofs: the type checker verifies both programs and their stated properties before execution."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "2.9.0", lts: null, tracked_majors: [{major: "2", status: "current", released_at: "2023-10-06"}]}
fit:
  use_when:
    - statement: "You specify and prove programs mathematically, prototype dependent-type constructions, or teach type theory with a checked proof language."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need production application ecosystems and libraries rather than verified cores; Haskell or OCaml fit better there."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Machine-checked dependent specifications versus research-oriented tooling and proof-heavy development."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:haskell", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Agda can compile checked programs to Haskell with --compile, so Haskell is the usual execution backend.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:ocaml", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "OCaml is the pragmatic strongly typed functional alternative when full dependent proofs are not required.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:ghc"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Building Agda uses the GHC compiler via cabal or stack per the official HACKING guide."
    status: "verified"
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: null, openssf_scorecard: null, permissions_required: ["filesystem_read_write"], trust_notes: "Agda checks proofs before any compiled output runs; treat generated Haskell and foreign imports as normal untrusted code review targets."}
evidence:
  - {id: "ev-001", claim: "The agda/agda repository LICENSE states Agda is distributed under the BSD 3-Clause license.", source_url: "https://github.com/agda/agda/blob/master/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Agda documentation describes Agda as an interactive proof assistant and dependently typed programming language based on Martin-Löf type theory.", source_url: "https://agda.readthedocs.io/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official agda/agda release v2.9.0 confirms latest stable version 2.9.0.", source_url: "https://github.com/agda/agda/releases/tag/v2.9.0", source_tier: "tier1_official_primary", version_scope: "2.9.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official agda/agda releases page publishes the 2.x release history used for tracked majors."
    source_url: "https://github.com/agda/agda/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Agda HACKING guide builds Agda with cabal or stack using GHC options (--ghc-options) and a dedicated GHC environment."
    source_url: "https://raw.githubusercontent.com/agda/agda/master/HACKING.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "The exact latest stable Agda minor was not recorded; check the Agda wiki before pinning a release."
spec:
  paradigms: ["functional", "dependently-typed", "proof-assistant"]
  typing_discipline: "static, dependent (constructive type theory)"
  memory_model: "Immutable values; proof terms checked by the Agda kernel"
  execution_modes: ["interpreted", "compiled"]
  standard_body: null
  package_ecosystems: []
  interop_targets: ["Haskell via --compile backend"]
  edition_or_spec: null
---

# Agda

## Overview
Dependently typed proof assistant and programming language for specifying and proving programs and mathematical constructions in dependent type theory. Agda programs are constructive proofs: the type checker verifies both programs and their stated properties before execution.

## When to use
- You specify and prove programs mathematically, prototype dependent-type constructions, or teach type theory with a checked proof language.

## When to avoid
- You need production application ecosystems and libraries rather than verified cores; Haskell or OCaml fit better there.

## Installation and setup
Install Agda from your distribution or Cabal and verify agda:
```bash
cabal install Agda
agda --version
```

## Configuration and usage
A dependent identity function in Agda syntax:
```agda
module Hello where

open import Agda.Builtin.IO
open import Agda.Builtin.Unit
open import Agda.Builtin.String

id : (A : Set) → A → A
id A x = x

main : IO Unit
main = putStrLn "Hello from Agda"
```

## Limitations and trade-offs
- Proof development is slow and library coverage is research-grade; large standard libraries are limited.
- Unicode-heavy, edit-by-hole workflows need editor support (Emacs mode) to be productive.
- Machine-checked dependent specifications versus research-oriented tooling and proof-heavy development.

## Security and trust
- Agda checks proofs before any compiled output runs; treat generated Haskell and foreign imports as normal untrusted code review targets.
- Pin the exact version you deploy and track upstream security advisories for your release line.

## Version notes
- Agda follows semver-style releases tied closely to GHC versions for its Haskell backend; pin Agda and GHC together.
- Exact latest stable release was not recorded in this record (see unknowns); verify before pinning in production.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The agda/agda repository LICENSE states Agda is distributed under the BSD 3-Clause license. | github.com/agda/agda/blob/master/LICENSE | 2026-12-11 |
| `ev-002` | Agda documentation describes Agda as an interactive proof assistant and dependently typed programming language based on Martin-Löf type theory. | agda.readthedocs.io | 2026-12-11 |

**Unknowns:** The exact latest stable Agda minor was not recorded; check the Agda wiki before pinning a release.
