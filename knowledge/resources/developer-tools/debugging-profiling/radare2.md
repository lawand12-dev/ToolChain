---
schema_version: "2.0.0"
id: "tech:radare2"
record_revision: 2
kind: "developer_tool"
name: "radare2"
aliases: ["r2"]
summary: "UNIX-like reverse engineering framework and CLI for analysing binaries with disassembly, debugging, patching, and scripting across architectures and formats."
primary_category: "developer-tools"
subcategory: "debugging-profiling"
tags: ["open-source", "cli-first", "security", "systems-programming", "cross-platform", "extensible"]
maintainer:
  name: "radare2 contributors"
  type: "community"
  url: "https://radare2.com/"
external_ids:
  github_repo: "radareorg/radare2"
links:
  official_site: "https://radare2.com/"
  documentation: https://www.radare.org
  repository: "https://github.com/radareorg/radare2"
license:
  spdx: "BSD-3-Clause"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "BSD-3-Clause open-source software."
  status: "verified"
platforms: ["linux", "macos", "windows"]
languages: ["C"]
software_status:
  state: "active"
  replaced_by: null
  note: "Long-running CLI reverse-engineering framework (r2) with libraries, tools, and plugins for binary analysis and patching."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "6.2.6"
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2013-11-11'
    - major: '1'
      status: eol
      released_at: '2016-11-09'
      snapshot_path: "knowledge/versions/tech-radare2/1.md"
      migration_url: "https://api.github.com/repos/radareorg/radare2/releases?per_page=100&page=1"
    - major: '2'
      status: eol
      released_at: '2017-10-10'
      snapshot_path: "knowledge/versions/tech-radare2/2.md"
      migration_url: "https://api.github.com/repos/radareorg/radare2/releases?per_page=100&page=1"
    - major: '3'
      status: eol
      released_at: '2018-10-15'
      snapshot_path: "knowledge/versions/tech-radare2/3.md"
      migration_url: "https://api.github.com/repos/radareorg/radare2/releases?per_page=100&page=1"
    - major: '4'
      status: eol
      released_at: '2019-10-28'
      snapshot_path: "knowledge/versions/tech-radare2/4.md"
      migration_url: "https://api.github.com/repos/radareorg/radare2/releases?per_page=100&page=1"
    - major: '5'
      status: unknown
      released_at: '2020-12-21'
    - major: '6'
      status: current
      released_at: '2025-07-30'
