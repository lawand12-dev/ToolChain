---
schema_version: "2.0.0"
id: "tech:wasm-bindgen"
record_revision: 2
kind: "library"
name: "wasm-bindgen"
aliases: []
summary: "Rust library and CLI generating JavaScript bindings for WebAssembly modules for structured communication between Rust and JavaScript."
primary_category: "foundations"
subcategory: "compilers-toolchains"
tags: ["webassembly", "rust", "javascript", "open-source", "typed"]
maintainer: {name: "RustWasm community", type: "community", url: "https://rustwasm.github.io/"}
external_ids: {github_repo: "wasm-bindgen/wasm-bindgen", crates_crate: "wasm-bindgen"}
links:
  official_site: "https://rustwasm.github.io/wasm-bindgen/"
  documentation: https://docs.rs/wasm-bindgen
  repository: "https://github.com/wasm-bindgen/wasm-bindgen"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "MIT OR Apache-2.0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "Dual-licensed MIT OR Apache-2.0 open-source Rust library.", status: "verified", evidence_ids: ["ev-001"]}
platforms: ["browser", "wasm", "cross-platform"]
languages: ["Rust", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "wasm-bindgen is the standard Rust-to-JavaScript WebAssembly binding generator."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.2.130", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2018-03-06"}]}
fit:
  use_when:
    - statement: "You compile Rust to WebAssembly and need generated JavaScript bindings for types, functions, and DOM interop."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You write plain C/C++ Wasm or need a non-JavaScript host; Emscripten or a raw Wasm runtime fits better there."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Ergonomic generated Rust/JavaScript bindings versus a JavaScript-host and Rust-version coupling."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:rust", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "wasm-bindgen is a Rust library that generates bindings for Rust-compiled WebAssembly modules.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:emscripten", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Emscripten is an alternative C/C++-to-WebAssembly toolchain with its own JavaScript glue.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:webpack"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "wasm-bindgen JavaScript glue and .wasm modules are commonly bundled for browser delivery with webpack; exact loader and plugin setup is project-specific."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "Generated JavaScript loads WebAssembly in the browser; audit generated glue and Rust dependencies as web code."}
evidence:
  - {"id": "ev-001", "claim": "The wasm-bindgen/wasm-bindgen repository LICENSE-APACHE file states the project is also distributed under the MIT licence in LICENSE-MIT, dual-licensed.", "source_url": "https://github.com/wasm-bindgen/wasm-bindgen/blob/main/LICENSE-APACHE", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "wasm-bindgen documentation describes generating JavaScript bindings for Rust WebAssembly modules.", "source_url": "https://rustwasm.github.io/wasm-bindgen/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {id: "ev-003", claim: "Official wasm-bindgen/wasm-bindgen release 0.2.130 confirms latest stable version 0.2.130.", source_url: "https://github.com/wasm-bindgen/wasm-bindgen/releases/tag/0.2.130", source_tier: "tier1_official_primary", version_scope: "0.2.130", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official wasm-bindgen/wasm-bindgen repository publishes the wasm-bindgen source and links to its documentation."
    source_url: "https://github.com/wasm-bindgen/wasm-bindgen"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official wasm-bindgen/wasm-bindgen releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/wasm-bindgen/wasm-bindgen/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official webpack site describes webpack as a module bundler that bundles JavaScript application assets for delivery."
    source_url: "https://webpack.js.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "The exact latest stable wasm-bindgen 0.2.x minor was not recorded; check the crate page before pinning a version."
  - "Whether your bundler targets browser, Node, or Deno WebAssembly hosts was not recorded."
spec:
  package_ecosystem: "cargo"
  package_name: "wasm-bindgen"
  install_command: "cargo add wasm-bindgen"
  module_formats: ["wasm", "esm"]
  runtime_requirements: "Rust and a WebAssembly host such as a browser or bundler"
  tree_shakeable: null
  typescript_types: "none"
  zero_dependencies: false
---

# wasm-bindgen

## Overview
wasm-bindgen is a Rust library and CLI that generates JavaScript bindings for WebAssembly modules compiled from Rust. Annotating Rust types and functions lets the tool emit the JavaScript glue that exchanges values, calls closures, and manipulates the DOM, removing handwritten FFI. It is the standard interop layer for Rust-to-browser WebAssembly development with bundlers such as webpack and Vite.

## When to use
- You compile Rust to WebAssembly and need generated JavaScript bindings for types, functions, and DOM interop.

## When to avoid
- You write plain C/C++ Wasm or need a non-JavaScript host; Emscripten or a raw Wasm runtime fits better there.

## Installation and setup
Add wasm-bindgen to a Rust project and install the CLI matching the library version:
```bash
cargo add wasm-bindgen
cargo install wasm-bindgen-cli
```

## Configuration and usage
Export a Rust function annotated for JavaScript interop:
```rust
use wasm_bindgen::prelude::*;

#[wasm_bindgen]
pub fn greet(name: &str) -> String {
    format!("Hello, {name}!")
}
```

## Limitations and trade-offs
- Generated bindings couple the Rust library, CLI version, and JavaScript host assumptions together.
- wasm-bindgen targets JavaScript hosts; non-JS WebAssembly runtimes need separate glue.
- Ergonomic generated Rust/JavaScript bindings versus a JavaScript-host and Rust-version coupling.

## Security and trust
- Generated JavaScript loads WebAssembly in the browser; audit generated glue and Rust dependencies as web code.
- Pin the exact version you deploy and track upstream security advisories for your release line.

## Version notes
- wasm-bindgen ships 0.2.x semver releases; exact latest minor was not recorded.
- Keep the wasm-bindgen library and wasm-bindgen-cli versions identical in a project.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The wasm-bindgen/wasm-bindgen repository LICENSE-APACHE file states the project is also distributed under the MIT licence in LICENSE-MIT, dual-licensed. | github.com/wasm-bindgen/wasm-bindgen/blob/main/LICENSE-APACHE | 2026-12-11 |
| `ev-002` | wasm-bindgen documentation describes generating JavaScript bindings for Rust WebAssembly modules. | rustwasm.github.io/wasm-bindgen | 2026-12-11 |

**Unknowns:** The exact latest stable wasm-bindgen 0.2.x minor was not recorded; check the crate page before pinning a version. Whether your bundler targets browser, Node, or Deno WebAssembly hosts was not recorded.
