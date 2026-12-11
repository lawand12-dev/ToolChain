---
schema_version: "2.0.0"
id: "tech:zig"
record_revision: 1
kind: "language"
name: "Zig"
aliases:
  - "Ziglang"
summary: "Systems language with manual memory management, comptime metaprogramming, and a C/C++ cross-compiler replacement, now on stable 0.17.x releases."
primary_category: "foundations"
subcategory: "languages"
tags:
  - "open-source"
  - "systems-programming"
  - "compiler"
  - "cross-platform"
  - "webassembly"
maintainer:
  name: "Zig Software Foundation"
  type: "foundation"
  url: "https://ziglang.org"
external_ids:
  github_repo: "ziglang/zig"
  context7_id: "/ziglang/zig"
links:
  official_site: "https://ziglang.org"
  documentation: "https://ziglang.org/documentation/master/"
  repository: "https://github.com/ziglang/zig"
  changelog: "https://ziglang.org/download/"
  security_advisories: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids:
    - "ev-001"
pricing:
  model: "open_source_free"
  summary: "MIT-licensed compiler, standard library, and build system published by the Zig Software Foundation."
  status: "verified"
  evidence_ids:
    - "ev-001"
platforms:
  - "linux"
  - "macos"
  - "windows"
  - "wasm"
  - "cross-platform"
languages:
  - "Zig"
software_status:
  state: "active"
  replaced_by: null
  note: "Stable releases reached the 0.17 line in 2026 while master tracks 0.18 development builds."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 120
versions:
  scheme: "semver"
  latest_stable: "0.17.1"
  lts: null
  tracked_majors:
    - major: "0.17"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: "https://ziglang.org/download/"
fit:
  use_when:
    - statement: "You need C-level control with explicit allocators, comptime generics, and one small language for tools and systems."
      evidence_ids:
        - "ev-002"
    - statement: "You want a drop-in C/C++ cross-compiler and build system via zig cc without a second toolchain."
      evidence_ids:
        - "ev-003"
  avoid_when:
    - statement: "You cannot staff manual memory management and allocator discipline across the team."
      evidence_ids:
        - "ev-002"
    - statement: "You need a frozen 1.0 API guarantee; Zig is pre-1.0 and breaks APIs between minor releases."
      evidence_ids:
        - "ev-003"
  tradeoffs:
    - statement: "No hidden allocations makes performance predictable but pushes buffer plumbing into every API."
      evidence_ids:
        - "ev-002"
relationships:
  - target_id: "tech:rust"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Zig trades Rust borrow-checked safety for a smaller language, comptime, and C interop ergonomics."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "tech:ghostty"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Ghostty terminal is built in Zig, showing production systems workloads on the language."
    status: "verified"
    evidence_ids:
      - "ev-004"
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Zig cross-compiles static binaries that drop into minimal scratch/distroless images."
    status: "verified"
    evidence_ids:
      - "ev-003"
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
    - "native_compiler_toolchain"
  trust_notes: "Unsafe pointer code is on the author; enable ReleaseSafe checks in CI and fuzz parsers handling untrusted bytes."
evidence:
  - id: "ev-001"
    claim: "Zig repository LICENSE is the MIT License (Expat) text."
    source_url: "https://raw.githubusercontent.com/ziglang/zig/master/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "all"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Zig documentation covers manual memory management, allocators, comptime, and the standard library."
    source_url: "https://ziglang.org/documentation/master/"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official download index lists 0.17.1 as the latest stable release alongside 0.18 master builds."
    source_url: "https://ziglang.org/download/index.json"
    source_tier: "tier1_official_primary"
    version_scope: "0.17.1"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Ziglang/zig GitHub repository is the official Zig compiler and standard-library source tree."
    source_url: "https://github.com/ziglang/zig"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-11"
unknowns:
  - "Pre-1.0 minor releases may break standard-library APIs; pin the exact compiler version per project."
spec:
  paradigms:
    - "imperative"
    - "procedural"
  typing_discipline: "static, strong, inferred with comptime evaluation"
  memory_model: "manual memory management with explicit allocators passed to APIs; no garbage collector"
  execution_modes:
    - "ahead_of_time_native"
    - "webassembly"
  standard_body: "Zig Software Foundation"
  package_ecosystems:
    - "Zig Package Manager (build.zig.zon)"
  interop_targets:
    - "C ABI (@cImport, zig cc)"
    - "WebAssembly"
  edition_or_spec: "Zig 0.17.1"
---

# Zig

## Overview
Zig is a systems programming language focused on robustness, readability, and explicit resource management. There are no hidden allocations or control flow: memory is owned through explicit allocators, generics are ordinary comptime functions, and `zig cc` doubles as a C/C++ cross-compiler. The Zig Software Foundation ships stable 0.17.x releases while master tracks 0.18 development.

## When to use
- CLI tools, terminals, build systems, and embeddable libraries where C interop and static binaries matter.
- Replacing a patchwork of C compilers with `zig cc` cross-compilation in CI.

## When to avoid
- Teams unwilling to budget for manual memory management and pre-1.0 churn.
- Application backends where ecosystems (Rust crates, Go stdlib) are deeper.

## Installation and setup
Install the pinned stable release from ziglang.org, then verify:

```bash
zig version
zig init
zig build run
```

## Configuration and usage
Comptime is Zig's generic system; tests run without extra scaffolding:

```zig
const std = @import("std");

fn add(a: i32, b: i32) i32 {
    return a + b;
}

test "add" {
    try std.testing.expectEqual(@as(i32, 4), add(2, 2));
}
```

Run it with `zig test main.zig`.

## Limitations and trade-offs
- Pre-1.0: minor releases change standard-library APIs, so pin `zig version` in CI and `build.zig.zon`.
- Explicit allocators add plumbing to every allocation site, in exchange for zero hidden allocation.
- Ecosystem libraries are younger than C/Rust; expect to write glue code yourself.

## Security and trust
- Build with `ReleaseSafe` for production test coverage and fuzz any parser exposed to untrusted input.
- Treat `@cImport` headers and package fetches as code execution; pin package hashes in `build.zig.zon`.

## Version notes
- `0.17.1` is the latest verified stable release (verified 2026-12-11 via ziglang.org download index).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MIT license | zig LICENSE | 2026-12-11 |
| `ev-002` | Allocators, comptime, stdlib docs | Zig documentation | 2026-12-11 |
| `ev-003` | 0.17.1 latest stable | ziglang.org index.json | 2026-12-11 |
| `ev-004` | Official source repository | GitHub ziglang/zig | 2026-12-11 |

**Unknowns:** Pre-1.0 minor releases may break standard-library APIs; pin the exact compiler version per project.