fit:
  use_when:
    - {statement: "You analyse unfamiliar binaries from the command line and need disassembly, xrefs, debugging, and patching in one scriptable tool.", evidence_ids: ["ev-002"]}
    - {statement: "You want an open-source, cross-architecture analysis framework you can automate in CI or scripts.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a polished graphical decompiler-first workflow; Ghidra's GUI and decompiler suit interactive study better.", evidence_ids: ["ev-002"]}
    - {statement: "You only need to debug running code with source-level stepping; GDB or LLDB answer that more directly.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Scriptable, lightweight, cross-platform binary analysis with patching, traded against a steep CLI learning curve and no first-class decompiler GUI.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:gdb", relation: "alternative_to", conditions: "Both inspect native code at assembly level; GDB is a source-focused live debugger, radare2 is a binary-analysis and patching framework with a debugger.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:ghidra", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "Radare2 and Ghidra both support binary reverse engineering; radare2 is CLI-first while Ghidra provides a graphical analyser.", status: "conditional", evidence_ids: ["ev-001", "ev-007"]}
  - {target_id: "tech:lldb", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "Radare2 includes a debugger and LLDB is a native debugger; both inspect native processes during analysis.", status: "conditional", evidence_ids: ["ev-001", "ev-008"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process"]
  trust_notes: "radare2 can patch binaries and run r2 scripts and plugins locally; open only authorized samples and review scripts before execution. Authorized analysis only: use on binaries/systems you own or are permitted to test, in isolated labs where appropriate."
evidence:
  - {id: "ev-001", claim: "The official radareorg/radare2 repository describes r2 as a UNIX-like reverse engineering framework with libraries, tools and plugins, published under BSD-3-Clause terms.", source_url: "https://github.com/radareorg/radare2", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official radare2 site describes radare2 as a free, lightweight, scriptable tool for security researchers and malware analysts.", source_url: "https://radare2.com/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official radareorg/radare2 release 6.2.6 confirms radare2 version 6.2.6.", source_url: "https://github.com/radareorg/radare2/releases/tag/6.2.6", source_tier: "tier1_official_primary", version_scope: "6.2.6", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official radare2 README describes radare2 as a UNIX-like reverse engineering framework for analysing binaries."
    source_url: "https://github.com/radareorg/radare2/blob/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official radareorg/radare2 releases page publishes the radare2 release history."
    source_url: "https://github.com/radareorg/radare2/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official radareorg/radare2 repository contains radare2 framework libraries, tools and plugins."
    source_url: "https://github.com/radareorg/radare2"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Ghidra site presents Ghidra as a software reverse engineering framework from the NSA."
    source_url: "https://ghidra-sre.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official LLDB site presents LLDB as a debugger for C, C++ and other native languages."
    source_url: "https://lldb.llvm.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check the official site before citing one."
  - "Decompiler capability is not radare2's core; pair it with a decompiler when high-level recovered code is required."
spec:
  interface: "cli"
  install_methods: ["package_manager", "binary_release", "source_build"]
  primary_workflows: ["binary_disassembly", "reverse_engineering_analysis", "binary_patching", "scriptable_binary_inspection"]
  config_files: ["~/.radare2rc"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# radare2

## Overview
radare2 (r2) is a UNIX-like reverse engineering framework for analysing binary files across many architectures and formats. It provides disassembly, information and cross-reference analysis, a debugger, binary patching, and a scriptable command language (`r2` commands plus r2pipe automation), with additional GUI front-ends built on its libraries. It is free, lightweight, and BSD-3-Clause licensed, contrasting with paid interactive disassemblers and GUI decompiler suites.

## When to use
- You analyse unfamiliar binaries from the command line and need disassembly, xrefs, debugging, and patching in one scriptable tool.
- You want an open-source, cross-architecture analysis framework you can automate in CI or scripts.

## When to avoid
- You need a polished graphical decompiler-first workflow; Ghidra's GUI and decompiler suit interactive study better.
- You only need to debug running code with source-level stepping; GDB or LLDB answer that more directly.

## Installation and setup
Install radare2 with your package manager or the official release, then check the CLI:
```bash
r2 -v

```

## Configuration and usage
Analyse a binary, list functions and imports, and print disassembly — all scriptable:
```bash
r2 -qc 'aaa; afl; iI' ./sample.elf
```

## Limitations and trade-offs
- Command-driven interface has a steep learning curve; GUI decompilers are faster for interactive reading.
- Decompilation is not radare2's core strength; pair it with a decompiler for high-level views.
- Plugin and script quality varies; review third-party r2 scripts before running them on sensitive systems.

## Security and trust
- radare2 patches binaries and executes scripts locally; work on copies of authorized samples only.
- Authorized analysis only: use on binaries/systems you own or are permitted to test, in isolated labs where appropriate.

## Version notes
- Exact latest stable release was not pinned for this record; check the official site or repository releases.
- radare2 is BSD-3-Clause licensed; check radare2.com downloads for the current release for your platform.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | The official radareorg/radare2 repository describes r2 as a UNIX-like reverse engineering  | github.com | 2026-12-11 |
| `ev-002` | The official radare2 site describes radare2 as a free, lightweight, scriptable tool for se | radare2.com | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check the official site before citing one. Decompiler capability is not radare2's core; pair it with a decompiler when high-level recovered code is required.
