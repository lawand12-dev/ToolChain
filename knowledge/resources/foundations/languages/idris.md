---
schema_version: "2.0.0"
id: "tech:idris"
record_revision: 2
kind: "language"
name: "Idris"
aliases: []
summary: "Dependently typed functional language with totality checking and tactics for verified programs where types can encode proofs and invariants."
primary_category: "foundations"
subcategory: "languages"
tags: ["typed", "cross-platform", "open-source"]
maintainer: {name: "Idris community", type: "community", url: "https://www.idris-lang.org/"}
external_ids: {github_repo: "idris-lang/Idris2"}
links:
  official_site: "https://www.idris-lang.org/"
  documentation: "https://idris2.readthedocs.io/"
  repository: "https://github.com/idris-lang/Idris2"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD-3-Clause", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD-3-Clause licensed open-source Idris 2 compiler.", status: "verified", evidence_ids: ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Idris"]
software_status:
  state: "active"
  replaced_by: null
  note: "Idris 2 uses quantitative type theory (QTT) to control variable usage and linearity alongside dependent types."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.8.0", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2021-06-23"}]}
fit:
  use_when:
    - statement: "You want dependent types, totality checking, or tactic proofs to rule out classes of bugs in functional programs."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need mainstream libraries, fast iteration on ordinary CRUD code, or a large hiring pool; Haskell or Rust fit better there."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Types that encode proofs and invariants versus niche tooling and a steep dependent-types learning curve."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:haskell", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Haskell is the mainstream strongly typed functional alternative when dependent types and totality checking are not required.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:ocaml", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "OCaml is a pragmatic strongly typed functional alternative with a larger industrial ecosystem.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Idris 2 provides Javascript and Node code generator backends for compiling programs."
    status: "verified"
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: null, openssf_scorecard: null, permissions_required: ["filesystem_read_write"], trust_notes: "Idris compiles to native code that runs with local privileges; audit any FFI/C code you link, as with other native languages."}
evidence:
  - {id: "ev-001", claim: "The idris-lang/Idris2 repository LICENSE states Idris 2 is distributed under the BSD 3-Clause license.", source_url: "https://github.com/idris-lang/Idris2/blob/main/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Idris documentation describes Idris as a dependently typed functional language with totality checking and an interactive environment.", source_url: "https://idris2.readthedocs.io/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official idris-lang/Idris2 release v0.8.0 confirms latest stable version 0.8.0.", source_url: "https://github.com/idris-lang/Idris2/releases/tag/v0.8.0", source_tier: "tier1_official_primary", version_scope: "0.8.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official idris-lang/Idris2 releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/idris-lang/Idris2/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Idris 2 documentation describes Javascript and Node code generators for compiling Idris programs."
    source_url: "https://idris2.readthedocs.io/en/latest/backends/javascript.html"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "The exact latest stable Idris 2 minor was not recorded; check idris-lang.org before pinning."
spec:
  paradigms: ["functional", "dependently-typed"]
  typing_discipline: "static, dependent (with totality checking)"
  memory_model: "Immutable values; quantitative type theory tracks variable linearity"
  execution_modes: ["compiled", "interpreted"]
  standard_body: null
  package_ecosystems: []
  interop_targets: ["native code via C backend"]
  edition_or_spec: "Idris 2 (quantitative type theory)"
---

# Idris

## Overview
Dependently typed functional language with totality checking and tactics for verified programs where types can encode proofs and invariants. Idris 2 uses quantitative type theory (QTT) to control variable usage and linearity alongside dependent types.

## When to use
- You want dependent types, totality checking, or tactic proofs to rule out classes of bugs in functional programs.

## When to avoid
- You need mainstream libraries, fast iteration on ordinary CRUD code, or a large hiring pool; Haskell or Rust fit better there.

## Installation and setup
Install Idris 2 (for example via Homebrew or your distribution) and verify idris2:
```bash
brew install idris2
idris2 --version
```

## Configuration and usage
A total identity function and a dependent-length append signature:
```idris
module Main

%default total

identity : (a : Type) -> a -> a
identity _ x = x

main : IO ()
main = printLn (identity Int 42)
```

## Limitations and trade-offs
- Dependent programming is slow to learn and compile times grow with proof-heavy code.
- Libraries and tooling trails behind Haskell/OCaml; many bindings must be hand-written.
- Types that encode proofs and invariants versus niche tooling and a steep dependent-types learning curve.

## Security and trust
- Idris compiles to native code that runs with local privileges; audit any FFI/C code you link, as with other native languages.
- Pin the exact version you deploy and track upstream security advisories for your release line.

## Version notes
- Idris 2 is the current line after Idris 1; pin the idris2 version, since QTT details and libraries evolve between releases.
- Exact latest stable release was not recorded in this record (see unknowns); verify before pinning in production.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The idris-lang/Idris2 repository LICENSE states Idris 2 is distributed under the BSD 3-Clause license. | github.com/idris-lang/Idris2/blob/main/LICENSE | 2026-12-11 |
| `ev-002` | Idris documentation describes Idris as a dependently typed functional language with totality checking and an interactive environment. | idris2.readthedocs.io | 2026-12-11 |

**Unknowns:** The exact latest stable Idris 2 minor was not recorded; check idris-lang.org before pinning.
