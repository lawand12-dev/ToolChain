---
schema_version: "2.0.0"
id: "tech:async-profiler"
record_revision: 1
kind: "developer_tool"
name: "async-profiler"
aliases: ["async-profiler (Java)", "asprof"]
summary: "Apache-2.0 low-overhead sampling CPU and heap profiler for HotSpot JVMs using AsyncGetCallTrace and perf_events, free of safepoint bias, emitting flame graphs."
primary_category: "developer-tools"
subcategory: "debugging-profiling"
tags: ["open-source", "debugging", "observability", "cli-first", "local-first", "terminal"]
maintainer:
  name: "async-profiler contributors"
  type: "community"
  url: "https://github.com/async-profiler/async-profiler"
external_ids:
  github_repo: "async-profiler/async-profiler"
links:
  official_site: "https://github.com/async-profiler/async-profiler"
  documentation: "https://github.com/async-profiler/async-profiler/blob/master/README.md"
  repository: "https://github.com/async-profiler/async-profiler"
  changelog: "https://github.com/async-profiler/async-profiler/releases"
  security_advisories: "https://github.com/async-profiler/async-profiler/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source profiler; free to run against any HotSpot JVM in development or production."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["Java", "C"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively maintained; v4.6 verified on 2026-12-11 via GitHub releases."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "4.6"
  lts: null
  tracked_majors:
    - major: "4"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "A HotSpot JVM service has CPU hot spots, lock contention, or allocation pressure and you need stacks without safepoint bias."
      evidence_ids: ["ev-002"]
    - statement: "You need flame graphs that include native and kernel frames, GC/JIT threads, and hardware counters in one capture."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your runtime is not HotSpot-based (for example GraalVM native-image or non-Java processes); use a stack sampler for that runtime."
      evidence_ids: ["ev-002"]
    - statement: "You need deterministic allocation tracing of every object rather than sampled allocation profiling."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Near-zero-overhead sampling with rich event types, traded against sampled (not exact) allocation counts and Linux perf tuning."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:py-spy"
    relation: "alternative_to"
    source_version_range: ">=4.0"
    target_version_range: null
    conditions: "Both are low-overhead sampling profilers with flame graph output; py-spy targets Python, async-profiler targets HotSpot JVMs."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:delve"
    relation: "alternative_to"
    source_version_range: ">=4.0"
    target_version_range: null
    conditions: "Both are runtime inspection tools for production processes; Delve is an interactive Go debugger, async-profiler is a sampling profiler."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:opentelemetry"
    relation: "works_with"
    source_version_range: ">=4.0"
    target_version_range: null
    conditions: "Flame graph captures complement distributed traces: traces show where latency went across services, profiles show where CPU went inside one."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["process_attach", "filesystem_write"]
  trust_notes: "Attaching to production JVMs needs ptrace/process permissions; captures can contain sensitive class and method names, so treat flame graphs like logs."
evidence:
  - id: "ev-001"
    claim: "async-profiler v4.6 is published on GitHub under the Apache-2.0 license."
    source_url: "https://github.com/async-profiler/async-profiler/releases/tag/v4.6"
    source_tier: "tier1_official_primary"
    version_scope: "4.6"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Repository README describes a low-overhead sampling profiler for HotSpot JVMs using AsyncGetCallTrace and perf_events, with CPU, heap, native memory, locks, and hardware counters."
    source_url: "https://github.com/async-profiler/async-profiler"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "README building and usage sections document the asprof launcher, supported event types, and flame graph generation from release binaries."
    source_url: "https://github.com/async-profiler/async-profiler/blob/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "GitHub releases page for async-profiler/async-profiler lists the versioned release stream including v4.6."
    source_url: "https://github.com/async-profiler/async-profiler/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-11"
unknowns:
  - "Exact per-OS release asset names (linux-x64, macosx, windows) for v4.6 should be copied from the release page when scripting pinned installs on each platform."
spec:
  interface: "cli"
  install_methods: ["binary_release", "make", "docker"]
  primary_workflows: ["cpu_sampling_profiling", "heap_and_native_allocation_profiling", "lock_contention_analysis", "flame_graph_generation"]
  config_files: ["asprof command-line options"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# async-profiler

## Overview
async-profiler is an Apache-2.0 sampling profiler for HotSpot JVMs (OpenJDK and compatible runtimes). It uses the HotSpot-specific `AsyncGetCallTrace` API plus `perf_events` on Linux to collect stack traces without the safepoint bias that distorts traditional Java profilers, and it can also monitor non-Java threads such as GC and JIT compilation. Capturable events include CPU time, Java heap allocations, native memory allocations and leaks, contended locks, and hardware performance counters (cache misses, page faults, context switches), all rendered as interactive flame graphs.

## When to use
- Latency or CPU regressions in a running JVM service where you need production-safe, low-overhead profiles.
- Lock contention and allocation hot spots that method timers misattribute due to safepoints.
- Captures that must include native/kernel frames alongside Java frames.

## When to avoid
- Non-HotSpot runtimes or non-JVM processes; pick py-spy, Delve, or a native sampler instead.
- Exact accounting of every allocation (use a deterministic allocation tracker) or breakpoint-level debugging (use a debugger).

## Installation and setup
Download the pinned v4.6 release tarball for your platform:

```bash
curl -L https://github.com/async-profiler/async-profiler/releases/download/v4.6/async-profiler-4.6-linux-x64.tar.gz -o async-profiler.tar.gz
tar xzf async-profiler.tar.gz
./async-profiler-4.6-linux-x64/bin/asprof --version
```

On Linux, lower `kernel.perf_event_paranoid` (or run with suitable privileges) so unprivileged profiling of your own processes works.

## Configuration and usage
Attach to a running JVM and record a 30-second CPU flame graph:

```bash
./async-profiler-4.6-linux-x64/bin/asprof -d 30 -f flamegraph.html <pid>
./async-profiler-4.6-linux-x64/bin/asprof -d 30 -e alloc -f alloc.html <pid>
./async-profiler-4.6-linux-x64/bin/asprof -d 30 -e lock -f locks.html <pid>
```

Start it with the JVM instead via `-agentpath` when profiling short-lived processes from launch.

## Limitations and trade-offs
- Sampling means counts are estimates; rare short-lived allocations may be missed entirely.
- perf_events features vary by kernel and cloud instance type; some counters silently degrade.
- Windows and macOS support works but lacks some Linux-only event sources.

## Security and trust
- `asprof` attaches to processes with ptrace-equivalent privileges; restrict who can run it on shared hosts.
- Flame graphs expose class, method, and file names from production code — handle them like internal logs, not public artifacts.

## Version notes
- `v4.6` is the latest verified stable release as of 2026-12-11 (GitHub `releases/latest`, Apache-2.0).
- Keep the profiler binary minor-version aligned with the JVMs you profile in CI to avoid agent handshake mismatches.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `v4.6` and `Apache-2.0` license | GitHub release | 2026-12-11 |
| `ev-002` | Sampling design, events, no safepoint bias | GitHub repository | 2026-12-11 |
| `ev-003` | asprof usage and flame graph output | Repository README | 2026-12-11 |
| `ev-004` | Release stream | GitHub releases | 2026-12-11 |

**Unknowns:** Exact per-OS release asset names for v4.6 should be copied from the release page when scripting pinned installs on each platform.
