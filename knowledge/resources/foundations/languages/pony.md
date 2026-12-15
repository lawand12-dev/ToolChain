---
schema_version: "2.0.0"
id: "tech:pony"
record_revision: 2
kind: "language"
name: "Pony"
aliases: []
summary: "Object-oriented actor-model language using capability types to provide memory safety and data-race freedom without garbage collection pauses."
primary_category: "foundations"
subcategory: "languages"
tags: ["compiler", "memory-safe", "systems-programming", "cross-platform", "open-source"]
maintainer: {name: "Pony community", type: "community", url: "https://www.ponylang.io/"}
external_ids: {github_repo: "ponylang/ponyc"}
links:
  official_site: "https://www.ponylang.io/"
  documentation: "https://ponylang.io/"
  repository: "https://github.com/ponylang/ponyc"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD-2-Clause", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD-2-Clause licensed open-source language implementation.", status: "verified", evidence_ids: ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Pony"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "Pony is maintained by its community with a slower release cadence than mainstream languages."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.78.2", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2016-08-28"}]}
fit:
  use_when:
    - statement: "You build concurrent systems software and want actor-model parallelism with compile-time data-race guarantees."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a mainstream language with a large ecosystem and hiring pool, or a garbage-collected runtime's ergonomics."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Capability-typed race freedom without a garbage collector versus a steep learning curve and small ecosystem."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:rust", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both pursue memory-safe systems programming, but Pony uses actors and capability types instead of lifetimes.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:erlang", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both use the actor model for safe concurrency, but Pony compiles to native code with static typing.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:go"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Pony and Go are both compiled languages for concurrent systems software; Pony uses actors and capability types while Go uses goroutines."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-005"]
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "Pony compiles to native code and uses FFI for C libraries; audit native dependencies as privileged code."}
evidence:
  - {"id": "ev-001", "claim": "The ponylang/ponyc repository LICENSE states Pony is distributed under the BSD 2-Clause license.", "source_url": "https://github.com/ponylang/ponyc/blob/master/LICENSE", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The Pony website describes Pony as a memory-safe, actor-model, statically typed compiled language.", "source_url": "https://www.ponylang.io/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {id: "ev-003", claim: "Official ponylang/ponyc release 0.78.2 confirms latest stable version 0.78.2.", source_url: "https://github.com/ponylang/ponyc/releases/tag/0.78.2", source_tier: "tier1_official_primary", version_scope: "0.78.2", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official ponylang/ponyc releases page publishes the ponyc release history used for tracked majors."
    source_url: "https://github.com/ponylang/ponyc/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Go site describes Go as an open-source programming language for building simple, secure, scalable systems."
    source_url: "https://go.dev/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "The exact latest stable ponyc release was not recorded; check the Pony repository before pinning."
  - "Whether your team can absorb Pony's capability-type learning curve was not recorded."
spec:
  paradigms: ["object-oriented", "actor"]
  typing_discipline: "static"
  memory_model: "Region-based memory with no garbage collector and capability types preventing data races"
  execution_modes: ["compiled"]
  standard_body: null
  package_ecosystems: []
  interop_targets: ["C", "LLVM"]
  edition_or_spec: null
---

# Pony

## Overview
Pony is a statically typed, compiled, object-oriented language built around the actor model: immutable actors message each other instead of sharing mutable state, and the compiler uses capability types plus region-based memory management to guarantee memory safety and freedom from data races. There is no garbage collector, so Pony targets latency-sensitive concurrent systems where pause-free execution matters.

## When to use
- You build concurrent systems software and want actor-model parallelism with compile-time data-race guarantees.

## When to avoid
- You need a mainstream language with a large ecosystem and hiring pool, or a garbage-collected runtime's ergonomics.

## Installation and setup
Install the Pony compiler (ponyc) from ponylang.io or your package manager, then verify:
```bash
brew install ponyc
ponyc --version
ponyc hello && ./hello/hello
```

## Configuration and usage
A minimal Pony program (every program needs an actor with a create method):
```pony
actor Main
  new create(env: Env) =>
    env.out.print("Hello from Pony")
```

## Limitations and trade-offs
- Capability types and actor reference caps take significant time to learn well.
- The ecosystem, libraries, and hiring pool are far smaller than Rust or Go.
- Capability-typed race freedom without a garbage collector versus a steep learning curve and small ecosystem.

## Security and trust
- Pony compiles to native code and uses FFI for C libraries; audit native dependencies as privileged code.
- Pin the exact version you deploy and track upstream security advisories for your release line.

## Version notes
- Pony ships semver ponyc releases at a community pace; exact latest minor was not recorded.
- Pin ponyc and the standard library together, since both ship with the release.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The ponylang/ponyc repository LICENSE states Pony is distributed under the BSD 2-Clause license. | github.com/ponylang/ponyc/blob/master/LICENSE | 2026-12-11 |
| `ev-002` | The Pony website describes Pony as a memory-safe, actor-model, statically typed compiled language. | www.ponylang.io | 2026-12-11 |

**Unknowns:** The exact latest stable ponyc release was not recorded; check the Pony repository before pinning. Whether your team can absorb Pony's capability-type learning curve was not recorded.
