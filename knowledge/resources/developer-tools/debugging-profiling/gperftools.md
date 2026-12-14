---
schema_version: "2.0.0"
id: "tech:gperftools"
record_revision: 1
kind: "developer_tool"
name: "gperftools"
aliases: ["google-perftools", "tcmalloc gperftools"]
summary: "Google performance tools for C++ programs providing the tcmalloc allocator plus heap, CPU, and contention profilers analysed with pprof."
primary_category: "developer-tools"
subcategory: "debugging-profiling"
tags: ["debugging", "performance", "systems-programming", "open-source", "cli-first", "observability"]
maintainer:
  name: "Google (gperftools contributors)"
  type: "company"
  url: "https://github.com/gperftools/gperftools"
external_ids:
  github_repo: "gperftools/gperftools"
links:
  official_site: null
  documentation: null
  repository: "https://github.com/gperftools/gperftools"
license:
  spdx: "BSD-3-Clause"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "BSD-3-Clause-licensed open-source software."
  status: "verified"
platforms: ["linux", "macos"]
languages: ["C++"]
software_status:
  state: "active"
  note: "Google-origin performance toolkit centred on tcmalloc, with heap and CPU profilers driven through pprof."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: 2.19.3
  tracked_majors: []
fit:
  use_when:
    - {statement: "A C++ service shows allocator pressure or contention and you want tcmalloc plus built-in heap and CPU profiling with pprof reports.", evidence_ids: ["ev-002"]}
    - {statement: "You want low-overhead profile collection from a running server via environment variables and heap profile dumps.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You profile managed-language heaps or non-C++ targets; language runtimes and Valgrind cover those better.", evidence_ids: ["ev-002"]}
    - {statement: "You only need stack sampling of a live Linux box; perf answers that without linking profilers into the binary.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Allocator improvements and integrated heap/CPU profiling in one library, traded against link-time integration and C++-centric scope.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:valgrind", relation: "alternative_to", conditions: "Both profile native-code memory behaviour; Valgrind simulates execution externally, gperftools links tcmalloc and profilers into the binary itself.", status: "verified", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process"]
  trust_notes: "gperftools profilers change allocator behaviour and write profile dumps; validate on staging first because allocator swaps can alter memory use and fragmentation in production."
evidence:
  - {id: "ev-001", claim: "The official gperftools/gperftools repository publishes gperftools under BSD terms in its COPYING file, and describes tcmalloc-based performance tools.", source_url: "https://github.com/gperftools/gperftools", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The gperftools README documents tcmalloc, heap and CPU profilers, and pprof-based profile analysis workflows.", source_url: "https://github.com/gperftools/gperftools#readme", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:gperftools: versions.latest_stable (source: https://github.com/gperftools/gperftools/releases/tag/gperftools-2.19.3).'
    source_url: https://github.com/gperftools/gperftools/releases/tag/gperftools-2.19.3
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one."
  - "Allocator behaviour interacts with glibc arenas and jemalloc choices; benchmark alternatives on your own workload before switching."
spec:
  interface: "cli"
  install_methods: ["apt", "source_build"]
  primary_workflows: ["heap_profiling", "cpu_profiling", "tcmalloc_allocator_tuning", "contention_profiling"]
  config_files: []
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# gperftools

## Overview
gperftools is Google's collection of performance tools for C++ programs, centred on tcmalloc, a fast multithreaded allocator designed around per-CPU caches. On top of the allocator it provides heap and CPU profilers plus contention analysis, and profiles are examined with the bundled `pprof` tool. Unlike external tracers, gperftools links into the application, so activation is through library choice and environment variables rather than ptrace-style injection.

## When to use
- A C++ service shows allocator pressure or contention and you want tcmalloc plus built-in heap and CPU profiling with pprof reports.
- You want low-overhead profile collection from a running server via environment variables and heap profile dumps.

## When to avoid
- You profile managed-language heaps or non-C++ targets; language runtimes and Valgrind cover those better.
- You only need stack sampling of a live Linux box; perf answers that without linking profilers into the binary.

## Installation and setup
Install gperftools with the package manager for your platform:
```bash
sudo apt install libgoogle-perftools-dev google-perftools
pprof --version 2>/dev/null || echo "pprof ships with gperftools"
```

## Configuration and usage
Link tcmalloc into the binary (or preload it for quick tests), run the workload, then analyse the dumped profile with pprof:
```bash
LD_PRELOAD=/usr/lib/x86_64-linux-gnu/libtcmalloc.so ./your-application
pprof --text ./your-application /tmp/heapprof* | head -30
```

## Limitations and trade-offs
- Allocator swap changes performance characteristics: measure under representative load before promoting tcmalloc to production.
- C++-centric scope; managed runtimes use their own heap profilers and allocation statistics.
- Profile quality depends on symbols and build flags, and heap checks add overhead when enabled at high sampling rates.

## Security and trust
- Preloading or linking a different allocator into production binaries is a behaviour change; stage and benchmark it like any runtime change.
- Profile dumps reveal allocation patterns and paths; treat them as internal diagnostics when sharing with vendors.

## Version notes
- Exact latest stable release was not pinned for this record; check GitHub releases of gperftools/gperftools for the current release.
- gperftools is BSD-3-Clause licensed under its COPYING terms; tcmalloc also exists as a separate Google project.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | gperftools repository and BSD licence | github.com | 2026-12-11 |
| `ev-002` | Official gperftools README | github.com | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one. Allocator behaviour interacts with glibc arenas and jemalloc choices; benchmark alternatives on your own workload before switching.
