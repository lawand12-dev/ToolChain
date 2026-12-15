---
schema_version: "2.0.0"
id: "tech:perfetto"
record_revision: 2
kind: "developer_tool"
name: "Perfetto"
aliases: ["Perfetto tracing"]
summary: "Production-grade tracing and profiling stack from Google for recording system and app timelines and analysing them in a web UI or trace_processor."
primary_category: "developer-tools"
subcategory: "debugging-profiling"
tags: ["debugging", "observability", "performance", "open-source", "cli-first", "metrics"]
maintainer:
  name: "Google (Perfetto team)"
  type: "company"
  url: "https://perfetto.dev/"
external_ids:
  github_repo: "google/perfetto"
links:
  official_site: "https://perfetto.dev/"
  documentation: "https://perfetto.dev/docs/"
  repository: "https://github.com/google/perfetto"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0-licensed open-source software."
  status: "verified"
platforms: ["linux", "macos", "windows", "android"]
languages: ["C++"]
software_status:
  state: "active"
  note: "Google production tracing stack used across Android and Chrome, with SDK instrumentation, traced daemon, and trace analysis tools."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "59.1"
  tracked_majors:
    - major: '18'
      status: eol
      released_at: '2021-08-03'
    - major: '19'
      status: eol
      released_at: '2021-09-23'
      snapshot_path: "knowledge/versions/tech-perfetto/19.md"
      migration_url: "https://api.github.com/repos/google/perfetto/releases?per_page=100&page=1"
    - major: '20'
      status: eol
      released_at: '2021-10-05'
      snapshot_path: "knowledge/versions/tech-perfetto/20.md"
      migration_url: "https://api.github.com/repos/google/perfetto/releases?per_page=100&page=1"
    - major: '21'
      status: eol
      released_at: '2021-11-02'
      snapshot_path: "knowledge/versions/tech-perfetto/21.md"
      migration_url: "https://api.github.com/repos/google/perfetto/releases?per_page=100&page=1"
    - major: '22'
      status: eol
      released_at: '2021-12-07'
      snapshot_path: "knowledge/versions/tech-perfetto/22.md"
      migration_url: "https://api.github.com/repos/google/perfetto/releases?per_page=100&page=1"
    - major: '23'
      status: eol
      released_at: '2022-01-12'
      snapshot_path: "knowledge/versions/tech-perfetto/23.md"
      migration_url: "https://api.github.com/repos/google/perfetto/releases?per_page=100&page=1"
    - major: '24'
      status: eol
      released_at: '2022-02-09'
      snapshot_path: "knowledge/versions/tech-perfetto/24.md"
      migration_url: "https://api.github.com/repos/google/perfetto/releases?per_page=100&page=1"
    - major: '25'
      status: eol
      released_at: '2022-04-04'
      snapshot_path: "knowledge/versions/tech-perfetto/25.md"
      migration_url: "https://api.github.com/repos/google/perfetto/releases?per_page=100&page=1"
    - major: '26'
      status: eol
      released_at: '2022-06-13'
      snapshot_path: "knowledge/versions/tech-perfetto/26.md"
      migration_url: "https://api.github.com/repos/google/perfetto/releases?per_page=100&page=1"
    - major: '27'
      status: eol
      released_at: '2022-07-04'
      snapshot_path: "knowledge/versions/tech-perfetto/27.md"
      migration_url: "https://api.github.com/repos/google/perfetto/releases?per_page=100&page=1"
    - major: '28'
      status: eol
      released_at: '2022-08-02'
      snapshot_path: "knowledge/versions/tech-perfetto/28.md"
      migration_url: "https://api.github.com/repos/google/perfetto/releases?per_page=100&page=1"
    - major: '29'
      status: eol
      released_at: '2022-09-07'
      snapshot_path: "knowledge/versions/tech-perfetto/29.md"
      migration_url: "https://api.github.com/repos/google/perfetto/releases?per_page=100&page=1"
    - major: '30'
      status: eol
      released_at: '2022-10-06'
      snapshot_path: "knowledge/versions/tech-perfetto/30.md"
      migration_url: "https://api.github.com/repos/google/perfetto/releases?per_page=100&page=1"
    - major: '31'
      status: eol
      released_at: '2022-11-09'
      snapshot_path: "knowledge/versions/tech-perfetto/31.md"
      migration_url: "https://api.github.com/repos/google/perfetto/releases?per_page=100&page=1"
    - major: '32'
      status: eol
      released_at: '2023-02-01'
      snapshot_path: "knowledge/versions/tech-perfetto/32.md"
      migration_url: "https://api.github.com/repos/google/perfetto/releases?per_page=100&page=1"
    - major: '33'
      status: eol
      released_at: '2023-03-03'
      snapshot_path: "knowledge/versions/tech-perfetto/33.md"
      migration_url: "https://api.github.com/repos/google/perfetto/releases?per_page=100&page=1"
    - major: '34'
      status: eol
      released_at: '2023-05-02'
      snapshot_path: "knowledge/versions/tech-perfetto/34.md"
      migration_url: "https://api.github.com/repos/google/perfetto/releases?per_page=100&page=1"
    - major: '35'
      status: eol
      released_at: '2023-06-08'
      snapshot_path: "knowledge/versions/tech-perfetto/35.md"
      migration_url: "https://api.github.com/repos/google/perfetto/releases?per_page=100&page=1"
    - major: '36'
      status: eol
      released_at: '2023-07-06'
      snapshot_path: "knowledge/versions/tech-perfetto/36.md"
      migration_url: "https://api.github.com/repos/google/perfetto/releases?per_page=100&page=1"
    - major: '37'
      status: eol
      released_at: '2023-08-10'
      snapshot_path: "knowledge/versions/tech-perfetto/37.md"
      migration_url: "https://api.github.com/repos/google/perfetto/releases?per_page=100&page=1"
    - major: '38'
      status: eol
      released_at: '2023-10-09'
      snapshot_path: "knowledge/versions/tech-perfetto/38.md"
      migration_url: "https://api.github.com/repos/google/perfetto/releases?per_page=100&page=1"
    - major: '39'
      status: eol
      released_at: '2023-11-15'
      snapshot_path: "knowledge/versions/tech-perfetto/39.md"
      migration_url: "https://api.github.com/repos/google/perfetto/releases?per_page=100&page=1"
    - major: '40'
      status: eol
      released_at: '2023-12-05'
      snapshot_path: "knowledge/versions/tech-perfetto/40.md"
      migration_url: "https://api.github.com/repos/google/perfetto/releases?per_page=100&page=1"
    - major: '41'
      status: unknown
      released_at: '2024-01-11'
    - major: '42'
      status: unknown
      released_at: '2024-03-05'
    - major: '43'
      status: unknown
      released_at: '2024-03-05'
    - major: '44'
      status: unknown
      released_at: '2024-04-10'
    - major: '45'
      status: unknown
      released_at: '2024-05-09'
    - major: '46'
      status: unknown
      released_at: '2024-08-05'
    - major: '47'
      status: unknown
      released_at: '2024-08-07'
    - major: '48'
      status: unknown
      released_at: '2024-10-11'
    - major: '49'
      status: unknown
      released_at: '2025-01-07'
    - major: '50'
      status: unknown
      released_at: '2025-04-22'
    - major: '51'
      status: unknown
      released_at: '2025-06-30'
    - major: '52'
      status: unknown
      released_at: '2025-09-16'
    - major: '53'
      status: unknown
      released_at: '2025-11-13'
    - major: '54'
      status: unknown
      released_at: '2026-03-02'
    - major: '55'
      status: unknown
      released_at: '2026-05-13'
    - major: '56'
      status: unknown
      released_at: '2026-06-03'
    - major: '57'
      status: unknown
      released_at: '2026-07-02'
    - major: '58'
      status: unknown
      released_at: '2026-08-24'
    - major: '59'
      status: current
      released_at: '2026-10-27'
