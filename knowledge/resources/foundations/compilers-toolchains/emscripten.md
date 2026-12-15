---
schema_version: "2.0.0"
id: "tech:emscripten"
record_revision: 2
kind: "runtime_toolchain"
name: Emscripten
aliases: []
summary: Compiler toolchain compiling C and C++ to WebAssembly and JavaScript for browsers and WASI runtimes using LLVM.
primary_category: "foundations"
subcategory: "compilers-toolchains"
tags: [open-source, webassembly, compiler, cross-platform, performance]
maintainer: {name: Emscripten Contributors, type: community, url: 'https://emscripten.org'}
external_ids: {github_repo: emscripten-core/emscripten}
links:
  official_site: https://emscripten.org
  documentation: https://emscripten.org/docs/getting_started/
  repository: https://github.com/emscripten-core/emscripten
  changelog: https://github.com/emscripten-core/emscripten/releases
  pricing: null
  security_advisories: null
license: {spdx: MIT, status: verified, evidence_ids: [ev-001]}
pricing: {model: open_source_free, summary: MIT-licensed open-source toolchain., status: verified, evidence_ids: [ev-001]}
platforms: [linux, macos, windows, wasm, browser, cross-platform]
languages: [C, C++, WebAssembly, JavaScript]
software_status:
  state: "active"
  replaced_by: null
  note: LLVM-based; output targets browsers, Node, and WASI runtimes.
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: semver, latest_stable: "7.0.5", lts: null, tracked_majors: [{major: "6", status: "unknown", released_at: "2026-06-04"}, {major: "7", status: "current", released_at: "2026-11-06"}]}
fit:
  use_when:
    - statement: You port existing C/C++ libraries or engines to the web or WASI without rewriting them in JavaScript/Rust.
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: You can write the feature natively in TypeScript/Rust; Emscripten glue and output size are pure overhead then.
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: Instant web reach for native code versus JS-glue size, startup cost, and partial libc/browser-API emulation.
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: 'tech:wasmtime', relation: works_with, source_version_range: null, target_version_range: null, conditions: Emscripten emits WebAssembly that runtimes such as Wasmtime can execute., status: verified, evidence_ids: [ev-002]}
  - {target_id: 'tech:clang', relation: works_with, source_version_range: null, target_version_range: null, conditions: Emscripten is built on the LLVM/Clang toolchain and links its wasm backend., status: verified, evidence_ids: [ev-002]}
  - target_id: "tech:llvm"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Emscripten compiles C and C++ to WebAssembly using LLVM."
    status: "verified"
    evidence_ids: ["ev-005"]
security: {execution_model: local_code, osv_ecosystem: null, openssf_scorecard: null, permissions_required: [filesystem_read_write, network_outbound], trust_notes: 'emcc runs local builds; exported JS glue executes in the browser, so audit MODULARIZE exports.'}
evidence:
  - {id: ev-001, claim: The emscripten-core/emscripten repository LICENSE states Emscripten is distributed under the MIT License., source_url: 'https://github.com/emscripten-core/emscripten/blob/main/LICENSE', source_tier: tier1_official_primary, version_scope: all, observed_at: '2026-12-11'}
  - {id: ev-002, claim: 'Official Emscripten documentation describes compiling C/C++ to WebAssembly and JavaScript using LLVM, runnable in browsers and other runtimes.', source_url: 'https://emscripten.org/docs/getting_started/', source_tier: tier1_official_primary, version_scope: current, observed_at: '2026-12-11'}
  - {id: "ev-003", claim: "Official emscripten-core/emscripten release 7.0.5 confirms latest stable version 7.0.5.", source_url: "https://github.com/emscripten-core/emscripten/releases/tag/7.0.5", source_tier: "tier1_official_primary", version_scope: "7.0.5", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official emscripten-core/emscripten releases page publishes the 7.x release history used for tracked majors."
    source_url: "https://github.com/emscripten-core/emscripten/releases"
    source_tier: "tier1_official_primary"
    version_scope: "7.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Emscripten repository README states Emscripten compiles C and C++ to WebAssembly using LLVM and Binaryen."
    source_url: "https://github.com/emscripten-core/emscripten"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - The exact latest stable Emscripten minor was not recorded; pin an emsdk version explicitly before CI builds.
spec:
  role: compiler
  target_languages: [C, C++]
  install_methods: [emsdk]
  supported_specs: [WebAssembly, JavaScript, WASI]
  native_targets: [wasm32, wasm64, javascript]
---

# Emscripten

## Overview
Emscripten compiles C/C++ (via LLVM/Clang) to WebAssembly with a JavaScript glue layer, plus a libc and browser-API shims (SDL, OpenGL/WebGL, pthreads). It ports engines and libraries — games, codecs, SQLite — to browsers, Node, and WASI runtimes without rewrites. emsdk manages the pinned toolchain.

## When to use
- You port existing C/C++ libraries or engines to the web or WASI without rewriting them in JavaScript/Rust.
- Shipping existing C/C++ libraries and game engines to the web, or producing Wasm builds for Wasmtime/WASI hosts.

## When to avoid
- You can write the feature natively in TypeScript/Rust; Emscripten glue and output size are pure overhead then.
- Small features you could write directly in TypeScript/Rust without a wasm binary and JS glue.

## Installation and setup
Install emsdk (the official SDK manager):
```bash
git clone https://github.com/emscripten-core/emsdk.git
cd emsdk && ./emsdk install latest && ./emsdk activate latest
source ./emsdk_env.sh
```

## Configuration and usage
Compile a C program to HTML/JS/Wasm:
```c
#include <stdio.h>
int main(void) { printf("Hello from Emscripten\n"); return 0; }
```

## Limitations and trade-offs
- Output carries JS glue and runtime overhead; size-sensitive embeds feel it.
- Some POSIX/threading/browser behaviours are emulated, not native.
- Instant web reach for native code versus JS-glue size, startup cost, and partial libc/browser-API emulation.

## Security and trust
- Audit exported functions (`EXPORTED_FUNCTIONS`) — they become callable from any web page.
- Pin emsdk versions; toolchain upgrades can change ABI and glue behaviour.

## Version notes
- Emscripten follows semver-style releases; exact latest minor was not recorded.
- Activate the exact emsdk version in CI (`emsdk install 3.1.x`) for reproducibility.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The emscripten-core/emscripten repository LICENSE states Emscripten is distributed under the MIT License. | github.com/emscripten-core/emscripten/blob/main/LICENSE | 2026-12-11 |
| `ev-002` | Official Emscripten documentation describes compiling C/C++ to WebAssembly and JavaScript using LLVM, runnable in browsers and other runtimes. | emscripten.org/docs/getting_started/ | 2026-12-11 |

**Unknowns:** The exact latest stable Emscripten minor was not recorded; pin an emsdk version explicitly before CI builds.
