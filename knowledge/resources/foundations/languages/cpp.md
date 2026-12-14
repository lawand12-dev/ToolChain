---
schema_version: "2.0.0"
id: "tech:cpp"
record_revision: 1
kind: "language"
name: "C++"
aliases: ["cpp"]
summary: "Standardized systems language extending C with classes, templates, and RAII for zero-overhead abstraction over manual memory management."
primary_category: "foundations"
subcategory: "languages"
tags: ["systems-programming", "compiler", "cross-platform", "open-standard"]
maintainer: {"name": "ISO/IEC JTC 1/SC 22 Working Group 21", "type": "foundation", "url": "https://www.open-std.org/jtc1/sc22/wg21/"}
links:
  official_site: "https://www.open-std.org/jtc1/sc22/wg21/"
  documentation: "https://isocpp.org/"
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": null, "status": "unknown", "evidence_ids": ["ev-001"]}
pricing: {"model":"open_source_free","summary":"C++ working drafts, papers and mailings are posted publicly by WG21; the adopted ISO standard is sold by ISO separately.","status":"unknown","evidence_ids":["ev-002","ev-003"],"tiers":[{"name":"Free","price_usd_month":0,"summary":"Working drafts and WG papers publicly available from the official WG21 page."}]}
platforms: ["linux", "macos", "windows", "wasm", "cross-platform"]
languages: ["C++"]
software_status:
  state: "active"
  replaced_by: null
  note: "Defined by ISO/IEC 14882; shipped via GCC, Clang, and MSVC toolchains."
verification: {"status": "partially_verified", "last_verified_at": "2026-12-11", "review_interval_days": 180}
versions: {"scheme": "unversioned", "latest_stable": null, "lts": null, "tracked_majors": []}
fit:
  use_when:
    - statement: "You need native performance with high-level generic and object-oriented abstraction, deterministic destruction via RAII, and C ABI interop."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You want a small, uniform language surface or compile-time memory safety; C++ complexity and unsafe-by-default pointers raise defect risk."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Zero-cost abstractions and control come with long compile times, subtle undefined behavior, and a large, evolving standard surface."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:rust", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "C++ and Rust both target systems software; Rust enforces ownership and borrowing at compile time.", "status": "verified", "evidence_ids": ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": [], "trust_notes": null}
evidence:
  - {"id": "ev-001", "claim": "The C++ standard (ISO/IEC 14882) is maintained by ISO/IEC JTC 1/SC 22 Working Group 21; C++ is defined by a published standard rather than one vendor implementation.", "source_url": "https://www.open-std.org/jtc1/sc22/wg21/", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "isocpp.org, used by the C++ community around the standards committee, tracks the current C++ standard and compiler/linker support status.", "source_url": "https://isocpp.org/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"Staging draft evidence: pricing model set to open_source_free from official pricing page (source: https://www.open-std.org/jtc1/sc22/wg21/). The WG21 official page lists the working draft of the next C++ standard plus downloadable WG papers and mailings.","source_url":"https://www.open-std.org/jtc1/sc22/wg21/","source_tier":"tier1_official_primary","version_scope":null,"observed_at":"2026-12-14"}
unknowns:
  - "Compiler conformance to the newest standard edition varies by toolchain; no single latest_stable version is recorded for a standardized language."
spec:
  paradigms: ["object-oriented", "generic", "functional", "imperative", "systems"]
  typing_discipline: "static, strong, with templates and implicit conversions"
  memory_model: "manual memory management with RAII deterministic destruction"
  execution_modes: ["ahead_of_time_native", "webassembly"]
  standard_body: "ISO/IEC JTC 1/SC 22 Working Group 21"
  package_ecosystems: ["vcpkg", "Conan", "system package managers"]
  interop_targets: ["C ABI", "native binaries", "WebAssembly"]
  edition_or_spec: "ISO/IEC 14882"
---

# C++

## Overview
C++ is a standardized, statically typed language that combines C's low-level control with classes, templates, exceptions, and RAII-based resource management. Programs compile ahead of time to native binaries (or WebAssembly) with semantics intended to add no runtime cost beyond the abstractions used. It remains the dominant language for game engines, browsers, databases, and high-frequency systems.

## When to use
- You need native performance with high-level generic and object-oriented abstraction, deterministic destruction via RAII, and C ABI interop.
- Performance-critical native applications, existing C/C++ libraries, and systems needing fine-grained control over layout and lifetime.

## When to avoid
- You want a small, uniform language surface or compile-time memory safety; C++ complexity and unsafe-by-default pointers raise defect risk.
- Greenfield services where Rust or Go gives memory safety or a smaller surface area without the same complexity budget.

## Installation and setup
Install a C++ compiler toolchain (GCC shown; Clang and MSVC are equivalent roles):
```bash
sudo apt update
sudo apt install -y build-essential
g++ --version
```

## Configuration and usage
A minimal C++ program:
```cpp
#include <iostream>

int main() {
    std::cout << "Hello from C++\n";
}
```

## Limitations and trade-offs
- Undefined behavior from dangling pointers, data races, and lifetime errors is a standing risk without sanitizers and careful review.
- Long compile times and ABI/toolchain variance across GCC, Clang, and MSVC make builds heavier than smaller languages.
- Zero-cost abstractions and control come with long compile times, subtle undefined behavior, and a large, evolving standard surface.

## Security and trust
- Native C++ code runs unsandboxed with process privileges; untrusted-input parsers deserve fuzzing and sanitizer builds.
- Prefer RAII containers, `std::span` bounds discipline, and compiler hardening flags over raw arrays and owning pointers.

## Version notes
- C++ is versioned by standard editions (ISO/IEC 14882), not a single vendor train, so no single latest_stable is recorded.
- Pin the `-std=` level your compiler supports and check its conformance notes before using newer features.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The C++ standard (ISO/IEC 14882) is maintained by ISO/IEC JTC 1/SC 22 Working Group 21; C++ is defined by a published standard rather than one vendor implementation. | www.open-std.org/jtc1/sc22/wg21/ | 2026-12-11 |
| `ev-002` | isocpp.org, used by the C++ community around the standards committee, tracks the current C++ standard and compiler/linker support status. | isocpp.org/ | 2026-12-11 |

**Unknowns:** Compiler conformance to the newest standard edition varies by toolchain; no single latest_stable version is recorded for a standardized language.
