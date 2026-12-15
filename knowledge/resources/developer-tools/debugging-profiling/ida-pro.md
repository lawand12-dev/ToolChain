---
schema_version: "2.0.0"
id: "tech:ida-pro"
record_revision: 2
kind: "developer_tool"
name: "IDA Pro"
aliases: ["IDA", "Interactive Disassembler"]
summary: "Hex-Rays interactive disassembler, decompiler, and debugger for analysing binaries across platforms and processor families with automation and scripting."
primary_category: "developer-tools"
subcategory: "debugging-profiling"
tags: ["debugging", "security", "desktop", "systems-programming", "extensible"]
maintainer:
  name: "Hex-Rays"
  type: "company"
  url: "https://hex-rays.com/ida-pro"
external_ids: {}
links:
  official_site: "https://hex-rays.com/ida-pro"
  documentation: "https://docs.hex-rays.com/"
  repository: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "paid"
  summary: "Commercial Hex-Rays licences with edition tiers; exact terms were not pinned here."
  status: "unknown"
  tiers:
    - name: IDA Pro Essential
      price_usd_month: null
      summary: Annual subscription, starting at $1,099 per year; includes 2 cloud-based decompilers from the same family and support for more than 70 processor families.
    - name: IDA Pro Expert
      price_usd_month: null
      summary: Annual subscription, starting at €4,999 per year; includes 2, 4, or 6 local decompilers of your choice and support for more than 70 processor families.
    - name: IDA Pro Ultimate
      price_usd_month: null
      summary: Annual subscription, starting at $8,599 per year; includes all local decompilers, add-ons Private Lumina and Teams, and support for more than 70 processor families.
    - name: IDA Pro Headless
      price_usd_month: null
      summary: Contact for pricing; includes all local decompilers for headless binary analysis and automated workflows.
    - name: IDA Free
      price_usd_month: 0
      summary: Free; includes 2 cloud-based x86 32/64 decompilers and PC x86 32/64 disassemblers.
    - name: IDA Home
      price_usd_month: null
      summary: $365 per year; includes 11 cloud-based decompilers, 70+ ISA disassemblers, and is for non-commercial use.
    - name: IDA Classroom
      price_usd_month: 0
      summary: Free; includes 11 cloud-based decompilers and 70+ ISA disassemblers.
    - name: IDA Pro Expert 2-4-6
      price_usd_month: null
      summary: 'Education pricing: $900 per year; includes 2, 4, or 6 local decompilers of your choice and more than 60 processor families.'
    - name: IDA Classroom Free
      price_usd_month: 0
      summary: Free per year.
    - name: IDA Pro with Classroom Discount
      price_usd_month: null
      summary: Starting at $330 per year; classroom-discount pricing.
