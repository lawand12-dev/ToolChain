---
schema_version: "2.0.0"
id: "tech:lldb"
record_revision: 2
kind: "developer_tool"
name: "LLDB"
aliases: ["lldb debugger"]
summary: "LLVM native debugger for C, C++, Rust, Swift, and other compiled languages, with a Python API and the debug backend behind Xcode."
primary_category: "developer-tools"
subcategory: "debugging-profiling"
tags: ["open-source", "debugging", "cli-first", "systems-programming", "local-first"]
maintainer:
  name: "LLVM Project"
  type: "foundation"
  url: "https://llvm.org"
links:
  official_site: "https://lldb.llvm.org/"
  documentation: "https://lldb.llvm.org/use/tutorial.html"
license:
  spdx: "Apache-2.0 WITH LLVM-exception"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 with LLVM-exception licensed open-source debugger."
  status: "verified"
platforms: ["linux", "macos", "windows"]
languages: ["C++", "Python"]
software_status:
  state: "active"
  note: "The standard native debugger on macOS via Xcode and a component of the LLVM toolchain on Linux and Windows."
verification:
  status: "verified"
  last_verified_at: "2026-12-16"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: null
  tracked_majors: []
fit:
  use_when:
    - {statement: "You debug native crashes or set conditional breakpoints in C, C++, Rust, or Swift binaries.", evidence_ids: ["ev-002"]}
    - {statement: "You are on macOS workflows that standardise on Xcode and LLDB, or automate debugging via its Python API.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You debug managed runtimes (JVM, .NET, Python) where language-specific debuggers give richer inspection.", evidence_ids: ["ev-002"]}
    - {statement: "You need GDB-specific MI tooling or features your scripts already target.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Modern LLVM-native debugging with a strong Python API, traded against command differences from GDB-trained muscle memory.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:gdb", relation: "alternative_to", conditions: "Both are source-level native debuggers; LLDB is LLVM-centred and default on macOS, GDB is the GNU multi-target debugger.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:vscode", relation: "integrates_with", conditions: "VS Code native debugging can use LLDB-based adapters as the backend for C, C++, and Rust programs.", status: "verified", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  permissions_required: ["target_process_control", "filesystem_read"]
  trust_notes: "LLDB loads init files and Python scripts with user privileges; use a clean config when debugging untrusted binaries."
evidence:
  - {id: "ev-001", claim: "The official LLDB site at lldb.llvm.org describes LLDB as part of the LLVM Project, licensed under Apache-2.0 with the LLVM exception.", source_url: "https://lldb.llvm.org/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official LLDB documentation covers the tutorial, breakpoints, expressions, scripting, and command structure.", source_url: "https://lldb.llvm.org/use/tutorial.html", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "The Python Reference page states the entire LLDB API is available as Python functions through a script bridging interface, used interactively or to build Python apps.", source_url: "https://lldb.llvm.org/use/python-reference.html", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-16"}
  - {id: "ev-004", claim: "The Python API page documents lldb package classes such as SBAddress, SBModule, and SBMemoryRegionInfo with their class descriptions.", source_url: "https://lldb.llvm.org/python_api.html", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-16"}
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; LLDB ships with LLVM and Xcode releases."
  - "The shared LLVM repository is recorded under tech:llvm in this catalog, so no second repository link is used here."
spec:
  interface: "cli"
  install_methods: ["apt", "dnf", "homebrew", "xcode", "llvm_release"]
  primary_workflows: ["native_debugging", "core_dump_analysis", "python_scripted_debugging"]
  config_files: ["~/.lldbinit"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: true
---

# LLDB

## Overview
LLDB is the LLVM Project's native debugger: a source-level, scriptable debugger for C, C++, Objective-C, Swift, Rust, and other compiled languages. It powers Xcode debugging on macOS and ships with LLVM toolchains elsewhere, exposing an expressive command set plus a full Python API.

## When to use
- You debug native crashes or set conditional breakpoints in C, C++, Rust, or Swift binaries.
- You are on macOS workflows that standardise on Xcode and LLDB, or automate debugging via its Python API.

## When to avoid
- You debug managed runtimes (JVM, .NET, Python) where language-specific debuggers give richer inspection.
- You need GDB-specific MI tooling or features your scripts already target.

## Installation and setup
Install the LLVM toolchain (macOS users get LLDB with Xcode):
```bash
brew install llvm
lldb --version
```

## Configuration and usage
Compile with debug symbols, then drive LLDB at the prompt:
```bash
cc -g -O0 -o app app.c
lldb -- ./app input.txt
# inside lldb:  breakpoint set -f app.c -l 42
#               run
#               bt
```

## Limitations and trade-offs
- Command syntax differs from GDB (`breakpoint set` vs `break`), so scripts do not port verbatim.
- Optimised builds can show unavailable variables and inlined frames, as with any native debugger.
- Some embedded and exotic targets remain better served by GDB or vendor probes.

## Security and trust
- LLDB can auto-load `~/.lldbinit` and Python; avoid loading scripts when inspecting untrusted binaries.
- Attaching to processes needs ptrace permissions; restrict who can debug shared production hosts.

## Version notes
- Exact latest stable release was not pinned for this record; LLDB versions track LLVM and Xcode releases.
- Licence is Apache-2.0 with the LLVM exception for the LLVM project code.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official LLDB site and LLVM licence | lldb.llvm.org | 2026-12-11 |
| `ev-002` | Official LLDB tutorial documentation | lldb.llvm.org | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; LLDB ships with LLVM and Xcode releases. The shared LLVM repository is recorded under tech:llvm in this catalog, so no second repository link is used here.