fit:
  use_when:
    - {statement: "You need a unified timeline of CPU, memory, scheduling, and app events for a system or Android performance investigation.", evidence_ids: ["ev-002"]}
    - {statement: "You want to capture traces in production and analyse them later with SQL via trace_processor or the web UI.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You only need a quick Linux function profile; perf or async-profiler answer narrower questions with less setup.", evidence_ids: ["ev-002"]}
    - {statement: "You cannot instrument your app or enable platform tracing; Perfetto insights depend on recorded trace data.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Deep system-wide timelines queryable with SQL and a web UI, traded against instrumentation and trace-format learning curves.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:perf", relation: "alternative_to", conditions: "Both profile Linux performance; perf focuses on sampling counters and stacks, Perfetto records holistic system traces incl. Android for the web UI.", status: "verified", evidence_ids: ["ev-002"]}
  - target_id: "tech:valgrind"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Perfetto and Valgrind both profile native programs; Perfetto records holistic system traces while Valgrind instruments programs dynamically for debugging and profiling."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
  - target_id: "tech:bpftrace"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Perfetto and bpftrace both trace Linux systems; Perfetto records system traces to files for a trace viewer while bpftrace runs eBPF tracing programs on the fly."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-007"]
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process"]
  trust_notes: "Perfetto traces can contain sensitive system and app data such as process names, arguments, and logs; treat trace files as confidential and scrub before sharing."
