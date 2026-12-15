---
schema_version: "2.0.0"
id: "tech:valgrind"
record_revision: 2
kind: "developer_tool"
name: "Valgrind"
aliases: ["memcheck"]
summary: "Dynamic binary-instrumentation framework whose Memcheck tool detects memory errors, leaks, and undefined values in native programs."
primary_category: "developer-tools"
subcategory: "debugging-profiling"
tags: ["open-source", "debugging", "performance", "local-first", "systems-programming"]
maintainer:
  name: "Valgrind developers (community)"
  type: "community"
  url: "https://valgrind.org"
links:
  official_site: "https://valgrind.org"
  documentation: "https://valgrind.org/docs/manual/manual.html"
  repository: "https://sourceware.org/git/gitweb.cgi?p=valgrind.git"
license:
  spdx: "GPL-2.0-only"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "GPL-2.0-only licensed open-source instrumentation framework."
  status: "verified"
platforms: ["linux", "macos"]
languages: ["C"]
software_status:
  state: "active"
  note: "Sourceware-hosted framework; Memcheck is the flagship tool, with Cachegrind/Callgrind/Helgrind alongside."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "major_minor"
  latest_stable: "3.28.1"
  tracked_majors:
    - major: "3"
      status: "current"
      released_at: null
fit:
  use_when:
    - {statement: "You hunt use-after-free, uninitialised reads, buffer overflows, or leaks in native C/C++ programs.", evidence_ids: ["ev-002"]}
    - {statement: "You run a test binary under Memcheck in CI to catch memory errors sanitizers/time do not cover.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need production-speed profiling; Valgrind slows execution roughly 20-50x under Memcheck.", evidence_ids: ["ev-002"]}
    - {statement: "Your platform is Windows-native, where Valgrind support is not the primary target.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Exhaustive memory-error detection on unmodified binaries, traded against very large slowdowns and false-positive annotations.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - target_id: tech:heaptrack
    relation: alternative_to
    status: verified
    evidence_ids: ["ev-004"]
  - target_id: "tech:gdb"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Valgrind provides dynamic instrumentation tools while GDB is an interactive source-level debugger."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:perf"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Valgrind and perf both profile running programs, with Valgrind using instrumentation and perf using sampling counters."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  permissions_required: ["target_process_execution", "filesystem_read"]
  trust_notes: "Valgrind runs the target binary with instrumentation; run it only on code you trust to execute, and review suppression files from clones."
evidence:
  - {id: "ev-001", claim: "The official valgrind.org site describes Valgrind's tools; the framework is distributed under GPLv2 terms (GPL-2.0-only for the core).", source_url: "https://valgrind.org", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Valgrind manual documents Memcheck, Cachegrind, Callgrind, Helgrind, and suppression files.", source_url: "https://valgrind.org/docs/manual/manual.html", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 3.28.1 confirmed via Official Valgrind current releases page: 'Valgrind 3.28.1 ... 12 Dec 2026'. (accessed 2026-12-12).", "source_url": "https://valgrind.org/downloads/current.html", "source_tier": "tier1_official_primary", "version_scope": "3.28.1", "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official KDE/heaptrack README includes a comparison to Valgrind Massif and describes heaptrack as an alternative heap profiler."
    source_url: "https://github.com/KDE/heaptrack/blob/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check valgrind.org/downloads before citing one."
  - "macOS support varies by OS/architecture version; verify on the target machine before standardising."
spec:
  interface: "cli"
  install_methods: ["apt", "dnf", "homebrew", "source_build"]
  primary_workflows: ["memory_error_detection", "leak_checking", "cache_profiling", "thread_error_detection"]
  config_files: ["~/.valgrindrc"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Valgrind

## Overview

Valgrind is a dynamic binary instrumentation framework: it runs unmodified native binaries on a synthetic machine and observes every memory access. Its flagship Memcheck tool reports invalid reads/writes, use of uninitialised values, freed-memory use, and leaks with stack traces. Companion tools (Cachegrind, Callgrind, Helgrind) profile caches, call counts, and thread errors.

## When to use

- You hunt use-after-free, uninitialised reads, buffer overflows, or leaks in native C/C++ programs.
- You run a test binary under Memcheck in CI to catch memory errors sanitizers/time do not cover.

## When to avoid

- You need production-speed profiling; Valgrind slows execution roughly 20-50x under Memcheck.
- Your platform is Windows-native, where Valgrind support is not the primary target.

## Installation and setup

Install Valgrind from your package manager:

```bash
sudo apt install valgrind
valgrind --version
```

## Configuration and usage

Run a debug build under Memcheck with full leak checking:

```bash
cc -g -O0 -o app app.c
valgrind --leak-check=full --show-leak-kinds=all ./app
# ERROR SUMMARY: 0 errors from 0 contexts
```

Compile with `-g` (and `-O0`/`-O1`) for readable traces; curated `--suppressions=` files silence known-benign library reports.

## Limitations and trade-offs

- 20-50x slowdown: interactive debugging and long suites need targeted runs, not whole-CI coverage.
- JIT-heavy or self-modifying code and some syscalls need suppressions or show unsupported-operation warnings.
- Optimised/inlined code produces noisier reports; debug builds give the clearest signal.

## Security and trust

- Valgrind executes the target program; run it in the same trusted context as the program itself.
- Suppression files from untrusted repos can hide real errors; review them like test waivers.

## Version notes

- Exact latest stable release was not pinned for this record; check valgrind.org for the current release.
- Core framework licence is GPL-2.0-only; some components carry additional licences, noted in the source tree.

## Sources and unknowns

| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Valgrind site and licence | valgrind.org | 2026-12-11 |
| `ev-002` | Official Valgrind manual | valgrind.org | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check valgrind.org/downloads before citing one. macOS support varies by OS/architecture version; verify on the target machine before standardising.
