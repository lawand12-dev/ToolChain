---
schema_version: "2.0.0"
id: "tech:d"
record_revision: 2
kind: "language"
name: "D"
aliases: []
summary: "Systems language combining C/C++ control with modules, templates, ranges, and garbage collection, compiled to native code by DMD and LDC."
primary_category: "foundations"
subcategory: "languages"
tags: ["open-source", "systems-programming", "memory-safe", "compiler", "cross-platform"]
maintainer: {"name": "D Language Foundation", "type": "foundation", "url": "https://dlang.org"}
external_ids: {"github_repo": "dlang/dmd"}
links:
  official_site: "https://dlang.org"
  documentation: "https://dlang.org/documentation.html"
  repository: "https://github.com/dlang/dmd"
  changelog: "https://github.com/dlang/dmd/releases"
  pricing: null
  security_advisories: null
license: {"spdx": "BSL-1.0", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "BSL-1.0 licensed open-source software (D).", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["D"]
software_status:
  state: "active"
  replaced_by: null
  note: "DMD is the reference compiler; LDC (LLVM) and GDC (GCC) are alternatives; Dub is the package manager."
verification: {"status": "partially_verified", "last_verified_at": "2026-12-15", "review_interval_days": 180}
versions: {"scheme": "semver", "latest_stable": "2.114.0", "lts": null, "tracked_majors": [{major: "2", status: "current", released_at: "2026-08-17"}]}
fit:
  use_when:
    - statement: "You need native systems performance with higher-level features (ranges, templates, contracts) and safer defaults than C++."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need the largest hiring pool and library ecosystem, or a runtime-managed platform such as the JVM/.NET."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Expressive native code and safe-by-default memory versus a smaller ecosystem than C++/Rust and compiler fragmentation."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:c", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "C is the minimal low-level baseline; D adds modules, templates, ranges, and memory safety on top of comparable native output.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:rust", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Rust competes for memory-safe systems code with ownership/borrowing instead of D's garbage collection and manual-memory options.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:cpp"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "D interfaces with C++ directly via extern (C++) linkage to call C++ functions and classes."
    status: "verified"
    evidence_ids: ["ev-005"]
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write", "network_outbound"], "trust_notes": "Dub dependencies compile build-time code; review packages and pin versions in dub.json/dub.selections.json."}
evidence:
  - {"id": "ev-001", "claim": "The dlang/dmd repository LICENSE states the D compiler/runtime are distributed under the Boost Software License 1.0.", "source_url": "https://github.com/dlang/dmd/blob/master/LICENSE", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official D documentation describes D as a systems programming language with memory safety by default and manual memory-management escapes.", "source_url": "https://dlang.org/documentation.html", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "Official dlang/dmd release v2.114.0 confirms latest stable version 2.114.0."
    source_url: "https://github.com/dlang/dmd/releases/tag/v2.114.0"
    source_tier: "tier1_official_primary"
    version_scope: "2.114.0"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official dlang/dmd releases page publishes the release history used for tracked majors."
    source_url: "https://github.com/dlang/dmd/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official D specification describes interfacing to C++ directly (extern (C++) declarations, calling C++ global functions and classes from D)."
    source_url: "https://dlang.org/spec/cpp_interface.html"
    source_tier: "tier1_official_primary"
    version_scope: "current"
    observed_at: "2026-12-15"
unknowns:
  - "The exact latest stable DMD minor release was not recorded; check dlang.org/download.html before pinning a compiler."
spec:
  paradigms: ["imperative", "object-oriented", "generic", "functional"]
  typing_discipline: "static, strong, inferred where safe; system scope for unsafe code"
  memory_model: "garbage-collected by default with RAII (struct destructors) and scoped manual allocation"
  execution_modes: ["ahead_of_time_native"]
  standard_body: "D Language Foundation"
  package_ecosystems: ["Dub"]
  interop_targets: ["C", "C++"]
  edition_or_spec: "D language specification (current)"
---

# D

## Overview
D is a systems programming language that keeps C/C++-style control (pointers, manual memory in `system` code) while making safe code the default through garbage collection, immutable types, and bounds checking. Ranges, templates, compile-time reflection, `inout` contracts, and modules replace macros and header sprawl. DMD is the reference compiler (Boost-licensed), with LDC and GDC as LLVM/GCC backends and Dub as package manager.

## When to use
- You need native systems performance with higher-level features (ranges, templates, contracts) and safer defaults than C++.
- Performance-sensitive services, game engines, and native libraries where C++ ergonomics became the bottleneck.

## When to avoid
- You need the largest hiring pool and library ecosystem, or a runtime-managed platform such as the JVM/.NET.
- Teams needing the deepest hiring pool or mobile/web first-class stacks, where Rust/Go/TypeScript dominate.

## Installation and setup
Install DMD via the official installer or your package manager, then verify:
```bash
curl -fsS https://dlang.org/install.sh | bash -s dmd
# open a new shell, then:
dmd --version
```

## Configuration and usage
A minimal D program (`hello.d`), run with `rdmd hello.d`:
```d
import std.stdio;
void main() { writeln("Hello from D"); }
```

## Limitations and trade-offs
- Three compiler backends (DMD/LDC/GDC) can differ in edge-case behaviour and release cadence.
- Libraries and hiring pools are far smaller than C++, Rust, or Go, so some work is built in-house.
- Expressive native code and safe-by-default memory versus a smaller ecosystem than C++/Rust and compiler fragmentation.

## Security and trust
- Mark genuine low-level escapes `@system`/`system` and keep `@safe` code the default in libraries you publish.
- Audit Dub dependencies: package code compiles and runs at build time, like other native ecosystems.

## Version notes
- DMD follows a frequent minor-release cadence; exact latest stable minor was not recorded (see unknowns).
- Pin the compiler and Dub selections per project; frontend changes can alter template/constraint behaviour.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The dlang/dmd repository LICENSE states the D compiler/runtime are distributed under the Boost Software License 1.0. | DMD distributed under Boost Software License 1.0 | 2026-12-11 |
| `ev-002` | Official D documentation describes D as a systems programming language with memory safety by default and manual memory-management escapes. | dlang.org documentation and language overview | 2026-12-11 |

**Unknowns:** The exact latest stable DMD minor release was not recorded; check dlang.org/download.html before pinning a compiler.
