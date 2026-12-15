---
schema_version: "2.0.0"
id: "tech:chapel"
record_revision: 2
kind: "language"
name: "Chapel"
aliases: ["Chapel language"]
summary: "Productive parallel programming language for multicore, cluster, and GPU computing with high-level abstractions over shared-memory and distributed parallelism."
primary_category: "foundations"
subcategory: "languages"
tags: ["open-source", "systems-programming", "compiler", "cross-platform", "performance", "distributed-systems"]
maintainer: {"name": "Chapel Team", "type": "community", "url": "https://chapel-lang.org"}
external_ids: {"github_repo": "chapel-lang/chapel"}
links:
  official_site: "https://chapel-lang.org"
  documentation: "https://chapel-lang.org/docs/"
  repository: "https://github.com/chapel-lang/chapel"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "Apache-2.0", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "Apache-2.0 licensed open-source language and compiler per the chapel-lang/chapel LICENSE.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Chapel"]
software_status:
  state: "active"
  replaced_by: null
  note: "Productive-parallel language originally developed for high-end supercomputers, now portable to laptops, clusters, and cloud."
verification: {"status": "partially_verified", "last_verified_at": '2026-12-15', "review_interval_days": 180}
versions: {"scheme": "semver", "latest_stable": "2.11.0", "lts": null, "tracked_majors": [{major: "1", status: "unknown", released_at: "2014-10-02"}, {major: "2", status: "current", released_at: "2024-03-21"}]}
fit:
  use_when:
    - statement: "You write parallel algorithms at scale and want high-level forall and coforall constructs over domains distributed across locales."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a mainstream hiring pool and library ecosystem; Chapel remains a specialist HPC language."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Productive parallelism and locality-aware distributions versus a smaller ecosystem than C++, Rust, or Go."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:go", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Go offers mainstream goroutine concurrency; Chapel offers language-level parallel loops and distributed domains.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:rust", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Rust targets memory-safe systems code; Chapel targets productive parallel and distributed computing.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:fortran"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Chapel and Fortran both target high-performance parallel computing; Chapel offers language-level forall and distributed domains while Fortran offers coarrays, teams, and events."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-005"]
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write", "network_outbound"], "trust_notes": "Chapel programs run as native local code and may launch tasks across locales; pin compiler versions and review distributed runtime configuration."}
evidence:
  - {"id": "ev-001", "claim": "The chapel-lang/chapel repository LICENSE states Chapel is developed and released under the Apache 2.0 license.", "source_url": "https://github.com/chapel-lang/chapel/blob/main/LICENSE", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The official Chapel site describes Chapel as a productive parallel language with forall, coforall, domains, and locales for multicore and distributed execution.", "source_url": "https://chapel-lang.org/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 2.11.0 confirmed via Official chapel-lang/chapel GitHub latest release tag 2.11.0. (accessed 2026-12-12).", "source_url": "https://github.com/chapel-lang/chapel/releases/tag/2.11.0", "source_tier": "tier1_official_primary", "version_scope": "2.11.0", "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official chapel-lang/chapel releases page publishes the Chapel release history used for tracked majors."
    source_url: "https://github.com/chapel-lang/chapel/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Fortran site describes Fortran as a high-performance parallel programming language dominant in high performance computing, with built-in parallelism through coarrays and teams."
    source_url: "https://fortran-lang.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "The exact latest stable Chapel release was not recorded; check chapel-lang.org downloads before pinning a compiler version."
  - "GPU support maturity for a specific workload was not recorded; verify target-device support in the current release notes."
spec:
  paradigms: ["imperative", "parallel"]
  typing_discipline: "static, strong, inferred"
  memory_model: "automatic memory management for reference types with explicit ownership modes for synchronisation variables"
  execution_modes: ["ahead_of_time_native"]
  standard_body: "Chapel Team"
  package_ecosystems: ["Chapel bundled package modules"]
  interop_targets: ["C", "C++"]
  edition_or_spec: null
---

# Chapel

## Overview
Chapel is a modern programming language designed for productive parallel computing at every scale: multicore laptops, clusters, cloud instances, GPUs, and the supercomputers it was originally built for. Parallelism is a language feature rather than a library add-on — `forall` and `coforall` loops, multi-dimensional domains and distributions, and locales for locality-aware distributed arrays. The project is developed under Apache-2.0.

## When to use
- You write parallel algorithms at scale and want high-level forall and coforall constructs over domains distributed across locales.
- HPC and data-analytics kernels where locality expressions and distributed domains shorten development.

## When to avoid
- You need a mainstream hiring pool and library ecosystem; Chapel remains a specialist HPC language.
- Everyday business applications with no parallelism requirement beyond ordinary threads.

## Installation and setup
Install a Chapel release for your platform from chapel-lang.org, then verify:
```bash
chpl --version
```

## Configuration and usage
Parallel iteration and a distributed domain:
```chapel
forall i in 1..1000 do
  writeln("Hello from iteration ", i);
```
Run it with `chpl hello.chpl && ./hello`.

## Limitations and trade-offs
- Specialist ecosystem: fewer libraries, examples, and practitioners than C++, Rust, or Go.
- Distributed runtime tuning (locales, gasnet/shepherd launchers) is part of deployment cost.
- Productive parallelism and locality-aware distributions versus a smaller ecosystem than C++, Rust, or Go.

## Security and trust
- Compiled Chapel programs execute as native local code; treat compiler and launcher configuration as trusted build input.
- Pin the Chapel compiler version per project, since language and runtime behaviour evolve between releases.

## Version notes
- Chapel releases are versioned semantically; the exact latest stable release was not recorded (see unknowns).
- Check chapel-lang.org downloads and release notes before pinning a compiler for multi-node or GPU work.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Chapel distributed under Apache 2.0 | chapel-lang/chapel LICENSE | 2026-12-11 |
| `ev-002` | Productive parallel language with forall, domains, locales | chapel-lang.org | 2026-12-11 |

**Unknowns:** The exact latest stable Chapel release was not recorded; check chapel-lang.org downloads before pinning a compiler version. GPU support maturity for a specific workload was not recorded; verify target-device support in the current release notes.
