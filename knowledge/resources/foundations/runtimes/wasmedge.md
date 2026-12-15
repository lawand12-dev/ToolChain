---
schema_version: "2.0.0"
id: "tech:wasmedge"
record_revision: 2
kind: "runtime_toolchain"
name: "WasmEdge"
aliases: []
summary: "Lightweight WebAssembly runtime for cloud and edge workloads, executing Wasm modules with WASI support and fast startup in containers and isolates."
primary_category: "foundations"
subcategory: "runtimes"
tags: ["open-source", "runtime", "webassembly", "sandbox", "edge-compatible", "cross-platform"]
maintainer: {"name": "Second State", "type": "company", "url": "https://wasmedge.org"}
external_ids: {"github_repo": "WasmEdge/WasmEdge"}
links:
  official_site: "https://wasmedge.org"
  documentation: "https://wasmedge.org/docs/"
  repository: "https://github.com/WasmEdge/WasmEdge"
  changelog: "https://github.com/WasmEdge/WasmEdge/releases"
  pricing: null
  security_advisories: null
license: {"spdx": "Apache-2.0", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "Apache-2.0 licensed open-source software (WasmEdge).", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "wasm", "cross-platform", "edge"]
languages: ["WebAssembly", "Rust"]
software_status:
  state: "active"
  replaced_by: null
  note: "Provides wasmedge CLI and embeddable VM; supports WASI and common extensions for serverless/edge use."
verification: {"status": "partially_verified", "last_verified_at": "2026-12-15", "review_interval_days": 180}
versions: {"scheme": "semver", "latest_stable": "0.18.1", "lts": null, "tracked_majors": [{major: "0", status: "current", released_at: "2019-11-29"}]}
fit:
  use_when:
    - statement: "You run Wasm modules/components at the edge, in containers, or as serverless functions needing WASI and fast cold starts."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a full application framework or the Component Model ecosystem depth of Wasmtime-focused stacks."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Lightweight edge footprint and container integration versus a still-maturing component/WASI surface per host."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:wasmtime", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Wasmtime is the Bytecode Alliance standalone Wasm/WASI runtime; WasmEdge targets lightweight cloud/edge embedding instead.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:rust", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Rust compiles to WebAssembly modules that WasmEdge executes via its WASI support.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:wasmer"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are WebAssembly runtimes; WasmEdge targets lightweight cloud and edge embedding while Wasmer also offers WASIX containers, a registry and edge hosting."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-005"]
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write", "network_outbound"], "trust_notes": "Run guests with least-privilege WASI grants (--dir/--env only where needed); treat module code as untrusted."}
evidence:
  - {"id": "ev-001", "claim": "The WasmEdge/WasmEdge repository LICENSE states WasmEdge is distributed under the Apache License 2.0.", "source_url": "https://github.com/WasmEdge/WasmEdge/blob/main/LICENSE", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official WasmEdge documentation describes WasmEdge as a lightweight, fast WebAssembly runtime for cloud/edge with WASI support.", "source_url": "https://wasmedge.org/docs/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 0.18.1 confirmed via Official WasmEdge GitHub releases: 'WasmEdge 0.18.1' marked Latest. Newer entries above it (0.18.2-rc.2, 0.18.2-rc.1, 0.19.0-alpha.1) are prereleases. (accessed 2026-12-12).", "source_url": "https://github.com/WasmEdge/WasmEdge/releases", "source_tier": "tier1_official_primary", "version_scope": "0.18.1", "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official WasmEdge/WasmEdge releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/WasmEdge/WasmEdge/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Wasmer documentation describes Wasmer as an ecosystem based on WebAssembly for running applications in the browser, embedded in a programming language, or standalone on the server."
    source_url: "https://docs.wasmer.io/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "The exact latest stable WasmEdge minor release was not recorded; check wasmedge.org/docs or GitHub releases before pinning."
spec:
  role: "runtime"
  target_languages: ["WebAssembly", "Rust", "C++", "Go"]
  install_methods: ["standalone_installer", "docker_image", "homebrew"]
  supported_specs: ["WebAssembly core", "WASI", "WasmEdge extensions (neural/TensorFlow plugins where built)"]
  native_targets: ["linux-x64", "linux-arm64", "darwin-arm64", "windows-x64"]
---

# WasmEdge

## Overview
WasmEdge is a lightweight, high-performance WebAssembly runtime optimized for cloud and edge deployment: it runs Wasm modules and components with WASI system access, embeds into containers and serverless platforms, and starts in milliseconds. It provides the `wasmedge` CLI and embeddable libraries, with optional extensions (for example neural-network inference plugins) built on top of the core VM. Like other Wasm runtimes, guests receive only explicitly granted capabilities.

## When to use
- You run Wasm modules/components at the edge, in containers, or as serverless functions needing WASI and fast cold starts.
- Edge functions, container plugins, and serverless Wasm workloads where startup latency and footprint matter.

## When to avoid
- You need a full application framework or the Component Model ecosystem depth of Wasmtime-focused stacks.
- Applications needing a batteries-included web framework; WasmEdge is an execution engine, not an app platform.

## Installation and setup
Install WasmEdge with the official script, then verify the runtime:
```bash
curl -sSf https://raw.githubusercontent.com/WasmEdge/WasmEdge/master/utils/install.sh | bash
wasmedge --version
```

## Configuration and usage
Run a compiled Wasm module (produced by Rust/Go/AssemblyScript toolchains):
```bash
wasmedge run ./hello.wasm
```

## Limitations and trade-offs
- Component Model and WASI preview support evolves between releases; pin the runtime when embedding in products.
- Optional extensions vary by build; verify feature flags before relying on neural/plugin capabilities in production.
- Lightweight edge footprint and container integration versus a still-maturing component/WASI surface per host.

## Security and trust
- Grant filesystem/network access per WASI capability only; never map secrets into guests that do not need them.
- Pin module digests/signatures for supply-chain integrity when distributing Wasm artifacts to edge fleets.

## Version notes
- WasmEdge ships frequent minor releases tracking Wasm proposals; exact latest minor was not recorded (see unknowns).
- Test guest modules against the pinned runtime version in CI; WASI preview differences surface at runtime, not compile time.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The WasmEdge/WasmEdge repository LICENSE states WasmEdge is distributed under the Apache License 2.0. | WasmEdge distributed under Apache License 2.0 | 2026-12-11 |
| `ev-002` | Official WasmEdge documentation describes WasmEdge as a lightweight, fast WebAssembly runtime for cloud/edge with WASI support. | wasmedge.org official documentation | 2026-12-11 |

**Unknowns:** The exact latest stable WasmEdge minor release was not recorded; check wasmedge.org/docs or GitHub releases before pinning.
