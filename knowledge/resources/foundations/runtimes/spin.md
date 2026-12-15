---
schema_version: "2.0.0"
id: "tech:spin"
record_revision: 2
kind: "runtime_toolchain"
name: "Spin"
aliases: []
summary: "Open-source framework from Fermyon for building and running serverless WebAssembly applications and microservices with the Spin runtime and SDKs."
primary_category: "foundations"
subcategory: "runtimes"
tags: ["open-source", "runtime", "webassembly", "serverless", "edge-compatible", "rust"]
maintainer: {"name": "Fermyon", "type": "company", "url": "https://www.fermyon.com"}
external_ids: {"github_repo": "fermyon/spin"}
links:
  official_site: "https://spin.fermyon.com"
  documentation: "https://developer.fermyon.com/spin/v3/documentation"
  repository: "https://github.com/fermyon/spin"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "Apache-2.0", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "Apache-2.0 licensed open-source framework.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "wasm", "edge", "cross-platform"]
languages: ["WebAssembly"]
software_status:
  state: "active"
  replaced_by: null
  note: "Built on Wasmtime; SDKs for Rust, Go, JavaScript/TypeScript, Python, and managed Fermyon Cloud hosting."
verification: {"status": "partially_verified", "last_verified_at": '2026-12-15', "review_interval_days": 180}
versions: {"scheme":"semver","latest_stable":"4.3.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2022-03-31"},{"major":"1","status":"eol","released_at":"2023-03-21","snapshot_path":"knowledge/versions/tech-spin/1.md","migration_url":"https://api.github.com/repos/fermyon/spin/releases?per_page=100&page=1"},{"major":"2","status":"unknown","released_at":"2023-11-03"},{"major":"3","status":"unknown","released_at":"2024-11-08"},{"major":"4","status":"current","released_at":"2026-04-20"}]}
fit:
  use_when:
    - statement: "You build small HTTP/event-driven microservices as WebAssembly components and want instant scaling, strong isolation, and local `spin up` parity with cloud."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need long-lived stateful servers, arbitrary native dependencies, or a full Kubernetes platform rather than component microservices."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Lightweight sandboxed microservices versus WebAssembly ecosystem maturity and stateless-component constraints."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:wasmtime", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Spin is built on Wasmtime as its WebAssembly execution engine.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:rust"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Write Spin components with the Rust SDK and language guide linked from the official README."
    status: "verified"
    evidence_ids: ["ev-006"]
  - target_id: "tech:go"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Go/TinyGo SDK support exists for Spin components, with per-feature support varying in the README table."
    status: "conditional"
    evidence_ids: ["ev-007"]
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write", "network_outbound"], "trust_notes": "Spin components run sandboxed with declared capabilities only; audit component dependencies and secrets granted via variables/stores."}
evidence:
  - {"id": "ev-001", "claim": "The fermyon/spin repository LICENSE states Spin is distributed under the Apache License 2.0.", "source_url": "https://github.com/fermyon/spin/blob/main/LICENSE", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official Spin documentation describes Spin as a framework for developing and running serverless applications with WebAssembly.", "source_url": "https://developer.fermyon.com/spin/v3/documentation", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 4.3.1 confirmed via GitHub releases/latest redirects to tag v4.3.1 (official repo renamed fermyon/spin -> spinframework/spin). (accessed 2026-12-12).", "source_url": "https://github.com/spinframework/spin/releases/tag/v4.3.1", "source_tier": "tier1_official_primary", "version_scope": "4.3.1", "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official spinframework/spin releases page (repository renamed from fermyon/spin) publishes the 4.x release history used for tracked majors."
    source_url: "https://github.com/spinframework/spin/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official spinframework/spin releases page lists versioned releases with publication dates."
    source_url: "https://github.com/spinframework/spin/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Spin README links language guides for Rust, JavaScript, Python, and Go components and its feature table lists Rust SDK support."
    source_url: "https://raw.githubusercontent.com/spinframework/spin/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Spin README feature table lists Tiny Go SDK support and links the Go language guide for Spin components."
    source_url: "https://raw.githubusercontent.com/spinframework/spin/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "The exact latest stable Spin release minor was not recorded; check spin.fermyon.com/releases before pinning an SDK or runtime version."
spec:
  role: "runtime"
  target_languages: ["WebAssembly", "Rust", "Go", "JavaScript", "Python"]
  install_methods: ["standalone_installer", "homebrew", "cargo_install"]
  supported_specs: ["WASI", "WebAssembly Component Model", "Spin HTTP/event triggers"]
  native_targets: ["linux-x64", "linux-arm64", "darwin-arm64", "windows-x64"]
---

# Spin

## Overview
Spin is Fermyon's open-source framework for WebAssembly microservices: you write a component in Rust, Go, JavaScript, Python, or others, declare triggers and permissions in `spin.toml`, and run it locally with `spin up` or deploy it to Fermyon Cloud. Spin runs on Wasmtime, giving each service strong isolation, tiny cold starts, and capability-based access to HTTP, key-value, SQL, and queues.

## When to use
- You build small HTTP/event-driven microservices as WebAssembly components and want instant scaling, strong isolation, and local `spin up` parity with cloud.
- Stateless HTTP APIs, webhook handlers, and edge microservices that scale to zero.

## When to avoid
- You need long-lived stateful servers, arbitrary native dependencies, or a full Kubernetes platform rather than component microservices.
- Workloads needing native C libraries or persistent in-process state across requests.

## Installation and setup
Install Spin with the official installer script:
```bash
curl -fsSL https://fermyon.dev/spin-install.sh | bash
spin --version
```

## Configuration and usage
Scaffold, build, and run a Rust HTTP service:
```bash
spin new http-rust hello
cd hello
spin build
spin up
```

## Limitations and trade-offs
- Components are stateless by design; persistence goes through Spin's key-value/SQL variables, not in-memory state.
- The WebAssembly component ecosystem (SDKs, observability) is younger than container platforms.
- Lightweight sandboxed microservices versus WebAssembly ecosystem maturity and stateless-component constraints.

## Security and trust
- Declare only the capabilities each component needs in `spin.toml`; components cannot exceed granted permissions.
- Supply secrets via Spin variables/secret stores, never baked into components or committed `spin.toml` values.

## Version notes
- Spin follows semver with frequent minors; the exact latest stable minor was not recorded (see unknowns).
- Pin Spin SDK and runtime versions together: component ABI changes between Spin majors require coordinated upgrades.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The fermyon/spin repository LICENSE states Spin is distributed under the Apache License 2.0. | github.com/fermyon/spin/blob/main/LICENSE | 2026-12-11 |
| `ev-002` | Official Spin documentation describes Spin as a framework for developing and running serverless applications with WebAssembly. | developer.fermyon.com/spin/v3/documentation | 2026-12-11 |

**Unknowns:** The exact latest stable Spin release minor was not recorded; check spin.fermyon.com/releases before pinning an SDK or runtime version.
