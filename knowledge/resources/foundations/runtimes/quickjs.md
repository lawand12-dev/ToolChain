---
schema_version: "2.0.0"
id: "tech:quickjs"
record_revision: 2
kind: "runtime_toolchain"
name: QuickJS
aliases: []
summary: Small embeddable ECMAScript engine with WebAssembly support, designed for easy C embedding with a tiny footprint.
primary_category: "foundations"
subcategory: "runtimes"
tags: [open-source, javascript, webassembly, runtime, embedded, cross-platform]
maintainer: {name: Fabrice Bellard, type: individual, url: 'https://bellard.org'}
external_ids: {github_repo: bellard/quickjs}
links:
  official_site: https://bellard.org/quickjs/
  documentation: https://bellard.org/quickjs/quickjs.html
  repository: https://github.com/bellard/quickjs
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: MIT, status: verified, evidence_ids: [ev-001]}
pricing: {model: open_source_free, summary: MIT-licensed open-source engine., status: verified, evidence_ids: [ev-001]}
platforms: [linux, macos, windows, wasm, cross-platform]
languages: [JavaScript]
software_status:
  state: "active"
  replaced_by: null
  note: Single-author project by Fabrice Bellard; releases are date-stamped snapshots.
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: date_based, latest_stable: "2026-06-04", lts: null, tracked_majors: [{major: "2026", status: "current", released_at: null}]}
fit:
  use_when:
    - statement: You embed JavaScript/Wasm in a C application and want a tiny, dependency-free engine (qjs/quickjs-libc).
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: You need full browser APIs (DOM, fetch stacks) or the fastest possible JIT on server workloads.
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: Tiny embeddable footprint and simple C API versus incomplete web-platform surface and single-maintainer risk.
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:duktape"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "QuickJS and Duktape are both embeddable JavaScript engines for C hosts; QuickJS also supports WebAssembly while Duktape focuses on a small ECMAScript footprint."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - {target_id: 'tech:hermes', relation: alternative_to, source_version_range: null, target_version_range: null, conditions: 'QuickJS and Hermes are both embeddable JS engines; QuickJS targets tiny C embeds, Hermes mobile apps.', status: verified, evidence_ids: [ev-002]}
  - {target_id: 'tech:wasmtime', relation: alternative_to, source_version_range: null, target_version_range: null, conditions: 'Both embed sandboxed code in native hosts; QuickJS runs JavaScript, Wasmtime runs WebAssembly components.', status: verified, evidence_ids: [ev-002]}
security: {execution_model: local_code, osv_ecosystem: null, openssf_scorecard: null, permissions_required: [filesystem_read_write], trust_notes: quickjs-libc exposes host files when enabled; disable libc extensions for untrusted scripts.}
evidence:
  - {id: ev-001, claim: The bellard/quickjs repository LICENSE states QuickJS is distributed under the MIT License., source_url: 'https://github.com/bellard/quickjs/blob/master/LICENSE', source_tier: tier1_official_primary, version_scope: all, observed_at: '2026-12-11'}
  - {id: ev-002, claim: 'bellard.org documents QuickJS as a small, embeddable ECMAScript engine implementing ES2020+ with optional WebAssembly support.', source_url: 'https://bellard.org/quickjs/quickjs.html', source_tier: tier1_official_primary, version_scope: current, observed_at: '2026-12-11'}
  - {"id": "ev-003", "claim": "Latest stable version 2026-06-04 confirmed via Official QuickJS manual first line: 'QuickJS (version 2026-06-04) is a small and embeddable Javascript engine'. (accessed 2026-12-12).", "source_url": "https://bellard.org/quickjs/quickjs.html", "source_tier": "tier1_official_primary", "version_scope": "2026-06-04", "observed_at": "2026-12-12"}
unknowns:
  - QuickJS versions are date-stamped snapshots; no latest_stable is recorded.
spec:
  role: runtime
  target_languages: [JavaScript]
  install_methods: [source_build, embedded_library]
  supported_specs: [ECMAScript ES2020+, WebAssembly (optional)]
  native_targets: [linux-x64, darwin-arm64, windows-x64]
---

# QuickJS

## Overview
QuickJS is Fabrice Bellard's small, embeddable ECMAScript engine: a single C codebase implementing modern ES (with generators, modules, and optional WebAssembly) plus the `qjs` interpreter and quickjs-libc extensions. It is designed to vendor into C projects with almost no dependencies and a tiny footprint.

## When to use
- You embed JavaScript/Wasm in a C application and want a tiny, dependency-free engine (qjs/quickjs-libc).
- Embedding scripts in native tools, games, and IoT firmware where V8/SpiderMonkey are far too large.

## When to avoid
- You need full browser APIs (DOM, fetch stacks) or the fastest possible JIT on server workloads.
- Workloads needing DOM/browser APIs, top-tier JIT throughput, or multi-vendor long-term support.

## Installation and setup
Clone and build with make:
```bash
git clone https://github.com/bellard/quickjs.git
cd quickjs && make -j"$(nproc)"
./qjs --version
```

## Configuration and usage
Run a script with qjs:
```javascript
console.log("Hello from QuickJS");
console.log([1, 2, 3].map((x) => x * x));
```

## Limitations and trade-offs
- No DOM/window APIs out of the box; hosts supply any platform surface themselves.
- Single-maintainer project: roadmap and support depend on one author.
- Tiny embeddable footprint and simple C API versus incomplete web-platform surface and single-maintainer risk.

## Security and trust
- quickjs-libc grants filesystem/process access; omit it when running untrusted code.
- Review any std extension you enable; the core engine alone is the sandbox boundary.

## Version notes
- Releases are date-stamped snapshots (e.g. 2024-01-13); no latest_stable is recorded.
- Vendor a specific snapshot and re-run your script tests before upgrading.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The bellard/quickjs repository LICENSE states QuickJS is distributed under the MIT License. | github.com/bellard/quickjs/blob/master/LICENSE | 2026-12-11 |
| `ev-002` | bellard.org documents QuickJS as a small, embeddable ECMAScript engine implementing ES2020+ with optional WebAssembly support. | bellard.org/quickjs/quickjs.html | 2026-12-11 |

**Unknowns:** QuickJS versions are date-stamped snapshots; no latest_stable is recorded.
