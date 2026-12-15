---
schema_version: "2.0.0"
id: "tech:duktape"
record_revision: 2
kind: "runtime_toolchain"
name: "Duktape"
aliases: []
summary: "Embeddable ECMAScript engine written in C for constrained environments where a full browser engine is too large."
primary_category: "foundations"
subcategory: "runtimes"
tags: [javascript, runtime, embedded, cross-platform, open-source]
maintainer: {"name": "Sami Vaarala", "type": "individual", "url": "https://duktape.org/"}
external_ids: {"github_repo": "svaarala/duktape"}
links:
  official_site: "https://duktape.org/"
  documentation: "https://duktape.org/guide.html"
  repository: "https://github.com/svaarala/duktape"
  changelog: "https://github.com/svaarala/duktape/releases"
  pricing: null
  security_advisories: null
license: {"spdx": "MIT", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "MIT-licensed open-source embeddable engine.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: [linux, macos, windows, cross-platform]
languages: ["JavaScript"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "Mature 2.x line targeting ECMAScript E5/E5.1 with partial newer features; development is slow."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2.7.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2014-10-17"},{"major":"1","status":"unknown","released_at":"2014-10-26"},{"major":"2","status":"current","released_at":"2017-01-02"}]}
fit:
  use_when:
    - statement: "You embed a small portable JavaScript engine in a C/C++ product or constrained device where V8 is too heavy."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need cutting-edge ES performance or a full application runtime; use V8/Node.js or Deno/Bun instead."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Tiny portable C footprint and easy embedding versus partial modern ECMAScript and slower execution than V8."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:v8", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "V8 is the full-speed browser/server engine; Duktape trades speed for embeddability and size.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:quickjs", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "QuickJS is another small embeddable engine with broader modern ECMAScript support.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:lua"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are embeddable engines embedded in host applications; Duktape is an ECMAScript engine while Lua is a general embeddable scripting language."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "Local tooling runs with user privileges; audit third-party inputs before building or executing them."}
evidence:
  - {"id": "ev-001", "claim": "The svaarala/duktape repository LICENSE.txt states Duktape is distributed under the MIT license.", "source_url": "https://github.com/svaarala/duktape/blob/master/LICENSE.txt", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The Duktape repository describes Duktape as embeddable, portable, and compact, ECMAScript E5/E5.1 compliant with partial ES2015+ support.", "source_url": "https://github.com/svaarala/duktape", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {id: "ev-003", claim: "Official svaarala/duktape release v2.7.0 confirms latest stable version 2.7.0.", source_url: "https://github.com/svaarala/duktape/releases/tag/v2.7.0", source_tier: "tier1_official_primary", version_scope: "2.7.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official svaarala/duktape releases page publishes the 2.x release history used for tracked majors."
    source_url: "https://github.com/svaarala/duktape/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official svaarala/duktape releases page lists versioned Duktape releases used for tracked majors."
    source_url: "https://github.com/svaarala/duktape/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Lua site describes Lua as a powerful, efficient, lightweight, embeddable scripting language."
    source_url: "https://www.lua.org/about.html"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "The exact latest stable Duktape 2.x minor was not recorded; check duktape.org before pinning."
  - "Which modern ECMAScript features your workload needs beyond E5/E5.1 was not recorded."
spec:
  role: "runtime"
  target_languages: ["JavaScript"]
  install_methods: ["source_build_amalgamation", "git_clone"]
  supported_specs: ["ECMAScript E5/E5.1", "partial ES2015+"]
  native_targets: ["linux-x64", "darwin-arm64", "windows-x64", "embedded-c"]
---

# Duktape

## Overview
Duktape is a small ECMAScript engine written in portable C, designed to embed into constrained applications and devices. It implements E5/E5.1 fully with selected newer features, a built-in debugger, Unicode support, and combined reference-counting plus mark-and-sweep garbage collection. You ship the amalgamation sources inside your own build rather than linking a large engine library.

## When to use
- You embed a small portable JavaScript engine in a C/C++ product or constrained device where V8 is too heavy.
- Embedding scripting in C/C++ products, appliances, and testers where a few hundred kilobytes matter.

## When to avoid
- You need cutting-edge ES performance or a full application runtime; use V8/Node.js or Deno/Bun instead.
- Server/browser workloads needing peak JIT speed or complete modern JavaScript and WebAssembly.

## Installation and setup
Build the duk command-line tool from the amalgamation (configure generates duktape.c/h):
```bash
git clone https://github.com/svaarala/duktape
cd duktape
python3 tools/configure.py -o build
gcc -O2 -o duk build/duktape.c examples/cmdline/duk.c -lm -Ibuild
./duk -e 'print("Hello from Duktape")'
```

## Configuration and usage
Embed Duktape from C and evaluate a script:
```c
#include <stdio.h>
#include "duktape.h"

int main(void) {
    duk_context *ctx = duk_create_heap_default();
    duk_eval_string(ctx, "1 + 2");
    printf("%ld\n", (long)duk_get_int(ctx, -1));
    duk_destroy_heap(ctx);
    return 0;
}
```

## Limitations and trade-offs
- Partial ES2015+ coverage means modern syntax must be checked against the compatibility notes.
- Execution is interpreted/JIT-less compared with V8, so compute-heavy scripts run slower.
- Tiny portable C footprint and easy embedding versus partial modern ECMAScript and slower execution than V8.

## Security and trust
- Embedded JavaScript runs with host privileges; sandbox untrusted scripts and expose no host objects accidentally.
- Pin the amalgamation version and rebuild when upstream fixes engine bugs.

## Version notes
- Duktape 2.x is a maintenance line; exact latest minor was not recorded.
- Generate the amalgamation with the configure step for your pinned release rather than mixing versions.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The svaarala/duktape repository LICENSE.txt states Duktape is distributed under the MIT license. | github.com/svaarala/duktape/blob/master/LICENSE.txt | 2026-12-11 |
| `ev-002` | The Duktape repository describes Duktape as embeddable, portable, and compact, ECMAScript E5/E5.1 compliant with partial ES2015+ support. | github.com/svaarala/duktape | 2026-12-11 |

**Unknowns:** The exact latest stable Duktape 2.x minor was not recorded; check duktape.org before pinning. Which modern ECMAScript features your workload needs beyond E5/E5.1 was not recorded.
