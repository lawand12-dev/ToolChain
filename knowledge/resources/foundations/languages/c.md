---
schema_version: "2.0.0"
id: "tech:c"
record_revision: 1
kind: "language"
name: "C"
aliases: []
summary: "Standardized imperative systems language with manual memory management, widely used for operating systems, embedded code, and language runtimes."
primary_category: "foundations"
subcategory: "languages"
tags: ["systems-programming", "compiler", "cross-platform", "open-standard"]
maintainer: {"name": "ISO/IEC JTC 1/SC 22 Working Group 14", "type": "foundation", "url": "https://www.open-std.org/jtc1/sc22/wg14/"}
links:
  official_site: "https://www.open-std.org/jtc1/sc22/wg14/"
  documentation: null
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": null, "status": "unknown", "evidence_ids": ["ev-001"]}
pricing: {"model":"open_source_free","summary":"C23 working draft is posted publicly by WG14 on open-std.org; the adopted ISO/IEC 9899 standard is sold by ISO separately.","status":"unknown","evidence_ids":["ev-002","ev-003"],"tiers":[{"name":"Free","price_usd_month":0,"summary":"WG14 working-draft PDF publicly posted on open-std.org; ISO edition sold separately."}]}
platforms: ["linux", "macos", "windows", "wasm", "cross-platform"]
languages: ["C"]
software_status:
  state: "active"
  replaced_by: null
  note: "Defined by ISO/IEC 9899; shipped via GCC, Clang, and MSVC toolchains."
verification: {"status": "partially_verified", "last_verified_at": "2026-12-11", "review_interval_days": 180}
versions: {"scheme": "unversioned", "latest_stable": null, "lts": null, "tracked_majors": []}
fit:
  use_when:
    - statement: "You need portable low-level code with direct control over memory and hardware-visible behavior for kernels, embedded targets, or runtimes."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You want compile-time memory safety or rapid application development where manual pointer management adds unacceptable defect risk."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Portable performance and minimal runtime come at the cost of undefined behavior on misuse (bounds, lifetime, aliasing)."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:rust", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "C and Rust both target systems programming; Rust adds compile-time memory-safety guarantees C lacks.", "status": "verified", "evidence_ids": ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": [], "trust_notes": null}
evidence:
  - {"id": "ev-001", "claim": "The C standard (ISO/IEC 9899) is maintained by ISO/IEC JTC 1/SC 22 Working Group 14; C is defined by a published standard rather than one vendor implementation.", "source_url": "https://www.open-std.org/jtc1/sc22/wg14/", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "GCC provides a widely used free implementation of the C compiler and related toolchain components for many platforms.", "source_url": "https://gcc.gnu.org/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"Staging draft evidence: pricing model set to open_source_free from official pricing page (source: https://www.open-std.org/jtc1/sc22/wg14/www/docs/n3220.pdf). WG14 posts the C23 working draft N3220 PDF publicly on open-std.org (fetched this session), while…","source_url":"https://www.open-std.org/jtc1/sc22/wg14/www/docs/n3220.pdf","source_tier":"tier1_official_primary","version_scope":null,"observed_at":"2026-12-14"}
unknowns:
  - "Which ISO/IEC 9899 edition a given compiler implements varies; the exact current edition weight was not recorded here."
spec:
  paradigms: ["imperative", "procedural", "systems"]
  typing_discipline: "static, weakly typed with implicit conversions"
  memory_model: "manual memory management; misuse is undefined behavior"
  execution_modes: ["ahead_of_time_native", "webassembly"]
  standard_body: "ISO/IEC JTC 1/SC 22 Working Group 14"
  package_ecosystems: ["system package managers"]
  interop_targets: ["native binaries", "C ABI", "WebAssembly"]
  edition_or_spec: "ISO/IEC 9899"
---

# C

## Overview
C is a standardized, statically typed imperative language designed around a small core, explicit memory management, and direct translation to machine code. A program consists of functions operating on pointers, structs, and arrays, compiled ahead of time to native binaries or WebAssembly. Its ABI remains the default interoperability contract for native libraries.

## When to use
- You need portable low-level code with direct control over memory and hardware-visible behavior for kernels, embedded targets, or runtimes.
- Operating systems, device drivers, embedded firmware, and the implementation layer of other language runtimes.

## When to avoid
- You want compile-time memory safety or rapid application development where manual pointer management adds unacceptable defect risk.
- New application code where a memory-safe language (Rust, Go, Swift) removes whole classes of bugs at compile time.

## Installation and setup
Install a C compiler toolchain (GCC shown; Clang is equivalent):
```bash
sudo apt update
sudo apt install -y build-essential
gcc --version
```

## Configuration and usage
A minimal C program:
```c
#include <stdio.h>

int main(void) {
    puts("Hello from C");
    return 0;
}
```

## Limitations and trade-offs
- Manual memory management makes buffer overflows, use-after-free, and data races possible unless disciplined by code review and sanitizers.
- Portability is limited by implementation-defined behavior, endianness, and ABI differences across platforms.
- Portable performance and minimal runtime come at the cost of undefined behavior on misuse (bounds, lifetime, aliasing).

## Security and trust
- Compiled C runs with the privileges of the process and has no built-in sandbox; treat inputs to parsers as untrusted.
- Build with warnings and sanitizers (for example `-Wall -Wextra -fsanitize=address,undefined`) and track compiler security fixes.

## Version notes
- C is versioned by standard editions (ISO/IEC 9899), not by a single vendor release train, so no single latest_stable is recorded.
- Check your compiler's conformance notes for the edition and feature set it actually implements.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The C standard (ISO/IEC 9899) is maintained by ISO/IEC JTC 1/SC 22 Working Group 14; C is defined by a published standard rather than one vendor implementation. | www.open-std.org/jtc1/sc22/wg14/ | 2026-12-11 |
| `ev-002` | GCC provides a widely used free implementation of the C compiler and related toolchain components for many platforms. | gcc.gnu.org/ | 2026-12-11 |

**Unknowns:** Which ISO/IEC 9899 edition a given compiler implements varies; the exact current edition weight was not recorded here.
