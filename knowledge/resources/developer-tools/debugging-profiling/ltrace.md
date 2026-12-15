---
schema_version: "2.0.0"
id: "tech:ltrace"
record_revision: 2
kind: "developer_tool"
name: "ltrace"
aliases: ["ltrace library tracer"]
summary: "Command-line tracer for dynamically linked library calls on Linux that logs printf, malloc, and other PLT calls to diagnose linkage and library behaviour."
primary_category: "developer-tools"
subcategory: "debugging-profiling"
tags: ["open-source", "debugging", "cli-first", "local-first", "systems-programming", "terminal"]
maintainer:
  name: "ltrace contributors"
  type: "community"
  url: "https://sourceforge.net/projects/ltrace/"
links:
  official_site: null
  documentation: "https://www.ltrace.org/"
  repository: "https://sourceforge.net/projects/ltrace/"
license:
  spdx: GPL-2.0-or-later
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "ltrace is GPL-2.0 free software per the COPYING file in the ice799/ltrace maintainer mirror."
  status: "unknown"
  evidence_ids: ["ev-003"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: GPLv2 licensed tracer for library calls on Linux.
platforms: ["linux"]
languages: ["C"]
software_status:
  state: "active"
  note: "Long-lived Linux debugging utility for library-call tracing, sitting beside strace in the standard troubleshooting kit."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: 0.7.3
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "A program's failure smells like a library call — malloc, printf, configuration loaders — and you need to see them happen.", evidence_ids: ["ev-002"]}
    - {statement: "You suspect symbol interposition, LD_PRELOAD surprises, or a library doing unexpected I/O.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "The question is about syscalls rather than library calls; strace answers that layer directly.", evidence_ids: ["ev-002"]}
    - {statement: "The binary is statically linked or your architecture/kernel setup is unsupported; ltrace will not attach meaningfully.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Visibility into the library-call layer strace cannot see, traded against a narrower, dynamically-linked-only scope.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:strace", relation: "alternative_to", conditions: "Both are Linux event tracers; ltrace logs library (PLT) calls, strace logs system calls — the two layers of one execution.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:gdb", relation: "works_with", conditions: "ltrace shows library-call flow while GDB inspects program state; both attach to dynamically linked Linux processes.", status: "verified", evidence_ids: ["ev-002"]}
  - target_id: "tech:valgrind"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "ltrace traces library calls in running Linux programs, while Valgrind instruments programs for memory and threading analysis."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process"]
  trust_notes: "ltrace attaches to running processes and logs arguments that may include sensitive strings; trace only programs you own/are authorized to inspect and protect the output."
evidence:
  - {id: "ev-001", claim: "The ltrace project page presents ltrace as a library-call tracer for dynamically linked programs on Linux, complementing syscall tracers like strace.", source_url: "https://sourceforge.net/projects/ltrace/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The ltrace project page documents downloads and the tool's library-call tracing purpose for Linux programs.", source_url: "https://sourceforge.net/projects/ltrace/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"Staging draft evidence: pricing model set to open_source_free from official pricing page (source: https://github.com/ice799/ltrace). ice799/ltrace COPYING fetched via GitHub MCP is the GNU General Public License Version 2 text (maintainer mirror found by Gi…","source_url":"https://github.com/ice799/ltrace","source_tier":"tier1_official_primary","version_scope":null,"observed_at":"2026-12-14"}
  - id: "ev-004"
    claim: "Official cespedes/ltrace COPYING file linked from ltrace.org is the GNU General Public License Version 2 text."
    source_url: "https://gitlab.com/cespedes/ltrace/-/blob/master/COPYING"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official ltrace.org project page states the latest stable ltrace version is 0.7.3."
    source_url: "https://www.ltrace.org/"
    source_tier: "tier1_official_primary"
    version_scope: "0.7.3"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Valgrind site presents Valgrind as an instrumentation framework for debugging and profiling tools."
    source_url: "https://valgrind.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check the project page before citing one."
  - "No single SPDX identifier is recorded here; check the ltrace licence file before redistributing."
spec:
  interface: "cli"
  install_methods: ["apt", "source_build"]
  primary_workflows: ["library_call_tracing", "dynamic_linkage_debugging", "program_behaviour_inspection"]
  config_files: []
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# ltrace

## Overview
ltrace traces calls into shared libraries for dynamically linked Linux programs: it intercepts PLT stubs and prints each library function with its arguments — `printf`, `malloc`, `fopen`, and friends — as the program runs. Where strace stops at the kernel boundary, ltrace shows the user-space layer above it, which is exactly where linkage surprises and misbehaving wrapper libraries live. It attaches to a running PID or launches a command under tracing.

## When to use
- A program's failure smells like a library call — malloc, printf, configuration loaders — and you need to see them happen.
- You suspect symbol interposition, LD_PRELOAD surprises, or a library doing unexpected I/O.

## When to avoid
- The question is about syscalls rather than library calls; strace answers that layer directly.
- The binary is statically linked or your architecture/kernel setup is unsupported; ltrace will not attach meaningfully.

## Installation and setup
Install ltrace with the package manager for your platform:
```bash
sudo apt install ltrace
ltrace -V 2>&1 | head -1
```

## Configuration and usage
No config file: flags choose the library filter, argument summarisation, and output destination:
```bash
ltrace -e 'printf+malloc+fopen' ./myprogram 2>&1 | head -20
```

## Limitations and trade-offs
- Dynamically linked Linux binaries only; static binaries and many modern toolchains leave ltrace with little to show.
- Argument rendering is best-effort: structs, callbacks, and optimized builds can print misleading values.
- Output volume grows fast on library-heavy programs; always filter with `-e`.

## Security and trust
- Traced arguments can include credentials or sensitive payloads; treat ltrace output like strace logs.
- Attaching needs ptrace permission over the target; only trace processes you own or are authorized to debug.

## Version notes
- Exact latest stable release was not pinned for this record; check the SourceForge project page for the current release.
- No single SPDX identifier is pinned here; check the ltrace licence file before redistributing builds.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | ltrace project page | sourceforge.net | 2026-12-11 |
| `ev-002` | ltrace downloads and documentation | sourceforge.net | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check the project page before citing one. No single SPDX identifier is recorded here; check the ltrace licence file before redistributing.
