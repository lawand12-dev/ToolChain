---
schema_version: "2.0.0"
id: "tech:ghc"
record_revision: 2
kind: "runtime_toolchain"
name: "GHC"
aliases: []
summary: "Industrial-strength Haskell compiler and REPL (GHCi) compiling Haskell 2010 programs to native code with advanced type system extensions."
primary_category: "foundations"
subcategory: "compilers-toolchains"
tags: ["compiler", "typed", "open-source", "cross-platform"]
maintainer: {name: "GHC team", type: "community", url: "https://www.haskell.org/ghc/"}
links:
  official_site: "https://www.haskell.org/ghc/"
  documentation: "https://downloads.haskell.org/ghc/latest/docs/users_guide/"
  repository: "https://gitlab.haskell.org/ghc/ghc"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD-3-Clause", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD-3-Clause licensed open-source compiler (bundled libraries may carry additional terms).", status: "verified", evidence_ids: ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Haskell"]
software_status:
  state: "active"
  replaced_by: null
  note: "GHC is the reference Haskell compiler: one program acts as batch compiler (ghc) and interactive interpreter (ghci)."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "major_minor", latest_stable: "9.14.2", lts: null, tracked_majors: [{major: "9", status: "current", released_at: null}]}
fit:
  use_when:
    - statement: "You compile Haskell 2010 (plus GHC extensions) to native code and need its optimising compiler, GHCi, and profiling tooling."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You only need to script or type-check Haskell without native binaries, or you use another functional language entirely; OCaml fits there."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Mature optimising Haskell compiler with rich extensions versus compile times and extension complexity on very large codebases."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:haskell", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "GHC compiles Haskell programs and provides the GHCi interactive environment for the Haskell language.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:shake", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Shake build scripts are Haskell programs typically compiled and run with GHC via Cabal or Stack.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:stack", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Stack builds Haskell projects by invoking GHC with a pinned compiler version.", "status": "conditional", "evidence_ids": ["ev-002"]}
security: {execution_model: "local_code", osv_ecosystem: null, openssf_scorecard: null, permissions_required: ["filesystem_read_write"], trust_notes: "GHC compiles arbitrary Haskell (including Template Haskell) with host privileges; only build trusted source trees with your pinned GHC."}
evidence:
  - {id: "ev-001", claim: "The GHC User's Guide licence section states GHC redistribution terms under a BSD-style 3-clause licence.", source_url: "https://downloads.haskell.org/ghc/latest/docs/users_guide/intro.html", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The GHC User's Guide introduction describes GHC as an interactive and batch compilation system for Haskell 2010, with GHCi as its interpreter.", source_url: "https://downloads.haskell.org/ghc/latest/docs/users_guide/intro.html", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official GHC 9.14.2 release page confirms latest stable version 9.14.2 of the Glasgow Haskell Compiler."
    source_url: "https://gitlab.haskell.org/ghc/ghc/-/releases/ghc-9.14.2"
    source_tier: "tier1_official_primary"
    version_scope: "9.14.2"
    observed_at: "2026-12-15"
unknowns:
  - "Repository link omitted: github.com/haskell/ghc is already used by the Haskell record, so it is set to null here per the unique-repository rule."
  - "The exact latest stable GHC major/minor was not recorded; check downloads.haskell.org before pinning a compiler."
spec:
  role: "compiler"
  target_languages: ["Haskell"]
  install_methods: ["ghcup_installer", "system_package_manager", "bindist_tarball"]
  supported_specs: ["Haskell 2010", "GHC language extensions"]
  native_targets: ["linux-x64", "linux-arm64", "darwin-arm64", "windows-x64"]
---

# GHC

## Overview
Industrial-strength Haskell compiler and REPL (GHCi) compiling Haskell 2010 programs to native code with advanced type system extensions. GHC is the reference Haskell compiler: one program acts as batch compiler (ghc) and interactive interpreter (ghci).

## When to use
- You compile Haskell 2010 (plus GHC extensions) to native code and need its optimising compiler, GHCi, and profiling tooling.

## When to avoid
- You only need to script or type-check Haskell without native binaries, or you use another functional language entirely; OCaml fits there.

## Installation and setup
Install GHC via GHCup, then verify ghc and ghci:
```bash
curl --proto '=https' --tlsv1.2 -sSf https://get-ghcup.haskell.org | sh
ghc --version
ghci --version
```

## Configuration and usage
Compile and run a minimal Haskell program:
```haskell
module Main where

main :: IO ()
main = putStrLn "Hello from GHC"
```

## Limitations and trade-offs
- GHC-specific extensions used liberally can lock code to GHC and complicate porting to other Haskell compilers.
- Large builds can be slow; pinning GHC plus Cabal/Stack resolver versions is essential for reproducibility.
- Mature optimising Haskell compiler with rich extensions versus compile times and extension complexity on very large codebases.

## Security and trust
- GHC compiles arbitrary Haskell (including Template Haskell) with host privileges; only build trusted source trees with your pinned GHC.
- Pin the exact version you deploy and track upstream security advisories for your release line.

## Version notes
- GHC ships major.minor release series (for example 9.x); pin GHC with your Cabal/Stack resolver, since language extensions evolve per release.
- Exact latest stable release was not recorded in this record (see unknowns); verify before pinning in production.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The GHC User's Guide licence section states GHC redistribution terms under a BSD-style 3-clause licence. | downloads.haskell.org/ghc/latest/docs/users_guide/intro.html | 2026-12-11 |
| `ev-002` | The GHC User's Guide introduction describes GHC as an interactive and batch compilation system for Haskell 2010, with GHCi as its interpreter. | downloads.haskell.org/ghc/latest/docs/users_guide/intro.html | 2026-12-11 |

**Unknowns:** Repository link omitted: github.com/haskell/ghc is already used by the Haskell record, so it is set to null here per the unique-repository rule. The exact latest stable GHC major/minor was not recorded; check downloads.haskell.org before pinning a compiler.
