---
schema_version: "2.0.0"
id: "tech:terra"
record_revision: 2
kind: "language"
name: "Terra"
aliases: []
summary: "Low-level systems language extending Lua with metaprogramming that compiles to efficient machine code via LLVM for high-performance applications."
primary_category: "foundations"
subcategory: "languages"
tags: ["open-source", "systems-programming", "compiler", "performance", "cross-platform"]
maintainer: {name: "Terra language team (Stanford)", type: "community", url: "https://terra-language.github.io/"}
external_ids: {github_repo: "terra-language/terra"}
links:
  official_site: "https://terra-language.github.io/"
  documentation: "https://terra-language.github.io/terra/"
  repository: "https://github.com/terra-language/terra"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "MIT", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "MIT-licensed open-source language implementation.", status: "verified", evidence_ids: ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Terra", "Lua", "C"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "Terra is maintained as a research-oriented language whose releases follow upstream development pace."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.2.2", lts: null, tracked_majors: [{major: "1", status: "current", released_at: null}]}
fit:
  use_when:
    - statement: "You build performance-critical libraries or DSLs inside embedded Lua and need C-like control with metaprogramming."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a mainstream production language with commercial support and a large hiring pool; C++ or Rust fit better there."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Lua metaprogramming with LLVM machine-code performance versus a small ecosystem and research-paced releases."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:lua", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Terra extends Lua and runs Terra code alongside Lua at runtime.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:llvm", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Terra compiles its low-level code to LLVM IR for native machine code.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:rust"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Terra is a low-level systems language compiled through LLVM, while Rust is a systems language with ownership-based memory safety."
    status: "conditional"
    evidence_ids: ["ev-002"]
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "Terra code compiles to native code and can call C and Lua, so treat Terra libraries as privileged native code."}
evidence:
  - {"id": "ev-001", "claim": "The terra-language/terra repository LICENSE states Terra is distributed under the MIT license.", "source_url": "https://github.com/terra-language/terra/blob/master/LICENSE", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Terra documentation describes Terra as a low-level systems language extending Lua with metaprogramming and LLVM compilation.", "source_url": "https://terra-language.github.io/terra/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 1.2.2 confirmed via Official Terra GitHub releases: 'Release 1.2.2' marked Latest (tag release-1.2.2), above 1.2.1/1.2.0. (accessed 2026-12-12).", "source_url": "https://github.com/terralang/terra/releases", "source_tier": "tier1_official_primary", "version_scope": "1.2.2", "observed_at": "2026-12-12"}
unknowns:
  - "The exact latest stable Terra release minor was not recorded; check the Terra repository before pinning a release."
  - "Whether your workload needs production support beyond the community-maintained implementation was not recorded."
spec:
  paradigms: ["imperative", "metaprogramming"]
  typing_discipline: "static"
  memory_model: "Manual low-level types interchanged with garbage-collected Lua values"
  execution_modes: ["compiled", "interpreted"]
  standard_body: null
  package_ecosystems: []
  interop_targets: ["C", "Lua", "LLVM"]
  edition_or_spec: null
---

# Terra

## Overview
Terra is a low-level systems programming language designed as an extension of Lua: Lua code stages and generates Terra functions, and the Terra compiler lowers them through LLVM to efficient native machine code. It is used to build high-performance libraries, image-processing kernels, and domain-specific languages embedded in Lua metaprograms, keeping C-like control without writing C glue.

## When to use
- You build performance-critical libraries or DSLs inside embedded Lua and need C-like control with metaprogramming.

## When to avoid
- You need a mainstream production language with commercial support and a large hiring pool; C++ or Rust fit better there.

## Installation and setup
Install Terra from the terra-language repository for your platform, then verify the interpreter starts:
```bash
git clone https://github.com/terra-language/terra.git
cd terra && ./build.sh
./terra -e 'print("hello from terra")'
```

## Configuration and usage
A minimal Terra function called from Lua stages (terra blocks hold compiled code):
```lua
terra hello()
  return 42
end
print(hello())
```

## Limitations and trade-offs
- The ecosystem is small and research-paced, with few libraries compared with C++ or Rust.
- Intermixing Lua metaprograms and compiled Terra code needs care with types, lifetimes, and calling conventions.
- Lua metaprogramming with LLVM performance versus a small ecosystem and research-paced releases.

## Security and trust
- Terra code compiles to native code and can call C and Lua, so treat Terra libraries as privileged native code.
- Pin the exact version you deploy and track upstream security advisories for your release line.

## Version notes
- Terra releases track the upstream implementation rather than a calendar scheme; exact latest minor was not recorded.
- Pin the Terra and LLVM versions together, since Terra builds against specific LLVM releases.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The terra-language/terra repository LICENSE states Terra is distributed under the MIT license. | github.com/terra-language/terra/blob/master/LICENSE | 2026-12-11 |
| `ev-002` | Terra documentation describes Terra as a low-level systems language extending Lua with metaprogramming and LLVM compilation. | terra-language.github.io/terra | 2026-12-11 |

**Unknowns:** The exact latest stable Terra release minor was not recorded; check the Terra repository before pinning a release. Whether your workload needs production support beyond the community-maintained implementation was not recorded.
