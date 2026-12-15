---
schema_version: "2.0.0"
id: "tech:heaptrack"
record_revision: 2
kind: "developer_tool"
name: "Heaptrack"
aliases: ["Heaptrack heap profiler"]
summary: "Heap memory profiler for Linux that traces allocations with stack traces and reports hotspots, leaks, and allocation churn through a GUI analysis tool."
primary_category: "developer-tools"
subcategory: "debugging-profiling"
tags: ["debugging", "performance", "observability", "local-first", "cli-first"]
maintainer:
  name: "KDE"
  type: "community"
  url: "https://apps.kde.org/heaptrack/"
external_ids:
  github_repo: "KDE/heaptrack"
links:
  official_site: "https://apps.kde.org/heaptrack/"
  documentation: https://invent.kde.org/sdk/heaptrack
  repository: "https://github.com/KDE/heaptrack"
license:
  spdx: GPL-2.0-or-later
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "KDE open-source project; exact licence terms were not pinned as one SPDX record here."
  status: "unknown"
platforms: ["linux"]
languages: ["C++"]
software_status:
  state: "active"
  note: "KDE heap profiler maintained upstream on KDE infrastructure with a GitHub mirror; traces allocations via LD_PRELOAD-style injection."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.3.0"
  tracked_majors:
    - major: '1'
      status: current
      released_at: "2020-09-02"
fit:
  use_when:
    - {statement: "A Linux application leaks or churns memory and you need allocation sites annotated with stack traces, not just totals.", evidence_ids: ["ev-002"]}
    - {statement: "You want a ready-made GUI summary of hotspots, temporary allocations, and leak suspects after a traced run.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You profile non-Linux targets or language-managed heaps; consider Valgrind/Massif or the runtime heap tooling instead.", evidence_ids: ["ev-002"]}
    - {statement: "You cannot tolerate tracing overhead or ptrace-style injection on the target; production profiling needs lighter sampling tools.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Per-allocation stack traces with a graphical hotspot report, traded against tracing overhead and a Linux-only scope.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:valgrind", relation: "alternative_to", conditions: "Both investigate heap usage on Linux; Valgrind simulates the CPU and offers Massif, Heaptrack traces allocations for its own GUI analysis.", status: "verified", evidence_ids: ["ev-002"]}
  - target_id: "tech:gdb"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Both are Linux developer tools for inspecting running programs, GDB by interactive debugging and Heaptrack by heap-allocation tracing."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:perf"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Linux perf profiles programs by CPU sampling; Heaptrack traces heap allocations with stack traces for memory analysis."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process"]
  trust_notes: "heaptrack injects into and traces the target process and writes compressed traces to disk; trace files contain allocation paths and stacks, so keep them access-controlled."
evidence:
  - {id: "ev-001", claim: "The official KDE/heaptrack repository presents heaptrack as a heap memory profiler for Linux tracing allocations with stack traces.", source_url: "https://github.com/KDE/heaptrack", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "KDE application pages and the heaptrack README document launch modes, trace output, and the GUI analysis tool.", source_url: "https://apps.kde.org/heaptrack/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official KDE/heaptrack release v1.3.0 confirms latest stable version 1.3.0.", source_url: "https://github.com/KDE/heaptrack/releases/tag/v1.3.0", source_tier: "tier1_official_primary", version_scope: "1.3.0", observed_at: "2026-12-15"}
  - {"id": "ev-004", "claim": "Official pricing page states: Repo LICENSES directory includes GPL-2.0-or-later license text ('free software... GNU General Public License... version 2 or later'), per official repo LICENSES file. (accessed 2026-12-12).", "source_url": "https://raw.githubusercontent.com/KDE/heaptrack/master/LICENSES/GPL-2.0-or-later.txt", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: "ev-005"
    claim: "Official KDE/heaptrack repository presents Heaptrack as a heap memory profiler tracing allocations with stack traces on Linux."
    source_url: "https://github.com/KDE/heaptrack"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official KDE/heaptrack releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/KDE/heaptrack/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official KDE/heaptrack releases page lists versioned Heaptrack releases."
    source_url: "https://github.com/KDE/heaptrack/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check apps.kde.org before citing one."
  - "No single SPDX identifier is recorded here; heaptrack licence terms were not pinned, so check the repository before redistributing builds."
spec:
  interface: "gui"
  install_methods: ["apt", "source_build"]
  primary_workflows: ["heap_allocation_tracing", "memory_leak_investigation", "allocation_hotspot_analysis", "temporary_allocation_detection"]
  config_files: []
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# Heaptrack

## Overview
Heaptrack is a heap memory profiler for Linux from the KDE project. Running an application under `heaptrack` traces all memory allocations and annotates them with stack traces, writing compressed output that dedicated analysis tools interpret. Its GUI summarises hotspots that need optimising to reduce memory footprint, memory leaks, allocation hotspots causing churn, and temporary allocations that should be reused.

## When to use
- A Linux application leaks or churns memory and you need allocation sites annotated with stack traces, not just totals.
- You want a ready-made GUI summary of hotspots, temporary allocations, and leak suspects after a traced run.

## When to avoid
- You profile non-Linux targets or language-managed heaps; consider Valgrind/Massif or the runtime heap tooling instead.
- You cannot tolerate tracing overhead or ptrace-style injection on the target; production profiling needs lighter sampling tools.

## Installation and setup
Install Heaptrack with the package manager for your platform:
```bash
sudo apt install heaptrack
heaptrack --version
```

## Configuration and usage
Launch the target under heaptrack, reproduce the memory behaviour, then open the trace in the GUI analyser:
```bash
heaptrack ./your-application
heaptrack_gui /tmp/heaptrack.APP.PID.gz
```

## Limitations and trade-offs
- Tracing every allocation adds measurable overhead and perturbs timing, so results skew versus an untraced production run.
- Linux-focused native-code tooling: managed-language heaps and non-Linux platforms need other profilers.
- Leak reports are allocation-site suspects; confirming a true leak still takes code inspection and targeted tests.

## Security and trust
- Heaptrack injects into and observes the traced process; run it only on processes you own and on test workloads.
- Trace files record allocation stacks and paths; store them like internal diagnostics and do not publish unreviewed traces.

## Version notes
- Exact latest stable release was not pinned for this record; check apps.kde.org/heaptrack or KDE release channels.
- No single SPDX identifier is pinned here; check the KDE/heaptrack repository licence terms before redistributing builds.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Heaptrack repository and profiler purpose | github.com | 2026-12-11 |
| `ev-002` | Official KDE Heaptrack pages | apps.kde.org | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check apps.kde.org before citing one. No single SPDX identifier is recorded here; heaptrack licence terms were not pinned, so check the repository before redistributing builds.
