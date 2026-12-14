---
schema_version: "2.0.0"
id: "tech:dafny"
record_revision: 1
kind: "language"
name: "Dafny"
aliases: ["Dafny programming language"]
summary: "Verification-aware language with built-in specifications and a static verifier that proves code matches pre/postconditions and invariants, then compiles to mainstream targets."
primary_category: "foundations"
subcategory: "formal-verification"
tags: ["open-source", "typed", "memory-safe", "cross-platform", "compiler", "security"]
maintainer: {"name": "Dafny project (dafny-lang)", "type": "community", "url": "https://dafny.org/"}
external_ids: {"github_repo": "dafny-lang/dafny"}
links:
  official_site: "https://dafny.org/"
  documentation: "https://dafny.org/dafny/"
  repository: "https://github.com/dafny-lang/dafny"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source language and verifier per the official repository README Licence section."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["Dafny"]
software_status:
  state: "active"
  replaced_by: null
  note: "Verification-aware language with LSP-based tooling, IDE plugins, and compilers to several mainstream targets."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions: {"scheme":"semver","latest_stable":"4.11.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2016-06-18"},{"major":"2","status":"eol","released_at":"2017-09-22","snapshot_path":"knowledge/versions/tech-dafny/2.md","migration_url":"https://api.github.com/repos/dafny-lang/dafny/releases?per_page=100&page=1"},{"major":"3","status":"unknown","released_at":"2021-02-03"},{"major":"4","status":"current","released_at":"2023-03-03"}]}
fit:
  use_when:
    - {statement: "You need code whose correctness against explicit pre/postconditions and loop invariants is machine-checked before compilation, not only tested.", evidence_ids: ["ev-002"]}
    - {statement: "You want to verify algorithmic logic once and compile the same verified source to C#, Go, Java, JavaScript, or Python targets.", evidence_ids: ["ev-001", "ev-002"]}
  avoid_when:
    - {statement: "You need a broad application framework, package ecosystem, or large hiring pool; Dafny is a verification language, not a general web/app platform.", evidence_ids: ["ev-002"]}
    - {statement: "Your specification cannot be expressed as decidable pre/postconditions and invariants; the verifier then gives counterexamples instead of proof.", evidence_ids: ["ev-001"]}
  tradeoffs:
    - {statement: "Proof-carrying implementations and counterexample-guided debugging, traded against specification-writing effort and verifier limits on undecidable properties.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:python", relation: "works_with", conditions: "Dafny can compile verified source to Python, integrating with existing Python workflows.", status: "conditional", evidence_ids: ["ev-001"]}
  - {target_id: "tech:java", relation: "works_with", conditions: "Dafny can compile verified source to Java for JVM-based deployment.", status: "conditional", evidence_ids: ["ev-001"]}
  - {target_id: "tech:go", relation: "works_with", conditions: "Dafny can compile verified source to Go for Go-based deployment.", status: "conditional", evidence_ids: ["ev-001"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_read_write"]
  trust_notes: "Dafny compiles to mainstream languages; audit generated code and third-party DafnyCore/Coco material under its separate licence terms."
evidence:
  - {id: "ev-001", claim: "The official dafny-lang/dafny repository states Dafny is a verification-ready language licensed under MIT and compiles to C#, Go, Python, Java, or JavaScript.", source_url: "https://github.com/dafny-lang/dafny", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official Dafny site describes a verification-aware language with native specifications, a static verifier, compilers, IDE plugins, and an LSP language server.", source_url: "https://dafny.org/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 4.11.0 confirmed via Official Dafny GitHub releases: 'Dafny 4.11.0 Latest' (v4.11.0). (accessed 2026-12-12).", "source_url": "https://github.com/dafny-lang/dafny/releases", "source_tier": "tier1_official_primary", "version_scope": "4.11.0", "observed_at": "2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:dafny: versions.tracked_majors (source: https://github.com/dafny-lang/dafny/releases).'
    source_url: https://github.com/dafny-lang/dafny/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://api.github.com/repos/dafny-lang/dafny/releases?per_page=100&page=1). github releases dafny-lang/dafny: major 1 last tag v1.9.9 published 2017-04-16; major 3 first t…'
    source_url: https://api.github.com/repos/dafny-lang/dafny/releases?per_page=100&page=1
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable Dafny release minor was not pinned in this record; check the official releases before pinning a toolchain version."
  - "Which compile targets are fully supported varies by release; confirm the target list for your pinned Dafny version."
spec:
  paradigms: ["imperative", "object-oriented", "verification-aware"]
  typing_discipline: "static, strong, inferred, with specification types (pre/postconditions, invariants, decreases clauses)"
  memory_model: "garbage-collected heap for objects and arrays, plus mathematical values (sequences, sets, multisets, maps, integers, reals)"
  execution_modes: ["static_verification", "ahead_of_time_compiled"]
  standard_body: "Dafny project (dafny-lang)"
  package_ecosystems: []
  interop_targets: ["C#", "Go", "Java", "JavaScript", "Python"]
  edition_or_spec: null
---

# Dafny

## Overview
Dafny is a verification-aware programming language with native support for recording specifications and an equipped static program verifier. Developers write familiar imperative and object-oriented code annotated with preconditions, postconditions, loop invariants, and termination measures; the verifier checks the implementation against those specifications and reports counterexamples where it cannot prove correctness. Verified code then compiles to mainstream targets such as C#, Go, Python, Java, and JavaScript. The official repository is MIT-licensed.

## When to use
- You need code whose correctness against explicit pre/postconditions and loop invariants is machine-checked before compilation, not only tested.
- You want to verify algorithmic logic once and compile the same verified source to C#, Go, Java, JavaScript, or Python targets.

## When to avoid
- You need a broad application framework, package ecosystem, or large hiring pool; Dafny is a verification language, not a general web/app platform.
- Your specification cannot be expressed as decidable pre/postconditions and invariants; the verifier then gives counterexamples instead of proof.

## Installation and setup
Download a Dafny release from dafny.org, add it to your PATH, and confirm the verifier runs:
```bash
dafny --version
dafny verify hello.dfy
```

## Configuration and usage
A minimal verified method (`Abs.dfy`): the `ensures` clause is proved by the verifier, not merely tested:
```dafny
method Abs(x: int) returns (y: int)
  ensures 0 <= y
{
  if x < 0 { y := -x } else { y := x }
}
```
Verify a file with `dafny verify Abs.dfy`, then compile or run it for your chosen target with the Dafny CLI for your pinned release.

## Limitations and trade-offs
- Proof-carrying implementations and counterexample-guided debugging, traded against specification-writing effort and verifier limits on undecidable properties.
- Writing invariants and termination measures is extra upfront work; properties outside the verifier's logic cannot be proved.
- Target-language support and ecosystem maturity differ per target; check the release notes for your pinned version.

## Security and trust
- Treat Dafny source, specifications, and generated target code as build-time inputs; review generated code before deployment.
- The repository notes third-party material under `Source/DafnyCore/Coco` with its own licence file; check it before redistributing binaries.
- Verify in CI with the pinned Dafny version so proofs are rechecked on every change.

## Version notes
- No numbered latest_stable is recorded in this record (null per policy); pin and record the exact Dafny release you verify with.
- Dafny itself is MIT-licensed per the official repository README.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official repository: MIT licence and compile targets | github.com | 2026-12-11 |
| `ev-002` | Official site: specifications, verifier, tooling | dafny.org | 2026-12-11 |

**Unknowns:** Exact latest stable Dafny release minor was not pinned in this record; check the official releases before pinning a toolchain version. Which compile targets are fully supported varies by release; confirm the target list for your pinned Dafny version.
