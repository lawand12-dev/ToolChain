---
schema_version: "2.0.0"
id: "tech:wasmer"
record_revision: 2
kind: "runtime_toolchain"
name: "Wasmer"
aliases: []
summary: "Universal WebAssembly runtime executing Wasm modules across cloud, edge, and embedded targets with WASI support and multiple compilation engines."
primary_category: "foundations"
subcategory: "runtimes"
tags: ["open-source", "runtime", "webassembly", "sandbox", "cross-platform", "edge-compatible"]
maintainer: {"name": "Wasmer", "type": "company", "url": "https://wasmer.io"}
external_ids: {"github_repo": "wasmerio/wasmer"}
links:
  official_site: "https://wasmer.io"
  documentation: "https://docs.wasmer.io/"
  repository: "https://github.com/wasmerio/wasmer"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "MIT", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "MIT-licensed open-source runtime.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "wasm", "edge", "cross-platform"]
languages: ["WebAssembly"]
software_status:
  state: "active"
  replaced_by: null
  note: "Offers Cranelift/JIT, LLVM, and singlepass engines plus Wasmer Edge/serverless hosting."
verification: {"status": "partially_verified", "last_verified_at": "2026-12-15", "review_interval_days": 180}
versions: {"scheme":"semver","latest_stable":"7.6.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2018-11-23"},{"major":"1","status":"eol","released_at":"2021-01-05","snapshot_path":"knowledge/versions/tech-wasmer/1.md","migration_url":"https://api.github.com/repos/wasmerio/wasmer/releases?per_page=100&page=1"},{"major":"2","status":"eol","released_at":"2021-06-16","snapshot_path":"knowledge/versions/tech-wasmer/2.md","migration_url":"https://api.github.com/repos/wasmerio/wasmer/releases?per_page=100&page=1"},{"major":"3","status":"eol","released_at":"2022-11-20","snapshot_path":"knowledge/versions/tech-wasmer/3.md","migration_url":"https://api.github.com/repos/wasmerio/wasmer/releases?per_page=100&page=1"},{"major":"4","status":"unknown","released_at":"2023-06-22"},{"major":"5","status":"unknown","released_at":"2024-10-29"},{"major":"6","status":"unknown","released_at":"2025-04-24"},{"major":"7","status":"current","released_at":"2026-01-28"}]}
fit:
  use_when:
    - statement: "You embed or run WebAssembly workloads at the edge or in plugins and want multiple engines, WASI, and a batteries-included CLI/server."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a full application framework or a strictly standards-only WASI component host where Wasmtime's Component Model focus fits better."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Engine choice and hosting ecosystem versus a larger API surface and faster-moving edge features than the core runtime."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:wasmtime", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Wasmtime is the Bytecode Alliance reference Wasm runtime; Wasmer offers alternative engines and an edge hosting platform.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:rust", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Wasmer is written in Rust and Rust compiles to WebAssembly modules that Wasmer can execute.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:wasmedge"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are WebAssembly runtimes; Wasmer emphasises WASIX packages and its edge platform while WasmEdge emphasises lightweight cloud and edge embedding."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write", "network_outbound"], "trust_notes": "Run guest modules with least-privilege WASI mounts/env; treat downloaded Wasm packages as untrusted code."}
evidence:
  - {"id": "ev-001", "claim": "The wasmerio/wasmer repository LICENSE states Wasmer is distributed under the MIT License.", "source_url": "https://github.com/wasmerio/wasmer/blob/main/LICENSE", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official Wasmer documentation describes Wasmer as a universal WebAssembly runtime for cloud, edge, and embedded execution with WASI support.", "source_url": "https://docs.wasmer.io/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 7.6.0 confirmed via Official Wasmer GitHub releases: 'Release v7.6.0' marked Latest (tag v7.6.0). (accessed 2026-12-12).", "source_url": "https://github.com/wasmerio/wasmer/releases", "source_tier": "tier1_official_primary", "version_scope": "7.6.0", "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official wasmerio/wasmer releases page publishes the 7.x release history used for tracked majors."
    source_url: "https://github.com/wasmerio/wasmer/releases"
    source_tier: "tier1_official_primary"
    version_scope: "7.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official wasmerio/wasmer releases page lists versioned releases."
    source_url: "https://github.com/wasmerio/wasmer/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official WasmEdge documentation describes running WebAssembly from the CLI, embedding it with C, Rust, Go or C++ SDKs, or using it with containers and Kubernetes."
    source_url: "https://wasmedge.org/docs/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "The exact latest stable Wasmer release minor was not recorded; check wasmer.io/docs or GitHub releases before pinning a runtime version."
spec:
  role: "runtime"
  target_languages: ["WebAssembly"]
  install_methods: ["standalone_installer", "cargo_install"]
  supported_specs: ["WebAssembly core", "WASI"]
  native_targets: ["linux-x64", "linux-arm64", "darwin-arm64", "windows-x64"]
---

# Wasmer

## Overview
Wasmer is a universal WebAssembly runtime that executes `.wasm` modules on servers, edge nodes, and embedded hosts. It supports WASI for filesystem/environment access, offers several compilation engines (Cranelift, LLVM, singlepass) trading startup speed against throughput, and extends into hosting with Wasmer Edge. Its CLI can run, compile, and package Wasm binaries.

## When to use
- You embed or run WebAssembly workloads at the edge or in plugins and want multiple engines, WASI, and a batteries-included CLI/server.
- Edge functions, plugin sandboxes, and self-hosted Wasm module registries.

## When to avoid
- You need a full application framework or a strictly standards-only WASI component host where Wasmtime's Component Model focus fits better.
- Workloads tightly coupled to the WebAssembly Component Model interfaces Wasmtime prioritises.

## Installation and setup
Install Wasmer with the official installer:
```bash
curl https://get.wasmer.io -sSfL | sh
wasmer --version
```

## Configuration and usage
Run a Wasm binary with an explicitly granted directory:
```bash
wasmer run --dir . ./hello.wasm
```

## Limitations and trade-offs
- Multiple engines and edge features expand the surface to learn versus a single-engine standards runtime.
- WASI and component ecosystems are still stabilising across runtimes, so portability needs testing per host.
- Engine choice and hosting ecosystem versus a larger API surface and faster-moving edge features than the core runtime.

## Security and trust
- Grant WASI filesystem/env access narrowly and never mount credentials into untrusted guests.
- Pin Wasmer versions when embedding; engine defaults and WASI behaviour change between minors.

## Version notes
- Wasmer follows semver with frequent minors; the exact latest stable minor was not recorded (see unknowns).
- Choose an engine per workload (singlepass start-up vs LLVM throughput) and record it with the pinned version.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The wasmerio/wasmer repository LICENSE states Wasmer is distributed under the MIT License. | github.com/wasmerio/wasmer/blob/main/LICENSE | 2026-12-11 |
| `ev-002` | Official Wasmer documentation describes Wasmer as a universal WebAssembly runtime for cloud, edge, and embedded execution with WASI support. | docs.wasmer.io/ | 2026-12-11 |

**Unknowns:** The exact latest stable Wasmer release minor was not recorded; check wasmer.io/docs or GitHub releases before pinning a runtime version.
