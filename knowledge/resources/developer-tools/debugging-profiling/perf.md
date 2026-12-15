---
schema_version: "2.0.0"
id: "tech:perf"
record_revision: 2
kind: "developer_tool"
name: "perf (Linux)"
aliases: ["linux perf", "perf tool"]
summary: "Linux kernel performance-analysis toolset measuring CPU, cache, and kernel events with sampling, counting, tracing, and flame-graph capable profiles."
primary_category: "developer-tools"
subcategory: "debugging-profiling"
tags: ["open-source", "debugging", "performance", "observability", "systems-programming", "cli-first"]
maintainer:
  name: "Linux kernel community"
  type: "community"
  url: "https://perf.wiki.kernel.org"
links:
  official_site: "https://perf.wiki.kernel.org/index.php/Main_Page"
  documentation: "https://www.kernel.org/doc/html/latest/admin-guide/perf/index.html"
  repository: "https://git.kernel.org/pub/scm/linux/kernel/tools/perf.git"
license:
  spdx: "GPL-2.0-only"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "GPL-2.0-only as part of the Linux kernel tools."
  status: "verified"
platforms: ["linux"]
languages: ["C"]
software_status:
  state: "active"
  note: "Ships with the kernel tools tree; the perf binary version should match the running kernel's tools package."
verification:
  status: "verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "major_minor"
  latest_stable: 7.3.8
  tracked_majors:
    - major: "7"
      status: "current"
      released_at: null
fit:
  use_when:
    - {statement: "You profile hot CPU paths, cache misses, or kernel events on a Linux workload and need sampling plus counters.", evidence_ids: ["ev-002"]}
    - {statement: "You capture system-wide or per-process profiles to feed flame graphs, `perf report`, or `perf annotate`.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You profile managed runtimes (JVM/Python) where language profilers give method-level views faster.", evidence_ids: ["ev-002"]}
    - {statement: "Your sandbox/container forbids perf_event_open (perf_event_paranoid, seccomp), where profilers must fall back.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Deepest Linux kernel and hardware-counter visibility, traded against kernel-version coupling and paranoid permission settings.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:py-spy", relation: "alternative_to", conditions: "Both profile CPU hotspots; perf is language-agnostic and kernel-aware, py-spy gives Python-stack views without instrumentation.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:async-profiler", relation: "alternative_to", conditions: "perf covers native/kernel stacks; async-profiler gives low-overhead JVM sampling views on Linux.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:valgrind", relation: "alternative_to", conditions: "Both analyze program performance; perf profiles kernel and hardware events while Valgrind instruments programs in detail.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  permissions_required: ["perf_event_open", "kernel_tracing", "filesystem_write"]
  trust_notes: "perf needs elevated perf_event permissions; scope events per-process and clean capture files that may contain sensitive paths."
evidence:
  - {id: "ev-001", claim: "The official perf wiki describes perf as the Linux kernel performance tool; perf ships in the GPL-2.0-only kernel tools tree.", source_url: "https://perf.wiki.kernel.org/index.php/Main_Page", source_tier: "tier1_official_primary", version_scope: "kernel tools", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Linux kernel documentation describes perf record/report/annotate workflows and event selection.", source_url: "https://www.kernel.org/doc/html/latest/admin-guide/perf/index.html", source_tier: "tier1_official_primary", version_scope: "current kernel docs", observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "The official Linux kernel perf wiki describes perf as Linux profiling with performance counters."
    source_url: "https://perfwiki.github.io/main/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact perf version numbers track kernel releases and distro linux-tools packages; no single latest_stable was pinned on 2026-12-11."
  - "Container and cloud environments often restrict perf_event_paranoid, changing which events are collectable."
spec:
  interface: "cli"
  install_methods: ["apt_linux_tools", "dnf_perf", "source_build"]
  primary_workflows: ["cpu_sampling_profiling", "hardware_counter_measurement", "kernel_tracing", "flame_graph_capture"]
  config_files: []
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# perf (Linux)

## Overview

perf is the Linux kernel's performance analysis toolset. `perf record` samples instruction pointers and events (cycles, cache misses, branch misses, tracepoints), `perf stat` counts hardware/software counters, and `perf report`/`annotate` turn captures into hot-function and line-level views. It is the first stop for native and kernel CPU bottlenecks on Linux.

## When to use

- You profile hot CPU paths, cache misses, or kernel events on a Linux workload and need sampling plus counters.
- You capture system-wide or per-process profiles to feed flame graphs, `perf report`, or `perf annotate`.

## When to avoid

- You profile managed runtimes (JVM/Python) where language profilers give method-level views faster.
- Your sandbox/container forbids perf_event_open (perf_event_paranoid, seccomp), where profilers must fall back.

## Installation and setup

Install the tools package matching your running kernel (Debian/Ubuntu example):

```bash
sudo apt install linux-tools-common linux-tools-generic
perf --version
```

## Configuration and usage

Profile a workload and summarise hardware counters:

```bash
perf stat -e cycles,instructions,cache-misses ./app
perf record -g -o perf.data ./app
perf report --stdio | head -50
```

Pipe `perf record` output through a flame-graph generator (`perf script | stackcollapse-perf.py`) for visual hotspot analysis.

## Limitations and trade-offs

- Version coupling: perf userspace should match the running kernel; distro `linux-tools-$(uname -r)` packages matter.
- perf_event_paranoid and container seccomp frequently block collection on shared/cloud hosts.
- Sampling profiles show where time went, not why locks or syscalls behaved as they did; pair with tracepoints.

## Security and trust

- perf captures can expose sensitive memory addresses and pathnames; treat `perf.data` as sensitive diagnostics output.
- Running perf broadly (system-wide) needs privilege; prefer per-process `-p` targets and short capture windows.

## Version notes

- No single latest_stable is pinned: perf versions follow kernel releases and distro tools packages.
- Licence is GPL-2.0-only as part of the kernel tools tree.

## Sources and unknowns

| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official perf wiki and kernel GPL terms | perf.wiki.kernel.org | 2026-12-11 |
| `ev-002` | Official kernel perf documentation | www.kernel.org | 2026-12-11 |

**Unknowns:** Exact perf version numbers track kernel releases and distro linux-tools packages; no single latest_stable was pinned on 2026-12-11. Container and cloud environments often restrict perf_event_paranoid, changing which events are collectable.
