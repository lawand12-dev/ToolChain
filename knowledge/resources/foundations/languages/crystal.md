---
schema_version: "2.0.0"
id: "tech:crystal"
record_revision: 2
kind: "language"
name: "Crystal"
aliases: []
summary: "Object-oriented language with Ruby-like syntax, static typing with automatic inference, and LLVM ahead-of-time compilation to fast native binaries."
primary_category: "foundations"
subcategory: "languages"
tags: ["open-source", "typed", "compiler", "memory-safe", "cross-platform"]
maintainer: {"name": "Crystal Team", "type": "community", "url": "https://crystal-lang.org"}
external_ids: {"github_repo": "crystal-lang/crystal"}
links:
  official_site: "https://crystal-lang.org"
  documentation: "https://crystal-lang.org/reference/"
  repository: "https://github.com/crystal-lang/crystal"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "Apache-2.0", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "Apache-2.0 licensed open-source language and compiler.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Crystal"]
software_status:
  state: "active"
  replaced_by: null
  note: "Syntax and many libraries mirror Ruby, but types are inferred statically and code compiles ahead of time."
verification: {"status": "partially_verified", "last_verified_at": "2026-12-15", "review_interval_days": 180}
versions: {"scheme": "semver", "latest_stable": "1.22.3", "lts": null, "tracked_majors": [{major: "0", status: "unknown", released_at: "2014-09-28"}, {major: "1", status: "current", released_at: "2021-03-22"}]}
fit:
  use_when:
    - statement: "You love Ruby's syntax and productivity but need statically typed, compiled native performance for services, CLIs, or parsers."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You depend on the Ruby gem ecosystem, JRuby/truffleruby compatibility, or dynamic meta-programming tricks Crystal deliberately omits."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Ruby ergonomics with native speed versus a smaller ecosystem and no Ruby-gem compatibility despite the familiar syntax."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:ruby", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Crystal mirrors Ruby syntax and classes but compiles statically typed native code instead of running interpreted Ruby.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:go", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both compile fast standalone binaries; Crystal offers inference and first-class classes where Go favours explicit simple types.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:c"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Crystal programs call C libraries through Crystal bindings to C code."
    status: "verified"
    evidence_ids: ["ev-005"]
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "Shards dependencies compile native code at build time; audit shard code and pin versions in shard.lock."}
evidence:
  - {"id": "ev-001", "claim": "The crystal-lang/crystal repository LICENSE states Crystal is distributed under the Apache License 2.0.", "source_url": "https://github.com/crystal-lang/crystal/blob/master/LICENSE", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official Crystal reference describes Crystal as an object-oriented language with Ruby-like syntax, static type checking, and type inference.", "source_url": "https://crystal-lang.org/reference/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 1.22.3 confirmed via Official crystal-lang/crystal GitHub latest release tag 1.22.3. (accessed 2026-12-12).", "source_url": "https://github.com/crystal-lang/crystal/releases/tag/1.22.3", "source_tier": "tier1_official_primary", "version_scope": "1.22.3", "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official crystal-lang/crystal releases page publishes the release history used for tracked majors."
    source_url: "https://github.com/crystal-lang/crystal/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Crystal README states Crystal can call C code by writing bindings to it in Crystal."
    source_url: "https://github.com/crystal-lang/crystal/blob/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "The exact latest stable Crystal release was not recorded; check crystal-lang.org/install before pinning a compiler version."
spec:
  paradigms: ["object-oriented", "imperative"]
  typing_discipline: "static, inferred, union-aware"
  memory_model: "conservative mark-and-sweep garbage collection"
  execution_modes: ["ahead_of_time_native"]
  standard_body: "Crystal Project"
  package_ecosystems: ["Shards"]
  interop_targets: ["C bindings", "LLVM"]
  edition_or_spec: "Crystal 1.x"
---

# Crystal

## Overview
Crystal looks and feels like Ruby — classes, blocks, and expressive literals — but every program is statically type-checked with inference doing most of the work and compiled ahead of time via LLVM to a native binary. The type system infers union types from usage, giving much of Ruby's fluidity without a runtime interpreter. It suits web services, CLIs, and parsers where Ruby productivity with compiled speed is the goal.

## When to use
- You love Ruby's syntax and productivity but need statically typed, compiled native performance for services, CLIs, or parsers.
- Fast standalone binaries, HTTP services, and parsers where Ruby syntax speeds development.

## When to avoid
- You depend on the Ruby gem ecosystem, JRuby/truffleruby compatibility, or dynamic meta-programming tricks Crystal deliberately omits.
- Projects that must reuse existing Ruby gems or dynamic Ruby metaprogramming patterns.

## Installation and setup
Install Crystal from your distribution:
```bash
sudo apt install -y crystal
crystal --version
```

## Configuration and usage
A minimal program (`hello.cr`), run with `crystal run hello.cr`:
```crystal
puts "Hello from Crystal"
```

## Limitations and trade-offs
- Familiar Ruby syntax does not imply gem compatibility; the Shards ecosystem is far smaller than RubyGems.
- Static inference is powerful but union-type errors and macro debugging differ markedly from Ruby habits.
- Ruby ergonomics with native speed versus a smaller ecosystem and no Ruby-gem compatibility despite the familiar syntax.

## Security and trust
- Shard dependencies compile native code; review shard sources and commit `shard.lock` for reproducible builds.
- Use `crystal build --release` flags deliberately in CI and scan binaries like other native artifacts.

## Version notes
- Crystal follows semver on 1.x releases; the exact latest stable release was not recorded (see unknowns).
- Pin the Crystal version in CI images: stdlib APIs and inference behaviour evolve between minors.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The crystal-lang/crystal repository LICENSE states Crystal is distributed under the Apache License 2.0. | github.com/crystal-lang/crystal/blob/master/LICENSE | 2026-12-11 |
| `ev-002` | Official Crystal reference describes Crystal as an object-oriented language with Ruby-like syntax, static type checking, and type inference. | crystal-lang.org/reference/ | 2026-12-11 |

**Unknowns:** The exact latest stable Crystal release was not recorded; check crystal-lang.org/install before pinning a compiler version.
