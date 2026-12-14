---
schema_version: "2.0.0"
id: "tech:spidermonkey"
record_revision: 1
kind: "runtime_toolchain"
name: SpiderMonkey
aliases: []
summary: Mozilla's JavaScript and WebAssembly engine embedding in Firefox and other hosts through the SpiderMonkey API.
primary_category: "foundations"
subcategory: "runtimes"
tags: [open-source, javascript, webassembly, runtime, performance]
maintainer: {name: Mozilla, type: foundation, url: 'https://www.mozilla.org'}
links:
  official_site: https://spidermonkey.dev
  documentation: https://firefox-source-docs.mozilla.org/js/index.html
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: MPL-2.0, status: verified, evidence_ids: [ev-001]}
pricing: {model: open_source_free, summary: MPL-2.0 licensed open-source engine., status: verified, evidence_ids: [ev-001]}
platforms: [linux, macos, windows, wasm, cross-platform]
languages: [JavaScript, WebAssembly]
software_status:
  state: "active"
  replaced_by: null
  note: Developed inside mozilla-central; shipped as the Firefox JavaScript engine.
verification: {status: partially_verified, last_verified_at: '2026-12-11', review_interval_days: 180}
versions: {scheme: rolling, latest_stable: "161.0", lts: null, tracked_majors: []}
fit:
  use_when:
    - statement: You embed a mature JavaScript/WebAssembly engine in Firefox-derived or native hosts via the SpiderMonkey API.
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: You need a small embeddable engine; QuickJS/Duktape-class engines are far lighter to vendor.
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: Battle-tested Firefox-grade JIT versus a monorepo-scale codebase and build system.
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: 'tech:hermes', relation: alternative_to, source_version_range: null, target_version_range: null, conditions: 'SpiderMonkey and Hermes are both JavaScript engines with different targets: desktop Firefox versus mobile.', status: verified, evidence_ids: [ev-002]}
security: {execution_model: local_code, osv_ecosystem: null, openssf_scorecard: null, permissions_required: [filesystem_read_write], trust_notes: Treat embedded scripts as untrusted; Firefox's sandbox model is the reference for hosting SpiderMonkey safely.}
evidence:
  - {id: ev-001, claim: 'SpiderMonkey sources in mozilla-central are distributed under the Mozilla Public License 2.0, as published by Mozilla.', source_url: 'https://www.mozilla.org/en-US/MPL/2.0/', source_tier: tier1_official_primary, version_scope: all, observed_at: '2026-12-11'}
  - {id: ev-002, claim: 'SpiderMonkey''s site describes it as Mozilla''s JavaScript engine, powering Firefox and embeddable in other products.', source_url: 'https://spidermonkey.dev/', source_tier: tier1_official_primary, version_scope: current, observed_at: '2026-12-11'}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:spidermonkey: versions.latest_stable (source: https://www.firefox.com/en-US/firefox/161.0/releasenotes/).'
    source_url: https://www.firefox.com/en-US/firefox/161.0/releasenotes/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - SpiderMonkey releases track Firefox trains inside mozilla-central; no standalone latest_stable is recorded.
spec:
  role: runtime
  target_languages: [JavaScript, WebAssembly]
  install_methods: [source_build, system_package_mozjs]
  supported_specs: [ECMAScript, WebAssembly]
  native_targets: [linux-x64, darwin-arm64, windows-x64]
---

# SpiderMonkey

## Overview
SpiderMonkey is Mozilla's JavaScript and WebAssembly engine: the JIT heart of Firefox, embeddable in other products through its C++ API (JSContext/JSRuntime). It implements ECMAScript and WebAssembly with the maturity of two decades of browser shipping. Development happens in the mozilla-central monorepo.

## When to use
- You embed a mature JavaScript/WebAssembly engine in Firefox-derived or native hosts via the SpiderMonkey API.
- Firefox and Gecko-based hosts, and native applications that need a production browser-grade JS engine.

## When to avoid
- You need a small embeddable engine; QuickJS/Duktape-class engines are far lighter to vendor.
- Tiny embedded footprints — its codebase and build are monorepo-scale; prefer QuickJS for small embeds.

## Installation and setup
Clone mozilla-central and build the `js` shell (abbreviated):
```bash
hg clone https://hg.mozilla.org/mozilla-central
cd mozilla-central/js/src
./configure && make -j"$(nproc)"
```

## Configuration and usage
The standalone `js` shell provides `print()`:
```javascript
print("Hello from SpiderMonkey");
print([1, 2, 3].map((x) => x * x));
```

## Limitations and trade-offs
- Full builds are heavyweight; only the js shell subset is practical outside Firefox CI.
- Embedding API conventions assume familiarity with Mozilla's codebase idioms.
- Battle-tested Firefox-grade JIT versus a monorepo-scale codebase and build system.

## Security and trust
- Keep the engine patched; browser engines are high-value exploit targets.
- Sandbox hosted content as Firefox does — never expose host objects to untrusted scripts.

## Version notes
- SpiderMonkey follows six-week Firefox release trains; no standalone latest_stable is recorded.
- Pin to a Firefox ESR branch when embedding for long-lived products.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | SpiderMonkey sources in mozilla-central are distributed under the Mozilla Public License 2.0, as published by Mozilla. | www.mozilla.org/en-US/MPL/2.0/ | 2026-12-11 |
| `ev-002` | SpiderMonkey's site describes it as Mozilla's JavaScript engine, powering Firefox and embeddable in other products. | spidermonkey.dev/ | 2026-12-11 |

**Unknowns:** SpiderMonkey releases track Firefox trains inside mozilla-central; no standalone latest_stable is recorded.
