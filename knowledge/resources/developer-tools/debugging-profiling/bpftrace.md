---
schema_version: "2.0.0"
id: "tech:bpftrace"
record_revision: 2
kind: "developer_tool"
name: "bpftrace"
aliases: ["bpftrace tracer"]
summary: "High-level tracing language for Linux eBPF that runs one-liner and scripted probes on kernel and userspace events without recompiling probes."
primary_category: "developer-tools"
subcategory: "debugging-profiling"
tags: ["open-source", "debugging", "observability", "systems-programming", "cli-first", "local-first"]
maintainer:
  name: "bpftrace contributors"
  type: "community"
  url: "https://github.com/bpftrace"
external_ids:
  github_repo: "bpftrace/bpftrace"
links:
  official_site: "https://bpftrace.org/"
  documentation: "https://github.com/bpftrace/bpftrace/blob/master/README.md"
  repository: "https://github.com/bpftrace/bpftrace"
  changelog: "https://github.com/bpftrace/bpftrace/releases"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0-licensed open-source eBPF tracing tool."
  status: "verified"
platforms: ["linux"]
languages: ["C++"]
software_status:
  state: "active"
  note: "AWK-inspired eBPF front end for tracing kernel tracepoints, kprobes, and USDT probes on production Linux systems."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.27.1"
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2019-01-06"
fit:
  use_when:
    - {statement: "You need production-safe, low-overhead tracing of syscalls, latency, or kernel events with eBPF one-liners.", evidence_ids: ["ev-002"]}
    - {statement: "You want AWK-style probes over tracepoints and USDT without writing and loading raw eBPF C.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your kernel lacks eBPF/BTF support or you trace non-Linux systems.", evidence_ids: ["ev-002"]}
    - {statement: "You need a permanent always-on observability agent rather than ad-hoc diagnostic probes.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Programmable low-overhead production tracing, traded against kernel-version and privilege requirements.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:perf", relation: "works_with", conditions: "perf samples and profiles CPU behaviour while bpftrace traces discrete kernel and userspace events on demand.", status: "verified", evidence_ids: ["ev-002"]}
  - target_id: "tech:llvm"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "bpftrace uses LLVM as its compiler backend to compile tracing programs."
    status: "verified"
    evidence_ids: ["ev-005"]
  - target_id: "tech:dtrace"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "bpftrace is an eBPF-based tracing language in the DTrace and SystemTap predecessor tradition; DTrace traces via kernel probes while bpftrace compiles to eBPF on Linux."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
security:
  execution_model: "local_code"
  permissions_required: ["ebpf_program_load", "root_capabilities"]
  trust_notes: "bpftrace programs load into the kernel; run them as root only on hosts you control and review probe scripts like production code."
evidence:
  - {id: "ev-001", claim: "The official bpftrace/bpftrace repository publishes bpftrace under the Apache-2.0 licence in its LICENSE file.", source_url: "https://github.com/bpftrace/bpftrace", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official bpftrace README documents the tracing language, probes, one-liners, and installation requirements.", source_url: "https://github.com/bpftrace/bpftrace/blob/master/README.md", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official bpftrace/bpftrace release v0.27.1 publishes bpftrace version 0.27.1.", source_url: "https://github.com/bpftrace/bpftrace/releases/tag/v0.27.1", source_tier: "tier1_official_primary", version_scope: "0.27.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official bpftrace/bpftrace releases page publishes the bpftrace release history used for tracked majors."
    source_url: "https://github.com/bpftrace/bpftrace/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official bpftrace README states bpftrace uses LLVM as a compiler backend."
    source_url: "https://github.com/bpftrace/bpftrace/blob/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official bpftrace README states the bpftrace language is inspired by awk, C, and predecessor tracers such as DTrace and SystemTap."
    source_url: "https://github.com/bpftrace/bpftrace/blob/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; distro packages lag upstream."
  - "Kernel BTF and eBPF feature availability varies by distro kernel; verify probe support on the target host."
spec:
  interface: "cli"
  install_methods: ["apt", "dnf", "pacman", "source_build"]
  primary_workflows: ["kernel_tracing", "latency_investigation", "syscall_and_io_tracing"]
  config_files: []
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# bpftrace

## Overview
bpftrace is a high-level tracing language for Linux eBPF, with syntax inspired by AWK and DTrace. A one-liner can attach to tracepoints, function probes, or userspace USDT probes, aggregate counts or latency histograms in-kernel, and print only the summary — making production kernel debugging practical without bespoke eBPF programs.

## When to use
- You need production-safe, low-overhead tracing of syscalls, latency, or kernel events with eBPF one-liners.
- You want AWK-style probes over tracepoints and USDT without writing and loading raw eBPF C.

## When to avoid
- Your kernel lacks eBPF/BTF support or you trace non-Linux systems.
- You need a permanent always-on observability agent rather than ad-hoc diagnostic probes.

## Installation and setup
Install bpftrace from your distro (kernel with eBPF/BTF required):
```bash
sudo apt install bpftrace
bpftrace --version
```

## Configuration and usage
A classic one-liner traces file opens by process:
```bash
sudo bpftrace -e 'tracepoint:syscalls:sys_enter_openat { printf("%s %s\n", comm, str(args->filename)); }'
```

## Limitations and trade-offs
- Kernels without BTF or sufficient eBPF features cannot run many probes.
- Probes run with kernel privileges; a careless script can flood output or perturb latency.
- Userspace symbols need debuginfo or USDT probes to be useful.

## Security and trust
- Treat bpftrace scripts as production code: they execute in kernel context with root rights.
- Sniffing arguments can capture passwords and tokens; filter and expire traces deliberately.

## Version notes
- Exact latest stable release was not pinned for this record; releases are published on GitHub (Apache-2.0).
- Language features and probe names evolve; test one-liners copied from blogs on a staging host first.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | bpftrace repository and Apache-2.0 licence | github.com | 2026-12-11 |
| `ev-002` | Official bpftrace README | github.com | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; distro packages lag upstream. Kernel BTF and eBPF feature availability varies by distro kernel; verify probe support on the target host.
