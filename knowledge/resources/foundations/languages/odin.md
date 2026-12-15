---
schema_version: "2.0.0"
id: "tech:odin"
record_revision: 2
kind: "language"
name: "Odin"
aliases: []
summary: "Systems programming language with explicit manual memory management, compile-time execution, and C interop, targeting performance-critical native code."
primary_category: "foundations"
subcategory: "languages"
tags: ["systems-programming", "compiler", "open-source", "typed", "cross-platform"]
maintainer: {"name": "Odin community", "type": "community", "url": "https://odin-lang.org/"}
external_ids: {"github_repo": "odin-lang/Odin"}
links:
  official_site: "https://odin-lang.org/"
  documentation: "https://odin-lang.org/docs/overview/"
  repository: "https://github.com/odin-lang/Odin"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "BSD-3-Clause", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "BSD-3-Clause licensed open-source compiler and language.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Odin"]
software_status:
  state: "active"
  replaced_by: null
  note: "Odin is under active community development with frequent releases."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme": "semver", "latest_stable": "dev-2026-12", "lts": null, "tracked_majors": [{major: "0", status: "current", released_at: "2016-12-09"}]}
fit:
  use_when:
    - statement: "You write performance-critical native systems code and want explicit memory control with a modern, simple syntax."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need host-language memory safety guarantees or a mature package ecosystem; Rust or C++ reach there faster."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Explicit low-level control and simplicity versus a young ecosystem and no borrow-checker safety net."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:c", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both target low-level systems code; Odin adds modern typing, compile-time execution, and explicit memory features.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:rust", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Rust and Odin both target systems programming; Rust enforces ownership safety, Odin favours explicit manual control.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:llvm"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "The Odin compiler uses LLVM as its main backend to translate code to platform specific code."
    status: "verified"
    evidence_ids: ["ev-005"]
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "The compiler and build tools execute local code; review third-party packages before adding them to a build."}
evidence:
  - {"id": "ev-001", "claim": "The odin-lang/Odin repository LICENSE states the Odin compiler is distributed under the BSD 3-Clause license.", "source_url": "https://github.com/odin-lang/Odin", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Odin documentation presents Odin as a systems programming language with explicit memory management and compile-time features.", "source_url": "https://odin-lang.org/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version dev-2026-12 confirmed via GitHub releases/latest redirects to tag dev-2026-12 in official odin-lang/Odin repo. (accessed 2026-12-12).", "source_url": "https://github.com/odin-lang/Odin/releases/tag/dev-2026-12", "source_tier": "tier1_official_primary", "version_scope": "dev-2026-12", "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official odin-lang/Odin releases page publishes the versioned release history used for tracked majors."
    source_url: "https://github.com/odin-lang/Odin/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Odin FAQ states the current backend uses LLVM to translate code to platform specific code, and that Odin supports LLVM as its main backend."
    source_url: "https://odin-lang.org/docs/faq/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "The exact latest stable Odin release was not recorded; check odin-lang.org before pinning a compiler."
  - "Which platform targets your deployment needs beyond the host OS was not recorded."
spec:
  paradigms: ["procedural", "imperative"]
  typing_discipline: "static, strong"
  memory_model: "Manual memory management with defer, arenas, and optional tracking; no garbage collector"
  execution_modes: ["compiled"]
  standard_body: null
  package_ecosystems: ["Odin packages"]
  interop_targets: ["C", "LLVM"]
  edition_or_spec: null
---

# Odin

## Overview
Odin is a systems programming language designed for performance-critical native code: explicit manual memory management, no hidden allocations, compile-time execution, and direct interop with C. It drops operator overloading and object-oriented inheritance in favour of a small, readable core with packages, defer, and vendor/`core` libraries shipped with the compiler. Odin is popular for game engines, audio, and low-level tools.

## When to use
- You write performance-critical native systems code and want explicit memory control with a modern, simple syntax.
- Performance-critical native code, game engines, and tools where explicit memory control is wanted.

## When to avoid
- You need host-language memory safety guarantees or a mature package ecosystem; Rust or C++ reach there faster.
- Projects needing compiler-enforced memory safety, huge package ecosystems, or managed runtimes.

## Installation and setup
Install Odin from your distribution or release archive, then check the compiler:
```bash
sudo apt install -y odin
odin version
```

## Configuration and usage
A minimal Odin program (`main.odin`):
```odin
package main

import "core:fmt"

main :: proc() {
    fmt.println("Hello from Odin")
}
```

## Limitations and trade-offs
- Manual memory management means use-after-free and leaks are your responsibility, unlike Rust's ownership checks.
- The ecosystem and hiring pool are small, and some libraries exist only as vendor bindings.
- Explicit low-level control and simplicity versus a young ecosystem and no borrow-checker safety net.

## Security and trust
- Native bugs (buffer handling, FFI calls) run unsandboxed; fuzz parsers and validate inputs from untrusted data.
- Pin the exact Odin compiler version, since the pre-1.0 language still evolves between releases.

## Version notes
- Odin versions advance quickly and the language is still pre-1.0 in spirit; exact latest release was not recorded.
- Breaking changes land between releases more often than in C; budget porting time when upgrading the compiler.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The odin-lang/Odin repository LICENSE states the Odin compiler is distributed under the BSD 3-Clause license. | github.com/odin-lang/Odin | 2026-12-11 |
| `ev-002` | Odin documentation presents Odin as a systems programming language with explicit memory management and compile-time features. | odin-lang.org/ | 2026-12-11 |

**Unknowns:** The exact latest stable Odin release was not recorded; check odin-lang.org before pinning a compiler. Which platform targets your deployment needs beyond the host OS was not recorded.
