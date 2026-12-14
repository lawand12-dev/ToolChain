---
schema_version: "2.0.0"
id: "tech:windbg"
record_revision: 1
kind: "developer_tool"
name: "WinDbg"
aliases: ["Windows Debugger", "Modern WinDbg"]
summary: "Microsoft debugger for Windows kernel and user-mode debugging, crash dump analysis, and trace sessions, analysing failures from live targets and dumps."
primary_category: "developer-tools"
subcategory: "debugging-profiling"
tags: ["debugging", "desktop", "systems-programming"]
maintainer:
  name: "Microsoft"
  type: "company"
  url: "https://learn.microsoft.com/windows-hardware/drivers/debugger/"
external_ids: {}
links:
  official_site: "https://learn.microsoft.com/en-us/windows-hardware/drivers/debugger/"
  documentation: "https://learn.microsoft.com/en-us/windows-hardware/drivers/debugger/getting-started-with-windbg"
  repository: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "free"
  summary: "Free Microsoft debugger distributed with the Windows SDK and Microsoft Store; proprietary terms."
  status: "unknown"
platforms: ["windows"]
languages: []
software_status:
  state: "active"
  replaced_by: null
  note: "Modern WinDbg built on the DbgEng engine is the current Windows debugger for kernel, user-mode, and dump analysis."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: 1.2612.1001
  tracked_majors: []
fit:
  use_when:
    - {statement: "You debug Windows kernel drivers, system services, or minidumps crashing on machines you administer.", evidence_ids: ["ev-002"]}
    - {statement: "You need symbol-driven crash dump analysis with !analyze and kernel target inspection on Windows.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You debug ordinary user-mode code on Linux or macOS; use GDB or LLDB on those platforms instead.", evidence_ids: ["ev-002"]}
    - {statement: "You need cross-platform or scriptable CI debugging; WinDbg targets Windows systems and dumps.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Deepest native Windows kernel and dump debugging with symbols, traded against Windows-only scope and proprietary tooling.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:gdb", relation: "alternative_to", conditions: "Both are interactive debuggers; GDB is cross-platform and open source, WinDbg is Windows-native with kernel and dump focus.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:lldb", relation: "alternative_to", conditions: "Both debug live processes and dumps; LLDB is the LLVM debugger across platforms, WinDbg emphasises Windows kernel and crash analysis.", status: "verified", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "local_process"]
  trust_notes: "WinDbg loads symbols, extensions, and scripts from paths you control; only attach to authorized targets and load trusted symbol servers. Authorized analysis only: use on binaries/systems you own or are permitted to test, in isolated labs where appropriate."
evidence:
  - {id: "ev-001", claim: "Official Microsoft Learn debugger documentation describes WinDbg for kernel debugging, user-mode debugging, and crash dump analysis on Windows.", source_url: "https://learn.microsoft.com/en-us/windows-hardware/drivers/debugger/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Microsoft getting-started documentation covers opening dump files, loading symbols, and running initial analysis in WinDbg.", source_url: "https://learn.microsoft.com/en-us/windows-hardware/drivers/debugger/getting-started-with-windbg", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:windbg: license.spdx (source: https://learn.microsoft.com/en-us/windows-hardware/drivers/debugger/).'
    source_url: https://learn.microsoft.com/en-us/windows-hardware/drivers/debugger/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:windbg: versions.latest_stable (source: https://github.com/winproxr/WinDbg/releases).'
    source_url: https://github.com/winproxr/WinDbg/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check the official site before citing one."
  - "No SPDX identifier applies to this proprietary debugger; no public repository is linked here."
spec:
  interface: "gui"
  install_methods: ["installer", "app_store"]
  primary_workflows: ["crash_dump_analysis", "kernel_debugging", "user_mode_debugging", "symbol_driven_diagnosis"]
  config_files: []
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# WinDbg

## Overview
WinDbg is Microsoft's debugger for Windows, covering kernel-mode debugging, user-mode debugging, live targets, and recorded crash dumps and traces. The modern WinDbg is built on the DbgEng engine with a graphical interface alongside command-driven analysis, relying on symbol files to turn addresses into functions, types, and stacks. It is the standard tool for diagnosing Windows drivers, services, and blue-screen dumps on systems you administer.

## When to use
- You debug Windows kernel drivers, system services, or minidumps crashing on machines you administer.
- You need symbol-driven crash dump analysis with !analyze and kernel target inspection on Windows.

## When to avoid
- You debug ordinary user-mode code on Linux or macOS; use GDB or LLDB on those platforms instead.
- You need cross-platform or scriptable CI debugging; WinDbg targets Windows systems and dumps.

## Installation and setup
Install WinDbg from the Microsoft Store or with the Windows SDK:
```bash
# Windows: install WinDbg from the Microsoft Store or Windows SDK, then:
windbg -version 2>/dev/null || echo "launch WinDbg from the Start menu"
```

## Configuration and usage
Open a dump, wait for symbols, and run the standard initial analysis:
```bash
# In WinDbg: File > Open dump file, set symbol path, then run:
# !sym noisy
.symfix
!analyze -v
```

## Limitations and trade-offs
- Windows-only; dumps from other operating systems need platform-native debuggers.
- Symbol quality determines insight; stripped or mismatched symbols limit analysis sharply.
- Extension and script ecosystems are powerful but Windows-specific, with a long command vocabulary to learn.

## Security and trust
- Only load dumps, symbols, and extensions from trusted sources; dumps can contain sensitive memory contents.
- Attach kernel debugging only to systems you own or are authorized to administer; Authorized analysis only: use on binaries/systems you own or are permitted to test, in isolated labs where appropriate.

## Version notes
- Exact latest stable release was not pinned for this record; check the official site or repository releases.
- No SPDX identifier is pinned for this proprietary debugger; check Microsoft Learn for current WinDbg distribution.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Official Microsoft Learn debugger documentation describes WinDbg for kernel debugging, use | learn.microsoft.com | 2026-12-11 |
| `ev-002` | Official Microsoft getting-started documentation covers opening dump files, loading symbol | learn.microsoft.com | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check the official site before citing one. No SPDX identifier applies to this proprietary debugger; no public repository is linked here.
