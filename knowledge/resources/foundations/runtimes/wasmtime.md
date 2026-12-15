---
schema_version: "2.0.0"
id: "tech:wasmtime"
record_revision: 2
kind: "runtime_toolchain"
name: "Wasmtime"
aliases: []
summary: "Standalone WebAssembly runtime from the Bytecode Alliance executing Wasm modules and components with WASI system access."
primary_category: "foundations"
subcategory: "runtimes"
tags: ["open-source", "runtime", "webassembly", "sandbox", "cross-platform", "cli-first"]
maintainer: {"name": "Bytecode Alliance", "type": "foundation", "url": "https://bytecodealliance.org"}
external_ids:
  github_repo: "bytecodealliance/wasmtime"
links:
  official_site: "https://wasmtime.dev"
  documentation: "https://docs.wasmtime.dev/"
  repository: "https://github.com/bytecodealliance/wasmtime"
  changelog: "https://github.com/bytecodealliance/wasmtime/releases"
  pricing: null
  security_advisories: null
license: {"spdx": "Apache-2.0", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "Apache-2.0 licensed open-source runtime.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "wasm", "cross-platform"]
languages: ["WebAssembly"]
software_status:
  state: "active"
  replaced_by: null
  note: "Implements Wasm core, WASI, and the Component Model."
verification: {"status": "partially_verified", "last_verified_at": "2026-12-15", "review_interval_days": 180}
versions: {"scheme":"semver","latest_stable":"51.0.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2019-08-21"},{"major":"1","status":"eol","released_at":"2022-09-20","snapshot_path":"knowledge/versions/tech-wasmtime/1.md","migration_url":"https://api.github.com/repos/bytecodealliance/wasmtime/releases?per_page=100&page=1"},{"major":"2","status":"eol","released_at":"2022-10-20","snapshot_path":"knowledge/versions/tech-wasmtime/2.md","migration_url":"https://api.github.com/repos/bytecodealliance/wasmtime/releases?per_page=100&page=1"},{"major":"3","status":"eol","released_at":"2022-11-21","snapshot_path":"knowledge/versions/tech-wasmtime/3.md","migration_url":"https://api.github.com/repos/bytecodealliance/wasmtime/releases?per_page=100&page=1"},{"major":"4","status":"eol","released_at":"2022-12-21","snapshot_path":"knowledge/versions/tech-wasmtime/4.md","migration_url":"https://api.github.com/repos/bytecodealliance/wasmtime/releases?per_page=100&page=1"},{"major":"5","status":"eol","released_at":"2023-01-20","snapshot_path":"knowledge/versions/tech-wasmtime/5.md","migration_url":"https://api.github.com/repos/bytecodealliance/wasmtime/releases?per_page=100&page=1"},{"major":"6","status":"eol","released_at":"2023-02-20","snapshot_path":"knowledge/versions/tech-wasmtime/6.md","migration_url":"https://api.github.com/repos/bytecodealliance/wasmtime/releases?per_page=100&page=1"},{"major":"7","status":"eol","released_at":"2023-03-20","snapshot_path":"knowledge/versions/tech-wasmtime/7.md","migration_url":"https://api.github.com/repos/bytecodealliance/wasmtime/releases?per_page=100&page=1"},{"major":"8","status":"eol","released_at":"2023-04-20","snapshot_path":"knowledge/versions/tech-wasmtime/8.md","migration_url":"https://api.github.com/repos/bytecodealliance/wasmtime/releases?per_page=100&page=1"},{"major":"9","status":"eol","released_at":"2023-05-22","snapshot_path":"knowledge/versions/tech-wasmtime/9.md","migration_url":"https://api.github.com/repos/bytecodealliance/wasmtime/releases?per_page=100&page=1"},{"major":"10","status":"eol","released_at":"2023-06-20","snapshot_path":"knowledge/versions/tech-wasmtime/10.md","migration_url":"https://api.github.com/repos/bytecodealliance/wasmtime/releases?per_page=100&page=1"},{"major":"11","status":"eol","released_at":"2023-07-20","snapshot_path":"knowledge/versions/tech-wasmtime/11.md","migration_url":"https://api.github.com/repos/bytecodealliance/wasmtime/releases?per_page=100&page=1"},{"major":"12","status":"eol","released_at":"2023-08-21","snapshot_path":"knowledge/versions/tech-wasmtime/12.md","migration_url":"https://api.github.com/repos/bytecodealliance/wasmtime/releases?per_page=100&page=1"},{"major":"13","status":"eol","released_at":"2023-09-20","snapshot_path":"knowledge/versions/tech-wasmtime/13.md","migration_url":"https://api.github.com/repos/bytecodealliance/wasmtime/releases?per_page=100&page=1"},{"major":"14","status":"eol","released_at":"2023-10-20","snapshot_path":"knowledge/versions/tech-wasmtime/14.md","migration_url":"https://api.github.com/repos/bytecodealliance/wasmtime/releases?per_page=100&page=1"},{"major":"15","status":"eol","released_at":"2023-11-20","snapshot_path":"knowledge/versions/tech-wasmtime/15.md","migration_url":"https://api.github.com/repos/bytecodealliance/wasmtime/releases?per_page=100&page=1"},{"major":"16","status":"unknown","released_at":"2023-12-20"},{"major":"17","status":"unknown","released_at":"2024-01-25"},{"major":"18","status":"unknown","released_at":"2024-02-20"},{"major":"19","status":"unknown","released_at":"2024-03-20"},{"major":"20","status":"unknown","released_at":"2024-04-22"},{"major":"21","status":"unknown","released_at":"2024-05-20"},{"major":"22","status":"unknown","released_at":"2024-06-20"},{"major":"23","status":"unknown","released_at":"2024-07-22"},{"major":"24","status":"unknown","released_at":"2024-08-20"},{"major":"25","status":"unknown","released_at":"2024-09-20"},{"major":"26","status":"unknown","released_at":"2024-10-22"},{"major":"27","status":"unknown","released_at":"2024-11-20"},{"major":"28","status":"unknown","released_at":"2024-12-20"},{"major":"29","status":"unknown","released_at":"2025-01-20"},{"major":"30","status":"unknown","released_at":"2025-02-20"},{"major":"31","status":"unknown","released_at":"2025-03-20"},{"major":"32","status":"unknown","released_at":"2025-04-21"},{"major":"33","status":"unknown","released_at":"2025-05-20"},{"major":"34","status":"unknown","released_at":"2025-06-20"},{"major":"35","status":"unknown","released_at":"2025-07-22"},{"major":"36","status":"unknown","released_at":"2025-08-20"},{"major":"37","status":"unknown","released_at":"2025-09-20"},{"major":"38","status":"unknown","released_at":"2025-10-20"},{"major":"39","status":"unknown","released_at":"2025-11-20"},{"major":"40","status":"unknown","released_at":"2025-12-22"},{"major":"41","status":"unknown","released_at":"2026-01-20"},{"major":"42","status":"unknown","released_at":"2026-02-24"},{"major":"43","status":"unknown","released_at":"2026-03-20"},{"major":"44","status":"unknown","released_at":"2026-04-20"},{"major":"45","status":"unknown","released_at":"2026-05-21"},{"major":"46","status":"unknown","released_at":"2026-06-22"},{"major":"47","status":"unknown","released_at":"2026-07-20"},{"major":"48","status":"current","released_at":"2026-08-20"},{"major":"49","status":"unknown","released_at":"2026-09-21"},{"major":"50","status":"unknown","released_at":"2026-10-20"},{"major":"51","status":"unknown","released_at":"2026-11-20"}]}
fit:
  use_when:
    - statement: "You embed or run untrusted/sandboxed WebAssembly components, build plugin systems, or run WASI workloads with capability-based permissions."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a full application runtime with HTTP servers and package management, which Wasmtime deliberately does not provide."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Strong sandboxing and fast startup come with a component-model ecosystem that is still maturing and a lower-level API surface."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:rust", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Rust compiles to WebAssembly that Wasmtime executes; its tooling handles WASI/component targets.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:wasmer"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are WebAssembly runtimes; Wasmtime is the Bytecode Alliance standalone Wasm, WASI and Component Model runtime while Wasmer also offers WASIX containers and edge hosting."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
  - target_id: "tech:wasmedge"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are WebAssembly runtimes; Wasmtime focuses on standards-based Wasm, WASI and components while WasmEdge targets lightweight cloud and edge embedding."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-007"]
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "Run modules with least-privilege WASI permissions (--dir/--env only where needed); treat guest code as untrusted."}
evidence:
  - {"id": "ev-001", "claim": "The bytecodealliance/wasmtime repository LICENSE states Wasmtime is distributed under the Apache License 2.0.", "source_url": "https://github.com/bytecodealliance/wasmtime/blob/main/LICENSE", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official Wasmtime docs describe Wasmtime as a standalone runtime for WebAssembly, WASI, and the Component Model by the Bytecode Alliance.", "source_url": "https://docs.wasmtime.dev/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 51.0.1 confirmed via Official Wasmtime GitHub releases include v51.0.1 (highest version series). See caveats re same-day backport releases. (accessed 2026-12-12).", "source_url": "https://github.com/bytecodealliance/wasmtime/releases", "source_tier": "tier1_official_primary", "version_scope": "51.0.1", "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official bytecodealliance/wasmtime releases page publishes the release history used for tracked majors."
    source_url: "https://github.com/bytecodealliance/wasmtime/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official bytecodealliance/wasmtime releases page lists versioned releases."
    source_url: "https://github.com/bytecodealliance/wasmtime/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Wasmer documentation describes Wasmer as an ecosystem based on WebAssembly for running applications in the browser, embedded in a programming language, or standalone on the server."
    source_url: "https://docs.wasmer.io/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official WasmEdge documentation describes running WebAssembly from the CLI, embedding it with C, Rust, Go or C++ SDKs, or using it with containers and Kubernetes."
    source_url: "https://wasmedge.org/docs/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "The exact latest stable Wasmtime release minor version was not recorded; check wasmtime.dev/releases before pinning."
spec:
  role: "runtime"
  target_languages: ["WebAssembly"]
  install_methods: ["standalone_installer", "cargo_install", "homebrew"]
  supported_specs: ["WebAssembly core", "WASI", "Component Model"]
  native_targets: ["linux-x64", "linux-arm64", "darwin-arm64", "windows-x64"]
---

# Wasmtime

## Overview
Wasmtime is a fast, secure standalone runtime for WebAssembly modules and components, implementing the Wasm core spec, WASI previews, and the Component Model. It is embedded in proxies, plugin systems, and edge/isolate platforms, and used directly from the CLI to run `.wasm` binaries with explicitly granted directory and environment access.

## When to use
- You embed or run untrusted/sandboxed WebAssembly components, build plugin systems, or run WASI workloads with capability-based permissions.
- Plugin sandboxes, embeddable scripting in native apps, and running WASI CLI tools compiled from Rust/Go/C.

## When to avoid
- You need a full application runtime with HTTP servers and package management, which Wasmtime deliberately does not provide.
- General web application serving; pair it with a host (proxy, server) rather than expecting framework features.

## Installation and setup
Install Wasmtime with the official installer script:
```bash
curl --proto '=https' --tlsv1.2 -sSf https://wasmtime.dev/install.sh | bash
wasmtime --version
```

## Configuration and usage
Run a Wasm binary with an explicitly granted directory:
```bash
wasmtime run --dir . ./app.wasm
```

## Limitations and trade-offs
- The Component Model and WASI preview2 ecosystem is still stabilizing; APIs move between releases.
- Wasmtime provides execution, not a package manager or HTTP framework — hosts supply those layers.
- Strong sandboxing and fast startup come with a component-model ecosystem that is still maturing and a lower-level API surface.

## Security and trust
- Wasmtime's security model is capability-based: guests get only the filesystem/network access you grant.
- Never map host directories or environment secrets into a guest that does not strictly need them.

## Version notes
- Wasmtime ships frequent minor releases tracking Wasm/WASI proposal maturity; exact latest minor was not recorded (see unknowns).
- Pin a Wasmtime version when embedding, since WASI/component APIs differ across releases.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The bytecodealliance/wasmtime repository LICENSE states Wasmtime is distributed under the Apache License 2.0. | github.com/bytecodealliance/wasmtime/blob/main/LICENSE | 2026-12-11 |
| `ev-002` | Official Wasmtime docs describe Wasmtime as a standalone runtime for WebAssembly, WASI, and the Component Model by the Bytecode Alliance. | docs.wasmtime.dev/ | 2026-12-11 |

**Unknowns:** The exact latest stable Wasmtime release minor version was not recorded; check wasmtime.dev/releases before pinning.
