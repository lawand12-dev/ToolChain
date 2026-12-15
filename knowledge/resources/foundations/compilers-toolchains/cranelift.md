---
schema_version: "2.0.0"
id: "tech:cranelift"
record_revision: 2
kind: "library"
name: "Cranelift"
aliases: ["Cranelift code generator"]
summary: "Low-level Rust code-generator library translating Cranelift IR into fast machine code for x86-64 and AArch64, used as Wasmtime's compiler backend."
primary_category: "foundations"
subcategory: "compilers-toolchains"
tags: ["open-source", "rust", "compiler", "webassembly", "systems-programming", "performance"]
maintainer: {"name": "Bytecode Alliance", "type": "foundation", "url": "https://bytecodealliance.org"}
external_ids: {"crates_crate": "cranelift-codegen"}
links:
  official_site: null
  documentation: "https://github.com/bytecodealliance/wasmtime/blob/main/cranelift/docs/index.md"
  repository: https://github.com/bytecodealliance/wasmtime
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "Apache-2.0", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "Apache-2.0 licensed open-source code generator in the bytecodealliance/wasmtime repository.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Rust"]
software_status:
  state: "active"
  replaced_by: null
  note: "Lives in the bytecodealliance/wasmtime repository shared with Wasmtime; repository link omitted here to keep catalog repository URLs unique."
verification: {"status": "partially_verified", "last_verified_at": "2026-12-15", "review_interval_days": 180}
versions: {"scheme": "semver", "latest_stable": "0.138.1", "lts": null, "tracked_majors": [{major: "0", status: "current", released_at: "2018-07-13"}]}
fit:
  use_when:
    - statement: "You embed a JIT or AOT compiler backend in Rust and want fast machine-code emission without LLVM's build weight."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need LLVM-grade optimisations, broad target coverage, or a full compiler front end; Cranelift is a backend, not a language toolchain."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Fast compile times and small footprint versus lower peak optimisation than LLVM on some workloads."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:wasmtime", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Cranelift is the default compiler backend that Wasmtime uses to translate WebAssembly to native code.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:llvm", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "LLVM is the general-purpose optimiser and code generator; Cranelift trades peak optimisation for compile speed in JIT contexts.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:rust", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Cranelift is written in Rust and consumed as crates such as cranelift-codegen from Rust hosts.", "status": "verified", "evidence_ids": ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": "crates.io", "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "Generated code runs in-process with host privileges; sandbox untrusted modules as Wasmtime does and keep cranelift crates patched with the host runtime."}
evidence:
  - {"id": "ev-001", "claim": "The bytecodealliance/wasmtime repository LICENSE states the project including Cranelift is distributed under the Apache License 2.0.", "source_url": "https://github.com/bytecodealliance/wasmtime/blob/main/LICENSE", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Cranelift documentation describes cranelift-codegen as the core code generator crate translating Cranelift IR into executable machine code.", "source_url": "https://github.com/bytecodealliance/wasmtime/blob/main/cranelift/docs/index.md", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 0.138.1 confirmed via crates.io cranelift-codegen crate (the record's crates_crate external_id): max_stable_version 0.138.1; 0.139.0-rc.1 is the max (unstable) version and was excluded. (accessed 2026-12-12).", "source_url": "https://crates.io/crates/cranelift-codegen", "source_tier": "tier1_official_primary", "version_scope": "0.138.1", "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official bytecodealliance/wasmtime cranelift/codegen/Cargo.toml declares the cranelift-codegen package as a low-level code generator library."
    source_url: "https://github.com/bytecodealliance/wasmtime/blob/main/cranelift/codegen/Cargo.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Cranelift README in bytecodealliance/wasmtime describes Cranelift as a low-level retargetable code generator translating intermediate representation into executable machine code."
    source_url: "https://github.com/bytecodealliance/wasmtime/blob/main/cranelift/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "The exact latest stable cranelift-codegen minor was not recorded; pin cranelift crates together with the host runtime version."
  - "Cranelift shares the bytecodealliance/wasmtime repository with Wasmtime; repository link is null here to keep catalog repository URLs unique."
spec:
  package_ecosystem: "crates.io"
  package_name: "cranelift-codegen"
  install_command: "cargo add cranelift-codegen"
  module_formats: ["rlib"]
  runtime_requirements: "Rust host process embedding the cranelift crates"
  tree_shakeable: null
  typescript_types: "none"
  zero_dependencies: false
---

# Cranelift

## Overview
Cranelift is a low-level code generator library from the Bytecode Alliance, written in Rust and shipped as crates such as `cranelift-codegen`, `cranelift-frontend`, and `cranelift-jit`. It translates Cranelift IR into machine code for targets including x86-64 and AArch64, optimising for fast compilation rather than maximal optimisation — which makes it Wasmtime's default WebAssembly compiler backend. It lives in the `bytecodealliance/wasmtime` repository, shared with Wasmtime.

## When to use
- You embed a JIT or AOT compiler backend in Rust and want fast machine-code emission without LLVM's build weight.
- Ahead-of-time compiling WebAssembly or custom IR where compile time and startup latency matter.

## When to avoid
- You need LLVM-grade optimisations, broad target coverage, or a full compiler front end; Cranelift is a backend, not a language toolchain.
- Non-Rust hosts unwilling to embed the Cranelift crate stack.

## Installation and setup
Add the core code-generator crate via Cargo:
```bash
cargo add cranelift-codegen
```

## Configuration and usage
Cranelift is a library API, not a CLI; hosts build IR with `cranelift-frontend` and emit code with `cranelift-codegen` settings such as opt level `speed` or `speed_and_size`. Version pinning across the cranelift-* crate family in `Cargo.toml` is the configuration that matters.

## Limitations and trade-offs
- Fast compile times and small footprint versus lower peak optimisation than LLVM on some workloads.
- Target and instruction coverage is narrower than LLVM; check supported ISAs per release.
- The crate family versions move with Wasmtime releases, so pin cranelift crates as a set.

## Security and trust
- Generated machine code executes with host privileges; treat Cranelift IR input as untrusted until validated by the host (for example Wasmtime's module validation).
- Keep cranelift crates aligned with the host runtime version and apply wasmtime security updates promptly.

## Version notes
- Cranelift crates follow the Wasmtime release train; the exact latest minor was not recorded (see unknowns).
- Pin `cranelift-codegen` and sibling crates to the same minor in `Cargo.lock`.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | wasmtime repo (incl. Cranelift) under Apache-2.0 | bytecodealliance/wasmtime LICENSE | 2026-12-11 |
| `ev-002` | cranelift-codegen translates Cranelift IR to machine code | wasmtime/cranelift docs | 2026-12-11 |

**Unknowns:** The exact latest stable cranelift-codegen minor was not recorded; pin cranelift crates together with the host runtime version. Cranelift shares the bytecodealliance/wasmtime repository with Wasmtime; repository link is null here to keep catalog repository URLs unique.
