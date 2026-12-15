---
schema_version: "2.0.0"
id: "tech:nim"
record_revision: 2
kind: "language"
name: "Nim"
aliases: []
summary: "Compiled systems language transpiling to C with Python-like syntax, compile-time metaprogramming, and flexible memory models from ARC to manual."
primary_category: "foundations"
subcategory: "languages"
tags: ["open-source", "memory-safe", "systems-programming", "compiler", "cross-platform"]
maintainer: {"name": "Nim Team", "type": "community", "url": "https://nim-lang.org"}
external_ids: {"github_repo": "nim-lang/Nim"}
links:
  official_site: "https://nim-lang.org"
  documentation: "https://nim-lang.org/documentation.html"
  repository: "https://github.com/nim-lang/Nim"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "MIT", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "MIT-licensed open-source language and compiler.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Nim"]
software_status:
  state: "active"
  replaced_by: null
  note: "Compiles to C/C++/JavaScript/ObjC; ARC/ORC memory models give deterministic cleanup without a GC pause."
verification: {"status": "partially_verified", "last_verified_at": "2026-12-15", "review_interval_days": 180}
versions: {"scheme": "semver", "latest_stable": "2.4.2", "lts": null, "tracked_majors": [{"major": "2", "status": "current", "released_at": null}]}
fit:
  use_when:
    - statement: "You want a fast native systems tool or CLI with Python-like syntax, compile-time macros, and no mandatory garbage collector."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a huge hiring pool, mobile/GUI ecosystems, or corporate support contracts that only mainstream languages provide."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Productivity and native speed versus a smaller ecosystem, hiring pool, and library coverage than Rust/Go."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:rust", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both target fast native systems code; Rust enforces ownership at compile time while Nim offers ARC/manual models and macros with C output.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:zig", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Zig also targets manual-memory systems programming with a C interop story and a simpler compile-time model.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {target_id: "tech:gcc", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "Nim compiles through generated C that is built with a system C compiler such as GCC.", status: "conditional", evidence_ids: ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "Externally compiled C backend code and Nimble packages execute at build time; audit dependencies like any native toolchain."}
evidence:
  - {"id": "ev-001", "claim": "The nim-lang/Nim repository LICENSE states Nim is distributed under the MIT License.", "source_url": "https://github.com/nim-lang/Nim/blob/devel/LICENSE", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official Nim documentation describes Nim as a statically typed compiled systems programming language combining Python-like syntax with C speed.", "source_url": "https://nim-lang.org/documentation.html", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 2.4.2 confirmed via Official Nim install/download page version table first (newest) row: 2.4.2, above 2.4.0 and 2.2.14. (accessed 2026-12-12).", "source_url": "https://nim-lang.org/install.html", "source_tier": "tier1_official_primary", "version_scope": "2.4.2", "observed_at": "2026-12-12"}
unknowns:
  - "The exact latest stable Nim release was not recorded; check nim-lang.org/install.html before pinning a compiler version."
spec:
  paradigms: ["systems", "imperative", "procedural", "metaprogramming"]
  typing_discipline: "static, strong, inferred"
  memory_model: "ARC/ORC reference counting, optional GC, or manual memory"
  execution_modes: ["ahead_of_time_native", "transpiled"]
  standard_body: "Nim Project"
  package_ecosystems: ["Nimble"]
  interop_targets: ["C/C++", "JavaScript", "Objective-C"]
  edition_or_spec: "Nim 2.x"
---

# Nim

## Overview
Nim is a statically typed compiled language that transpiles to C (also C++/JavaScript/Objective-C) and is known for Python-like indentation and powerful compile-time macros and templates. Memory management is configurable per project: ARC/ORC reference counting gives deterministic cleanup, while manual models suit systems code. It is popular for CLI tools, games, and compilers written by small teams.

## When to use
- You want a fast native systems tool or CLI with Python-like syntax, compile-time macros, and no mandatory garbage collector.
- CLI utilities, game tooling, parsers, and small native services from small teams.

## When to avoid
- You need a huge hiring pool, mobile/GUI ecosystems, or corporate support contracts that only mainstream languages provide.
- Projects whose success depends on deep mainstream library ecosystems (mobile SDKs, enterprise middleware).

## Installation and setup
Install Nim with the official choosenim installer:
```bash
curl https://nim-lang.org/choosenim/init.sh -sSf | sh
nim --version
```

## Configuration and usage
A minimal program (`hello.nim`), run with `nim c -r hello.nim`:
```nim
echo "Hello from Nim"
```

## Limitations and trade-offs
- Ecosystem and hiring pool are much smaller than Rust/Go, and some platform tooling (IDEs, debuggers) lags.
- Compile-time metaprogramming is powerful but error messages in macro-heavy code can be cryptic.
- Productivity and native speed versus a smaller ecosystem, hiring pool, and library coverage than Rust/Go.

## Security and trust
- The C backend compiles generated C; treat Nimble dependencies and macros as trusted build-time code.
- Pin Nimble package versions and review macro-heavy dependencies before shipping binaries.

## Version notes
- Nim follows semver on 2.x releases; the exact latest stable release was not recorded (see unknowns).
- Pin the Nim version in CI: ARC/ORC defaults and stdlib APIs changed across 1.x to 2.x.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The nim-lang/Nim repository LICENSE states Nim is distributed under the MIT License. | github.com/nim-lang/Nim/blob/devel/LICENSE | 2026-12-11 |
| `ev-002` | Official Nim documentation describes Nim as a statically typed compiled systems programming language combining Python-like syntax with C speed. | nim-lang.org/documentation.html | 2026-12-11 |

**Unknowns:** The exact latest stable Nim release was not recorded; check nim-lang.org/install.html before pinning a compiler version.
