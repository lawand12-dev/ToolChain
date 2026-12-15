---
schema_version: "2.0.0"
id: "tech:strace"
record_revision: 2
kind: "developer_tool"
name: "strace"
aliases: ["strace tracer"]
summary: "Linux syscall tracer that attaches to a process and prints every system call in sequence, revealing files, network, and process behaviour."
primary_category: "developer-tools"
subcategory: "debugging-profiling"
tags: ["open-source", "debugging", "cli-first", "systems-programming", "local-first", "observability"]
maintainer:
  name: "strace contributors"
  type: "community"
  url: "https://strace.io"
external_ids:
  github_repo: "strace/strace"
links:
  official_site: "https://strace.io/"
  documentation: "https://github.com/strace/strace/blob/HEAD/README.md"
  repository: "https://github.com/strace/strace"
  changelog: "https://github.com/strace/strace/releases"
license:
  spdx: "BSD-3-Clause"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "BSD-3-Clause licensed open-source syscall tracer."
  status: "verified"
platforms: ["linux"]
languages: ["C"]
software_status:
  state: "active"
  note: "The standard Linux strace tool; it needs ptrace permission and slows the traced process noticeably under load."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "7.3"
  tracked_majors:
    - major: '4'
      status: eol
      released_at: '2017-01-17'
    - major: '5'
      status: eol
      released_at: '2019-03-19'
      snapshot_path: "knowledge/versions/tech-strace/5.md"
      migration_url: "https://api.github.com/repos/strace/strace/releases?per_page=100&page=1"
    - major: '6'
      status: unknown
      released_at: '2022-10-29'
    - major: '7'
      status: current
      released_at: '2026-04-26'
fit:
  use_when:
    - {statement: "A program fails mysteriously and you need to see which open, connect, exec, or permission syscall fails.", evidence_ids: ["ev-002"]}
    - {statement: "You verify what files and sockets a binary actually touches before trusting it in production.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need low-overhead continuous production profiling, where eBPF tools such as bpftrace fit better.", evidence_ids: ["ev-002"]}
    - {statement: "You trace across non-Linux systems, where platform-specific tracers apply.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Complete ground truth of a process's kernel interactions, traded against heavy execution slowdown and root-scale permissions.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:perf", relation: "works_with", conditions: "perf profiles where time goes while strace shows which syscalls a process makes; the two are complementary diagnostics.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:gdb", relation: "works_with", conditions: "strace shows the system calls a process makes while gdb inspects process state and execution at breakpoints.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:ltrace", relation: "alternative_to", conditions: "strace traces system calls while ltrace traces library calls made by a process.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  permissions_required: ["target_process_control", "ptrace_attach"]
  trust_notes: "strace needs CAP_SYS_PTRACE or root-equivalent rights; restrict it to trusted operators and hosts."
evidence:
  - {id: "ev-001", claim: "The official strace/strace repository publishes strace under the BSD 3-clause licence terms in its COPYING file.", source_url: "https://github.com/strace/strace", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official strace project site describes strace as a diagnostic and debugging syscall tracer for Linux processes.", source_url: "https://strace.io/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official strace/strace release v7.3 confirms strace version 7.3.", "source_url": "https://github.com/strace/strace/releases/tag/v7.3", "source_tier": "tier1_official_primary", "version_scope": "7.3", "observed_at": "2026-12-15"}
  - id: "ev-004"
    claim: "Official strace/strace releases page publishes the 7.x release history used for tracked majors."
    source_url: "https://github.com/strace/strace/releases"
    source_tier: "tier1_official_primary"
    version_scope: "7.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official strace/strace releases page lists versioned strace releases."
    source_url: "https://github.com/strace/strace/releases"
    source_tier: "tier1_official_primary"
    version_scope: "7.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; distro packages move independently."
spec:
  interface: "cli"
  install_methods: ["apt", "dnf", "pacman", "source_build"]
  primary_workflows: ["syscall_tracing", "failure_diagnosis", "security_behaviour_audit"]
  config_files: []
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# strace

## Overview
strace attaches to a Linux process with ptrace and prints every system call with arguments and return values as they happen. It is the first tool reached for when a binary dies on file permissions, missing libraries, or network failures, because it shows the kernel-level truth of what the program attempted.

## When to use
- A program fails mysteriously and you need to see which open, connect, exec, or permission syscall fails.
- You verify what files and sockets a binary actually touches before trusting it in production.

## When to avoid
- You need low-overhead continuous production profiling, where eBPF tools such as bpftrace fit better.
- You trace across non-Linux systems, where platform-specific tracers apply.

## Installation and setup
Install strace from your distro:
```bash
sudo apt install strace
strace -V
```

## Configuration and usage
Trace a command and follow forks; filter to file syscalls for the classic failure hunt:
```bash
strace -f -e trace=file ./app 2>&1 | head -n 100
# full trace to a file: strace -o trace.txt ./app
```

## Limitations and trade-offs
- Tracing can slow a process by orders of magnitude; never leave strace on production hot paths.
- Output volume is enormous on busy programs; always filter with -e or -p and head/tail.
- ptrace scope policies (yama) may block attaching to non-child processes without privileges.

## Security and trust
- Any user who can strace a process can read its file accesses and data; treat tracing rights as sensitive.
- Trace output can contain secrets from arguments and buffers; redact before sharing issue reports.

## Version notes
- Exact latest stable release was not pinned for this record; check strace.io or GitHub releases (BSD-3-Clause).
- Decoder coverage for new syscalls lands in minors; keep the distro package reasonably current.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | strace repository and BSD licence | github.com | 2026-12-11 |
| `ev-002` | Official strace project site | strace.io | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; distro packages move independently.