evidence:
  - {id: "ev-001", claim: "The official google/perfetto repository publishes Perfetto under the Apache License 2.0 as a production-grade tracing and profiling stack.", source_url: "https://github.com/google/perfetto", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Perfetto documentation documents recording traces, the Perfetto SDK, trace_processor, and the web-based trace viewer.", source_url: "https://perfetto.dev/docs/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official google/perfetto release v59.1 confirms latest stable version 59.1.", source_url: "https://github.com/google/perfetto/releases/tag/v59.1", source_tier: "tier1_official_primary", version_scope: "59.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official google/perfetto releases page publishes the Perfetto release history."
    source_url: "https://github.com/google/perfetto/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official google/perfetto releases page lists versioned Perfetto releases."
    source_url: "https://github.com/google/perfetto/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Valgrind site describes Valgrind as a system for debugging and profiling Linux programs."
    source_url: "https://valgrind.org/info/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official bpftrace site presents bpftrace as dynamic tracing for Linux."
    source_url: "https://bpftrace.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check perfetto.dev before citing one."
  - "Trace categories and SQL tables differ by platform and build; confirm available data sources for your target operating system."
spec:
  interface: "cli"
  install_methods: ["binary_release", "sdk"]
  primary_workflows: ["system_trace_recording", "trace_sql_analysis", "android_performance_tracing", "profiling_timeline_viewing"]
  config_files: []
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Perfetto

## Overview
Perfetto is Google's production-grade stack for performance instrumentation and trace analysis. Applications and the platform emit events into traces that capture scheduling, CPU and memory activity, graphics, and custom application markers over time, and those traces can be inspected in a web-based viewer or queried with SQL through `trace_processor`. It comes from Android and Chrome platform tracing, so it is strongest when you need one holistic timeline across system and app behaviour rather than a single sampled profile.

## When to use
- You need a unified timeline of CPU, memory, scheduling, and app events for a system or Android performance investigation.
- You want to capture traces in production and analyse them later with SQL via trace_processor or the web UI.

## When to avoid
- You only need a quick Linux function profile; perf or async-profiler answer narrower questions with less setup.
- You cannot instrument your app or enable platform tracing; Perfetto insights depend on recorded trace data.

## Installation and setup
Get the prebuilt tools for your platform from perfetto.dev (trace_processor shown):
```bash
# Download trace_processor_shell for your OS from perfetto.dev/docs, then:
trace_processor_shell --version 2>/dev/null || echo "launch the downloaded trace_processor_shell"
```

## Configuration and usage
Record a trace with the platform tooling or SDK, then query or open it — SQL in trace_processor is the scriptable path:
```bash
trace_processor_shell -Q "SELECT COUNT(*) FROM sched" trace.pb
```

## Limitations and trade-offs
- Value depends on instrumentation: sparse events produce sparse timelines, and setting categories up takes platform knowledge.
- Trace files can be large and sensitive; storage, redaction, and sharing need deliberate handling.
- The web viewer is excellent for exploration but is not a hosted monitoring service with alerting or retention.

## Security and trust
- Traces may include command lines, file paths, and log content from the traced system; scrub or restrict them before filing bugs publicly.
- Analysis runs locally in trace_processor or your browser from a local file; only open traces from trusted sources and teams.

## Version notes
- Exact latest stable release was not pinned for this record; check perfetto.dev downloads and GitHub releases of google/perfetto.
- Perfetto is Apache-2.0 licensed; platform tracing service versions ship with the operating system on Android.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Perfetto repository and Apache-2.0 licence | github.com | 2026-12-11 |
| `ev-002` | Official Perfetto documentation | perfetto.dev | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check perfetto.dev before citing one. Trace categories and SQL tables differ by platform and build; confirm available data sources for your target operating system.
