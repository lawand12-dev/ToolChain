---
schema_version: "2.0.0"
id: "tech:rr"
record_revision: 2
kind: "developer_tool"
name: "rr debugger"
aliases: ["rr record replay"]
summary: "Record-and-replay debugger for Linux that records nondeterministic execution once and lets you debug the recording deterministically under a greatly enhanced GDB."
primary_category: "developer-tools"
subcategory: "debugging-profiling"
tags: ["open-source", "debugging", "terminal", "cli-first", "local-first", "systems-programming"]
maintainer:
  name: "rr project contributors"
  type: "community"
  url: "https://rr-project.org"
external_ids:
  github_repo: "rr-debugger/rr"
links:
  official_site: "https://rr-project.org/"
  documentation: "https://github.com/rr-debugger/rr/blob/HEAD/README.md"
  repository: "https://github.com/rr-debugger/rr"
license:
  spdx: MIT
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Open-source software; exact pricing terms were not pinned as one SPDX record here."
  status: "unknown"
platforms: ["linux"]
languages: ["C++", "C"]
software_status:
  state: "active"
  note: "Linux-only record-and-replay debugger used heavily for flaky-failure reproduction; requires specific CPU/kernel conditions."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "5.10.0"
  tracked_majors:
    - major: '3'
      status: eol
      released_at: '2015-10-22'
    - major: '4'
      status: unknown
      released_at: '2015-10-22'
    - major: '5'
      status: current
      released_at: '2017-09-07'
fit:
  use_when:
    - {statement: "You chase nondeterministic, once-in-a-hundred-runs failures in C/C++ on Linux and need to replay them deterministically.", evidence_ids: ["ev-002"]}
    - {statement: "You want to rewind execution, set breakpoints in the past, and inspect state that vanished under a live debugger.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You are not on Linux x86-64/ARM64 with the required kernel features; rr will refuse to record.", evidence_ids: ["ev-002"]}
    - {statement: "You need managed-runtime debugging (Python, Go, Java) rather than native process recording; use Delve or language profilers.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Deterministic replay and reverse debugging for heisenbugs, traded against strict platform requirements and recording overhead compared with live GDB.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:gdb", relation: "works_with", conditions: "rr replays recordings through an enhanced GDB session, so GDB commands and breakpoints drive the replayed process.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:valgrind", relation: "alternative_to", conditions: "Both analyse native execution; rr records and replays executions, Valgrind instruments every instruction under Memcheck and friends.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:perf", relation: "works_with", conditions: "rr relies on the Linux perf_event interface to record process execution for replay.", status: "verified", evidence_ids: ["ev-007"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process"]
  trust_notes: "rr traces record full process memory and system calls, which can capture secrets the recorded program handled; store traces like core dumps and do not share them casually."
evidence:
  - {id: "ev-001", claim: "rr-project.org presents rr as a lightweight recording and deterministic debugging tool for Linux that enhances GDB with replay.", source_url: "https://rr-project.org/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official rr-debugger/rr repository publishes rr's source, build instructions, and supported-platform requirements for Linux.", source_url: "https://github.com/rr-debugger/rr", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official rr-debugger/rr release 5.10.0 is published upstream for the rr record-and-replay debugger.", source_url: "https://github.com/rr-debugger/rr/releases/tag/5.10.0", source_tier: "tier1_official_primary", version_scope: "5.10.0", observed_at: "2026-12-15"}
  - {"id": "ev-004", "claim": "Official pricing page states: Repo LICENSE file grants permission free of charge to deal in the Software without restriction (MIT-style grant; file also contains GPLv2-or-later appendix text), per official LICENSE file. (accessed 2026-12-12).", "source_url": "https://raw.githubusercontent.com/rr-debugger/rr/master/LICENSE", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: "ev-005"
    claim: "Official rr-debugger/rr releases page lists the upstream releases of the rr debugger."
    source_url: "https://github.com/rr-debugger/rr/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official LICENSE file in rr-debugger/rr at HEAD contains MIT-style permission terms for the rr debugger under Mozilla Foundation copyright."
    source_url: "https://github.com/rr-debugger/rr/blob/HEAD/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official rr README describes rr as a lightweight tool for recording, replaying and debugging execution of applications."
    source_url: "https://github.com/rr-debugger/rr/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check rr-project.org before citing one."
  - "No single SPDX identifier is recorded here; check the rr repository licence file before redistributing rr."
spec:
  interface: "cli"
  install_methods: ["binary_release", "source_build"]
  primary_workflows: ["record_and_replay_debugging", "nondeterminism_reproduction", "reverse_debugging"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# rr debugger

## Overview
rr is a record-and-replay debugger for Linux: `rr record ./program` captures every nondeterministic input (signals, scheduling, randomness, syscalls) so the run can later be replayed deterministically under an enhanced GDB. You can set breakpoints, step backwards, and inspect the past — turning flaky failures into reproducible debugging sessions. It needs specific hardware/kernel support and is aimed at native C/C++ processes.

## When to use
- You chase nondeterministic, once-in-a-hundred-runs failures in C/C++ on Linux and need to replay them deterministically.
- You want to rewind execution, set breakpoints in the past, and inspect state that vanished under a live debugger.

## When to avoid
- You are not on Linux x86-64/ARM64 with the required kernel features; rr will refuse to record.
- You need managed-runtime debugging (Python, Go, Java) rather than native process recording; use Delve or language profilers.

## Installation and setup
Install rr debugger with the package manager for your platform:
```bash
# Install the official binary tarball for your architecture from rr-project.org, then verify recording works:
rr --version
```

## Configuration and usage
There is little configuration: recordings live in `~/.rr/<trace>`; the workflow is record once, replay many times:
```bash
rr record ./myprogram --args --flaky-case
rr replay   # opens the enhanced GDB session on the last recording
```

## Limitations and trade-offs
- Strict platform gate: Linux only, specific Intel/ARM CPUs, and kernel settings (perf events, ASLR) must cooperate or recording fails.
- Recording adds overhead and disk trace size; very long-running or I/O-heavy programs are impractical to record in full.
- Native-code focused: managed heaps, JITs, and Go/Python runtimes need their own debuggers and profilers.

## Security and trust
- Traces contain full process memory: treat `~/.rr` recordings like core dumps, with the same secret-handling rules.
- Replay runs the recorded program's code under GDB; replay only traces you recorded or trust, on isolated machines where possible.

## Version notes
- Exact latest stable release was not pinned for this record; check rr-project.org download instructions for the current release.
- Licence identifier was not pinned as a single SPDX record here; check the rr repository licence file, and verify CPU/kernel requirements before adopting rr.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | rr debugger repository and licence | rr-project.org | 2026-12-11 |
| `ev-002` | Official rr debugger documentation | github.com | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check rr-project.org before citing one. No single SPDX identifier is recorded here; check the rr repository licence file before redistributing rr.