platforms: ["linux", "macos", "windows"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Long-established commercial disassembler and decompiler platform, with interactive GUI and batch automation modes."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: '9.5'
  tracked_majors: [{"major": "9", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You do sustained professional binary analysis and need IDA's disassembler, Hex-Rays decompiler, graph views, and debugger.", evidence_ids: ["ev-002"]}
    - {statement: "You need mature scripting and batch automation (idat/IDA Python) over large binary corpora.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a free tool or cannot justify per-seat commercial licensing; Ghidra covers much of the workflow openly.", evidence_ids: ["ev-002"]}
    - {statement: "You only need quick CLI triage of binaries; radare2 is lighter for scripted first-pass analysis.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Most mature interactive disassembly and decompilation workflow with deep automation, traded against proprietary per-seat licensing cost.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:gdb", relation: "alternative_to", conditions: "Both inspect native code deeply; GDB is a free live debugger, IDA Pro is a commercial static-analysis workbench with decompilation and patching.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:ghidra", relation: "alternative_to", conditions: "Both are interactive disassemblers with decompilers; IDA Pro is commercial from Hex-Rays while Ghidra is an open-source NSA release.", status: "conditional", evidence_ids: ["ev-001"]}
  - {target_id: "tech:radare2", relation: "alternative_to", conditions: "Both reverse-engineer binaries with scripting; IDA Pro is a commercial GUI-centric platform while radare2 is an open-source framework.", status: "conditional", evidence_ids: ["ev-001"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process"]
  trust_notes: "IDA databases, plugins, and IDAPython scripts run locally; load only authorized samples and trusted plugins, in isolated labs for malware. Authorized analysis only: use on binaries/systems you own or are permitted to test, in isolated labs where appropriate."
evidence:
  - {id: "ev-001", claim: "The official Hex-Rays IDA Pro page describes IDA as a powerful disassembler, decompiler, and debugger across platforms and processor families.", source_url: "https://hex-rays.com/ida-pro", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official Hex-Rays documentation covers IDA's interactive analysis, Hex-Rays decompiler, and scripting interfaces.", source_url: "https://docs.hex-rays.com/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official Hex-Rays Terms of Service describe software licensing and usage terms for IDA."
    source_url: "https://hex-rays.com/terms"
    source_tier: "tier1_official_primary"
    version_scope: "9.5"
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:ida-pro: pricing.tiers (source: https://hex-rays.com/pricing).'
    source_url: https://hex-rays.com/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check the official site before citing one."
  - "No SPDX identifier applies to this proprietary product; no public repository is linked here."
spec:
  interface: "gui"
  install_methods: ["installer"]
  primary_workflows: ["interactive_disassembly", "decompilation", "binary_analysis", "batch_automation"]
  config_files: []
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# IDA Pro

## Overview
IDA Pro is Hex-Rays' commercial interactive disassembler, decompiler, and debugger. It transforms binaries into readable, navigable representations with graph and text views, cross-references, data structures, and the Hex-Rays decompiler, across many platforms and processor families, with IDAPython automation and batch (`idat`) modes. It remains the incumbent professional tool where sustained binary analysis justifies per-seat licensing.

## When to use
- You do sustained professional binary analysis and need IDA's disassembler, Hex-Rays decompiler, graph views, and debugger.
- You need mature scripting and batch automation (idat/IDA Python) over large binary corpora.

## When to avoid
- You need a free tool or cannot justify per-seat commercial licensing; Ghidra covers much of the workflow openly.
- You only need quick CLI triage of binaries; radare2 is lighter for scripted first-pass analysis.

## Installation and setup
Install IDA Pro from Hex-Rays under a valid licence, then launch the GUI or batch tool:
```bash
# after installing IDA Pro under licence:
ida64 ./sample.elf 2>/dev/null || idat -A -S"script.py" ./sample.elf
```

## Configuration and usage
Create a database for the binary, auto-analyse, and rename structures as understanding grows:
```bash
# Interactive: open the binary and press the auto-analysis defaults;
# Batch example (idat): idat -A -S"export_funcs.py" ./sample.elf
```

## Limitations and trade-offs
- Commercial per-seat licensing is a significant cost versus free Ghidra or radare2.
- Large databases and decompiler caches consume disk; team sharing of .idb/.i64 files needs discipline.
- Plugin ecosystem is powerful but plugins run with full privileges and vary in quality.

## Security and trust
- Load IDA databases and plugins only from trusted sources; databases embed sample-derived data.
- Analyse malware only in isolated labs on authorized samples; Authorized analysis only: use on binaries/systems you own or are permitted to test, in isolated labs where appropriate.

## Version notes
- Exact latest stable release was not pinned for this record; check the official site or repository releases.
- No SPDX identifier is pinned for this proprietary product; check hex-rays.com for current editions and licensing.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | The official Hex-Rays IDA Pro page describes IDA as a powerful disassembler, decompiler, a | hex-rays.com | 2026-12-11 |
| `ev-002` | The official Hex-Rays documentation covers IDA's interactive analysis, Hex-Rays decompiler | docs.hex-rays.com | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check the official site before citing one. No SPDX identifier applies to this proprietary product; no public repository is linked here.
