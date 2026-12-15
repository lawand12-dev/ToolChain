---
schema_version: "2.0.0"
id: "tech:ghidra"
record_revision: 2
kind: "developer_tool"
name: "Ghidra"
aliases: ["Ghidra SRE framework"]
summary: "NSA software reverse engineering framework for analysing compiled code on Windows, macOS, and Linux with disassembly, decompilation, graphing, and scripting."
primary_category: "developer-tools"
subcategory: "debugging-profiling"
tags: ["open-source", "java", "python", "security", "desktop", "extensible", "cross-platform", "debugging"]
maintainer:
  name: "National Security Agency"
  type: "company"
  url: "https://ghidra-sre.org/"
external_ids:
  github_repo: "NationalSecurityAgency/ghidra"
links:
  official_site: "https://ghidra-sre.org/"
  documentation: "https://github.com/NationalSecurityAgency/ghidra/blob/HEAD/README.md"
  repository: "https://github.com/NationalSecurityAgency/ghidra"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0-licensed open-source software."
  status: "verified"
platforms: ["linux", "macos", "windows"]
languages: ["Java", "Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "NSA's SRE framework, usable interactively or headlessly, with Java/Python scripting and a wide processor and executable-format range."
verification:
  status: "verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: '12.2'
  tracked_majors: [{"major": "12", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You need a free, full-featured SRE workbench with disassembly, decompilation, graphing, and scripting for compiled code.", evidence_ids: ["ev-002"]}
    - {statement: "You want automated headless analysis in pipelines alongside interactive GUI investigation.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need vendor support and a long-established commercial disassembler workflow; IDA Pro is the paid incumbent.", evidence_ids: ["ev-002"]}
    - {statement: "You only want a quick live-process debugger; GDB or LLDB are lighter for source-level debugging.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Full SRE suite with decompiler and automation at no licence cost, traded against a heavy Java application and a large feature surface to learn.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:gdb", relation: "alternative_to", conditions: "Both analyse native code; GDB is a live source debugger, Ghidra is a static binary-analysis workbench with decompilation and headless modes.", status: "verified", evidence_ids: ["ev-002"]}
  - target_id: "tech:radare2"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Ghidra and radare2 both analyse binary code; Ghidra provides a Java decompiler workbench while radare2 is a scriptable command-line framework."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-004"]
  - target_id: "tech:python"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Ghidra supports scripting analysis tasks in Python through PyGhidra alongside its Java APIs."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-005"]
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process"]
  trust_notes: "Ghidra scripts and extensions run locally with user privileges; analyse only authorized binaries in appropriately isolated environments. Authorized analysis only: use on binaries/systems you own or are permitted to test, in isolated labs where appropriate."
evidence:
  - {id: "ev-001", claim: "The official NationalSecurityAgency/ghidra repository describes Ghidra as an NSA software reverse engineering framework under the Apache-2.0 licence.", source_url: "https://github.com/NationalSecurityAgency/ghidra", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official Ghidra site documents disassembly, decompilation, graphing, scripting, and analysis across Windows, macOS, and Linux.", source_url: "https://ghidra-sre.org/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official NationalSecurityAgency/ghidra release Ghidra_12.2_build confirms Ghidra version 12.2."
    source_url: "https://github.com/NationalSecurityAgency/ghidra/releases/tag/Ghidra_12.2_build"
    source_tier: "tier1_official_primary"
    version_scope: "12.2"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official radare2 site presents radare2 as a reverse-engineering framework for disassembly and analysis."
    source_url: "https://radare.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Python site presents Python as a programming language for building applications and scripts."
    source_url: "https://www.python.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check the official site before citing one."
  - "JDK version requirements and headless script APIs change between releases; confirm them for your pinned Ghidra version."
spec:
  interface: "gui"
  install_methods: ["installer", "binary_release"]
  primary_workflows: ["binary_disassembly", "decompilation", "graph_based_analysis", "headless_automated_analysis"]
  config_files: []
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Ghidra

## Overview
Ghidra is the National Security Agency's software reverse engineering (SRE) framework for analysing compiled code on Windows, macOS, and Linux. It combines disassembly, assembly, decompilation, graphing, and scripting in Java or Python with hundreds of other features, supports many processor instruction sets and executable formats, and can run user-interactively or in automated headless mode. It is Apache-2.0 licensed open-source software.

## When to use
- You need a free, full-featured SRE workbench with disassembly, decompilation, graphing, and scripting for compiled code.
- You want automated headless analysis in pipelines alongside interactive GUI investigation.

## When to avoid
- You need vendor support and a long-established commercial disassembler workflow; IDA Pro is the paid incumbent.
- You only want a quick live-process debugger; GDB or LLDB are lighter for source-level debugging.

## Installation and setup
Download the release for your OS from ghidra-sre.org (a JDK is required), then launch:
```bash
# unzip the Ghidra release, then:
./ghidraRun 2>/dev/null || ghidraRun.bat
```

## Configuration and usage
Create a project, import the binary, and auto-analyse; the same steps run headlessly in CI:
```bash
analyzeHeadless /tmp/ghidra-projects Demo -import ./sample.elf -postScript Decompile -deleteProject
```

## Limitations and trade-offs
- Heavyweight Java desktop application; startup and memory use exceed lightweight CLI tools like radare2.
- Decompiler output needs human validation like every decompiler; it is a reading aid, not recovered source.
- Extension and script management is powerful but adds maintenance surface for teams.

## Security and trust
- Ghidra extensions and scripts execute with your privileges; install only trusted extensions.
- Handle malware samples in isolated lab environments; Authorized analysis only: use on binaries/systems you own or are permitted to test, in isolated labs where appropriate.

## Version notes
- Exact latest stable release was not pinned for this record; check the official site or repository releases.
- Ghidra is Apache-2.0 licensed; check ghidra-sre.org for the current release and JDK requirements.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | The official NationalSecurityAgency/ghidra repository describes Ghidra as an NSA software  | github.com | 2026-12-11 |
| `ev-002` | The official Ghidra site documents disassembly, decompilation, graphing, scripting, and an | ghidra-sre.org | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check the official site before citing one. JDK version requirements and headless script APIs change between releases; confirm them for your pinned Ghidra version.
