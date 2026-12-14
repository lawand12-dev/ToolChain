---
schema_version: "2.0.0"
id: "tech:javascriptcore"
record_revision: 1
kind: "runtime_toolchain"
name: "JavaScriptCore"
aliases: ["JSC"]
summary: "WebKit JavaScript engine behind Safari, running ECMAScript through an interpreter and tiered JIT pipeline from LLInt to FTL."
primary_category: "foundations"
subcategory: "runtimes"
tags: [javascript, runtime, performance, cross-platform, open-source]
maintainer: {"name": "WebKit Project", "type": "community", "url": "https://webkit.org/"}
links:
  official_site: "https://webkit.org/"
  documentation: "https://docs.webkit.org/Deep%20Dive/JSC/JavaScriptCore.html"
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "LGPL-2.0-or-later", "status": "unknown", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "WebKit files carry per-file licences (LGPL/BSD mixtures); no single SPDX identifier is recorded for JavaScriptCore.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: [linux, macos, windows, ios, cross-platform]
languages: ["JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Ships as part of WebKit and Safari; the repository link is null because the engine lives in the shared WebKit tree."
verification: {status: partially_verified, last_verified_at: '2026-12-11', review_interval_days: 180}
versions: {scheme: rolling, latest_stable: null, lts: null, tracked_majors: []}
fit:
  use_when:
    - statement: "You embed or debug the Safari/WebKit engine, or ship on Apple platforms where JavaScriptCore is the system engine."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a standalone cross-platform runtime with package management; Node.js, Deno, or Bun provide that layer."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Deep Apple-platform optimisation and tiered JITs versus a shared WebKit tree and host-provided runtime services."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:v8", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "V8 and JavaScriptCore are the two major browser engines, in Chrome/Node and Safari/WebKit respectively.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:hermes", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Hermes targets mobile startup and size in the React Native ecosystem; JavaScriptCore targets WebKit browsers.", "status": "verified", "evidence_ids": ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "JavaScriptCore executes web content; browsers sandbox it, and embedders must sandbox untrusted scripts and ship WebKit fixes."}
evidence:
  - {"id": "ev-001", "claim": "WebKit documentation states JavaScriptCore source resides in the WebKit source tree under Source/JavaScriptCore, and WebKit files carry differing per-file licences.", "source_url": "https://docs.webkit.org/Deep%20Dive/JSC/JavaScriptCore.html", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "WebKit documentation describes JavaScriptCore as WebKit built-in ECMAScript engine composed of LLInt interpreter, baseline JIT, DFG, and FTL optimizing JIT.", "source_url": "https://docs.webkit.org/Deep%20Dive/JSC/JavaScriptCore.html", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Official pricing page states: WebKit licensing page states WebKit is open source software with portions licensed under the LGPL and BSD licenses (JavaScriptCore ships as part of WebKit), per official WebKit page. (accessed 2026-12-12).", "source_url": "https://webkit.org/licensing/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:javascriptcore: license.spdx (source: https://raw.githubusercontent.com/WebKit/WebKit/main/Source/JavaScriptCore/runtime/JSObject.cpp).'
    source_url: https://raw.githubusercontent.com/WebKit/WebKit/main/Source/JavaScriptCore/runtime/JSObject.cpp
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "No single SPDX identifier was recorded: JavaScriptCore inherits per-file WebKit licences (LGPL/BSD mixtures)."
  - "The repository field is null because JavaScriptCore lives in the shared WebKit tree, not a standalone repo."
  - "No standalone latest_stable is recorded; versions track WebKit releases."
spec:
  role: "runtime"
  target_languages: ["JavaScript"]
  install_methods: ["embedded_via_host", "webkit_source_build", "system_package"]
  supported_specs: ["ECMAScript (ECMA-262)"]
  native_targets: ["darwin-arm64", "ios-arm64", "linux-x64", "windows-x64"]
---

# JavaScriptCore

## Overview
JavaScriptCore (JSC) is the built-in JavaScript engine of WebKit, implementing ECMAScript as specified by ECMA-262. Its pipeline starts with the LLInt bytecode interpreter, layers a baseline JIT, then the DFG and FTL optimising JITs for hot code. It powers Safari and Apple platform web views, and source lives inside the shared WebKit tree under Source/JavaScriptCore.

## When to use
- You embed or debug the Safari/WebKit engine, or ship on Apple platforms where JavaScriptCore is the system engine.
- Safari/WebKit embedding, Apple-platform web views, and engine debugging inside the WebKit tree.

## When to avoid
- You need a standalone cross-platform runtime with package management; Node.js, Deno, or Bun provide that layer.
- Portable server runtimes or embedding needs better served by V8, SpiderMonkey, or a full runtime like Node.js.

## Installation and setup
Build the bundled jsc shell from the WebKit tree (abbreviated; platform prerequisites apply):
```bash
git clone https://github.com/WebKit/WebKit
cd WebKit
Tools/Scripts/build-jsc --release
```

## Configuration and usage
Run JavaScript in the jsc shell, which exposes print():
```javascript
print("Hello from JavaScriptCore");
print(6 * 7);
```

## Limitations and trade-offs
- Operating-system services (filesystem, network) come from the host, not the engine.
- Building WebKit from source is a large checkout and build compared with standalone engines.
- Deep Apple-platform optimisation and tiered JITs versus a shared WebKit tree and host-provided runtime services.

## Security and trust
- JSC runs with WebKit sandbox privileges in browsers; embedders must sandbox untrusted scripts.
- Track WebKit security releases and ship them promptly in embedded hosts.

## Version notes
- JavaScriptCore versions roll with WebKit releases; no single latest_stable is recorded.
- Pin the WebKit revision for reproducible engine behaviour.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | WebKit documentation states JavaScriptCore source resides in the WebKit source tree under Source/JavaScriptCore, and WebKit files carry differing per-file licences. | docs.webkit.org/Deep%20Dive/JSC/JavaScriptCore.html | 2026-12-11 |
| `ev-002` | WebKit documentation describes JavaScriptCore as WebKit built-in ECMAScript engine composed of LLInt interpreter, baseline JIT, DFG, and FTL optimizing JIT. | docs.webkit.org/Deep%20Dive/JSC/JavaScriptCore.html | 2026-12-11 |

**Unknowns:** No single SPDX identifier was recorded: JavaScriptCore inherits per-file WebKit licences (LGPL/BSD mixtures). The repository field is null because JavaScriptCore lives in the shared WebKit tree, not a standalone repo. No standalone latest_stable is recorded; versions track WebKit releases.
