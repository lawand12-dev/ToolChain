---
schema_version: "2.0.0"
id: "tech:gdb"
record_revision: 2
kind: "developer_tool"
name: "GDB"
aliases: ["gnu debugger"]
summary: "GNU source-level debugger for C, C++, Rust, and other compiled languages, with breakpoints, core-dump analysis, and scriptable control."
primary_category: "developer-tools"
subcategory: "debugging-profiling"
tags: ["open-source", "debugging", "cli-first", "systems-programming", "local-first", "gpl"]
maintainer:
  name: "GNU Project (Free Software Foundation)"
  type: "foundation"
  url: "https://www.sourceware.org/gdb"
links:
  official_site: "https://www.sourceware.org/gdb/"
  documentation: "https://sourceware.org/gdb/documentation/"
  repository: "https://sourceware.org/git/gitweb.cgi?p=binutils-gdb.git"
  pricing: "https://sourceware.org/gdb/bugs/"
license:
  spdx: "GPL-3.0-or-later"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "GPL-3.0-or-later licensed GNU debugger."
  status: "verified"
platforms: ["linux", "macos", "windows"]
languages: ["C", "C++"]
software_status:
  state: "active"
  note: "The standard native debugger on Linux; macOS increasingly steers native debugging to LLDB/Xcode."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "18.1"
  tracked_majors: [{"major": "18", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You debug native crashes, inspect core dumps, or set conditional breakpoints in C/C++/Rust binaries.", evidence_ids: ["ev-002"]}
    - {statement: "You automate debugging with GDB/MI or batch scripts in CI and crash-analysis pipelines.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You debug managed runtimes (JVM, .NET, Python) where language-specific debuggers give richer inspection.", evidence_ids: ["ev-002"]}
    - {statement: "You are on macOS Apple-silicon native workflows that standardise on LLDB and Xcode.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Universal native debugging and core analysis, traded against a terse CLI that most users drive through an IDE front end.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:vscode", relation: "integrates_with", conditions: "VS Code's C/C++ tooling can launch gdb as the debug backend for native Linux programs via MI/DAP adapters.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:delve", relation: "alternative_to", conditions: "Both are source-level debuggers for compiled languages; gdb is multi-language native, Delve is Go-specific.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:lldb", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "Both are source-level debuggers for compiled languages, with GDB covering many native targets and LLDB providing the LLVM debugger.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  permissions_required: ["target_process_control", "filesystem_read"]
  trust_notes: "Debugging runs the target under your privileges and can load arbitrary init files; use `-nx` in scripts and never debug untrusted binaries casually."
evidence:
  - {id: "ev-001", claim: "The GNU project page at sourceware.org describes GDB and links its documentation; GDB is distributed under GPLv3-or-later terms in its COPYING file.", source_url: "https://www.sourceware.org/gdb/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official GDB documentation covers breakpoints, core files, remote debugging, and the GDB/MI machine interface.", source_url: "https://sourceware.org/gdb/documentation/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 18.1 confirmed via Official GDB download page: 'The most recent release (GDB 18.1)'. (accessed 2026-12-12).", "source_url": "https://www.sourceware.org/gdb/download/", "source_tier": "tier1_official_primary", "version_scope": "18.1", "observed_at": "2026-12-12"}
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; distro and sourceware releases move independently."
  - "macOS support status varies by architecture and macOS version; verify LLDB versus gdb availability on the target Mac."
spec:
  interface: "cli"
  install_methods: ["apt", "dnf", "homebrew", "winget", "source_build"]
  primary_workflows: ["native_debugging", "core_dump_analysis", "remote_debugging", "automated_debug_scripts"]
  config_files: ["~/.gdbinit"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: true
---

# GDB

## Overview

GDB is the GNU debugger: a source-level, scriptable debugger for native binaries. It sets breakpoints and watchpoints, examines frames and registers, loads core dumps, attaches to running processes, and supports remote targets over gdbserver. Most developers meet it through an IDE, but its batch and MI interfaces make it the backbone of native crash workflows.

## When to use

- You debug native crashes, inspect core dumps, or set conditional breakpoints in C/C++/Rust binaries.
- You automate debugging with GDB/MI or batch scripts in CI and crash-analysis pipelines.

## When to avoid

- You debug managed runtimes (JVM, .NET, Python) where language-specific debuggers give richer inspection.
- You are on macOS Apple-silicon native workflows that standardise on LLDB and Xcode.

## Installation and setup

Install GDB from your package manager:

```bash
sudo apt install gdb
gdb --version
```

## Configuration and usage

Compile with debug symbols, then debug a crash or set a breakpoint:

```bash
cc -g -O0 -o app app.c
gdb --args ./app input.txt
# inside gdb:  break app.c:42
#              run
#              bt
```

For core dumps: `gdb ./app core` then `bt` gives the crashing stack. Add `-g3` to preserve macro information when needed.

## Limitations and trade-offs

- Native-only perspective: managed runtimes need their own debuggers for object inspection.
- Optimised builds (-O2+) can show `<optimized out>` values and inlined frames.
- macOS increasingly favours LLDB; some gdb features and ports lag on Apple platforms.

## Security and trust

- GDB loads `~/.gdbinit` and project `.gdbinit`-style files can auto-load in some configurations; use `-nx` for untrusted trees.
- Attaching gdb needs ptrace permissions (often root/CAP_SYS_PTRACE); restrict who can attach on shared hosts.

## Version notes

- Exact latest stable release was not pinned for this record; check sourceware.org/gdb for the current release.
- Licence is GPL-3.0-or-later per the project's COPYING file.

## Sources and unknowns

| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official GDB project page and GPL licence | www.sourceware.org | 2026-12-11 |
| `ev-002` | Official GDB documentation | sourceware.org | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; distro and sourceware releases move independently. macOS support status varies by architecture and macOS version; verify LLDB versus gdb availability on the target Mac.
