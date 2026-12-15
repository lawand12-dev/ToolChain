---
schema_version: "2.0.0"
id: "tech:lean"
record_revision: 2
kind: "language"
name: "Lean"
aliases: ["Lean 4", "Lean theorem prover"]
summary: "Functional programming language and interactive theorem prover (Lean 4) whose dependent type system lets you write precise specifications and prove software meets them."
primary_category: "foundations"
subcategory: "formal-verification"
tags: ["open-source", "typed", "memory-safe", "cross-platform", "compiler", "testing"]
maintainer: {"name": "Lean FRO", "type": "foundation", "url": "https://lean-lang.org/"}
external_ids: {"github_repo": "leanprover/lean4"}
links:
  official_site: "https://lean-lang.org/"
  documentation: "https://lean-lang.org/learn/"
  repository: "https://github.com/leanprover/lean4"
  changelog: "https://github.com/leanprover/lean4/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 licensed open-source language and theorem prover per the official leanprover/lean4 repository."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["Lean"]
software_status:
  state: "active"
  replaced_by: null
  note: "Lean 4 is the current language line; releases are frequent and tracked on the official GitHub releases page."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "major_minor"
  latest_stable: "4.36.0"
  lts: null
  tracked_majors:
    - major: '4'
      status: current
      released_at: "2023-09-08"
fit:
  use_when:
    - {statement: "You must prove safety-critical software or mathematics correct: dependent types let specifications and proofs live beside executable functional code.", evidence_ids: ["ev-002"]}
    - {statement: "You need a real functional language that compiles to native code while its type system enforces proved invariants at compile time.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a mainstream application ecosystem or fast staffing; Lean targets formalisation and verified code, not general product frameworks.", evidence_ids: ["ev-002"]}
    - {statement: "Your team cannot afford the interactive proof-development learning curve for dependent type theory and tactic-based proving.", evidence_ids: ["ev-001", "ev-002"]}
  tradeoffs:
    - {statement: "Compile-time proofs of correctness for formally specified properties, traded against proof effort, smaller libraries, and a steep learning curve.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:haskell", relation: "alternative_to", conditions: "Haskell offers strong static functional typing but not Lean's dependent-type theorem proving for executable code.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:ocaml", relation: "alternative_to", conditions: "OCaml is a mainstream ML-family functional language without Lean's built-in interactive theorem prover.", status: "conditional", evidence_ids: ["ev-002"]}
  - target_id: "tech:vscode"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The official Lean 4 VS Code extension provides VS Code support for Lean 4."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_read_write"]
  trust_notes: "Lean packages and Lake build scripts run at build time; audit dependencies from the Lean ecosystem before building and pin the toolchain."
evidence:
  - {id: "ev-001", claim: "The official leanprover/lean4 repository describes Lean 4 as a programming language and theorem prover under the Apache-2.0 licence.", source_url: "https://github.com/leanprover/lean4", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official Lean site describes Lean as a functional language compiling to native code whose dependent type system states and proves specifications.", source_url: "https://lean-lang.org/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official leanprover/lean4 release v4.36.0 confirms latest stable version 4.36.0.", source_url: "https://github.com/leanprover/lean4/releases/tag/v4.36.0", source_tier: "tier1_official_primary", version_scope: "4.36.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official leanprover/lean4 releases page publishes the versioned release history used for tracked majors."
    source_url: "https://github.com/leanprover/lean4/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Lean 4 VS Code extension repository states the extension provides VS Code support for the Lean 4 theorem prover and programming language."
    source_url: "https://github.com/leanprover/vscode-lean4"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable Lean 4 minor release was not pinned in this record; check the official releases page before pinning a toolchain version."
  - "Library coverage and long-term maintenance vary across the community Lean ecosystem; verify each package you depend on."
spec:
  paradigms: ["functional", "dependently-typed", "theorem-proving"]
  typing_discipline: "static, strong, inferred, dependent (types may depend on values; propositions are types)"
  memory_model: "immutable persistent data with automatic memory management; compiled code uses reference-counted runtime structures"
  execution_modes: ["ahead_of_time_native", "interactive_theorem_proving"]
  standard_body: "Lean FRO"
  package_ecosystems: ["Lake"]
  interop_targets: ["C", "native code"]
  edition_or_spec: "Lean 4"
---

# Lean

## Overview
Lean 4 is a functional programming language and interactive theorem prover for formalising mathematics and for formal verification of software. Its dependent type system lets types, specifications, and proofs appear in the same language as executable code: a program can carry a proof that it meets its specification, checked at compile time. Lean compiles to native code, and the official leanprover/lean4 repository is Apache-2.0 licensed.

## When to use
- You must prove safety-critical software or mathematics correct: dependent types let specifications and proofs live beside executable functional code.
- You need a real functional language that compiles to native code while its type system enforces proved invariants at compile time.

## When to avoid
- You need a mainstream application ecosystem or fast staffing; Lean targets formalisation and verified code, not general product frameworks.
- Your team cannot afford the interactive proof-development learning curve for dependent type theory and tactic-based proving.

## Installation and setup
Install the elan toolchain manager, then Lean via elan:
```bash
curl https://raw.githubusercontent.com/leanprover/elan/master/elan-init.sh -sSf | sh
elan --version
lean --version
```

## Configuration and usage
A minimal Lean 4 file (`Hello.lean`) with executable code:
```lean
def greeting : String := "Hello from Lean"

#eval greeting
```
Run or elaborate it with your pinned toolchain, for example `lean Hello.lean`. Add theorems beside definitions when a property must be proved rather than tested; pin the project toolchain so helpers and libraries elaborate identically.

## Limitations and trade-offs
- Compile-time proofs of correctness for formally specified properties, traded against proof effort, smaller libraries, and a steep learning curve.
- Proof development is interactive and can be brittle across toolchain upgrades; pin the Lean version per project.
- The general-purpose library ecosystem is far smaller than mainstream application languages.

## Security and trust
- Treat Lake build scripts and third-party Lean packages as build-time code execution; review before building.
- Pin the exact Lean toolchain (lean-toolchain file) in CI so proofs are rechecked with the same compiler.
- A proved theorem is only as trustworthy as its stated specification; review statements, not just proof success.

## Version notes
- No numbered latest_stable is recorded in this record (null per policy); Lean 4 releases are frequent — pin the exact minor you build with.
- Lean 4 in sources above refers to the current language line in the official repository and lean-lang.org.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official repository: language/theorem prover, Apache-2.0 | github.com | 2026-12-11 |
| `ev-002` | Official site: functional compilation and dependent types | lean-lang.org | 2026-12-11 |

**Unknowns:** Exact latest stable Lean 4 minor release was not pinned in this record; check the official releases page before pinning a toolchain version. Library coverage and long-term maintenance vary across the community Lean ecosystem; verify each package you depend on.
