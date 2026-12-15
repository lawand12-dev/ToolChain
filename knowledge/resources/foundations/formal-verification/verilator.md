---
schema_version: "2.0.0"
id: "tech:verilator"
record_revision: 2
kind: "developer_tool"
name: "Verilator"
aliases: ["Verilator simulator"]
summary: "Fast Verilog and SystemVerilog simulator compiling designs into optimised C++ models for cycle-based hardware verification and software co-simulation."
primary_category: "foundations"
subcategory: "formal-verification"
tags: ["compiler", "cli-first", "cross-platform", "performance"]
maintainer: {"name": "Verilator community", "type": "community", "url": "https://www.verilator.org/"}
external_ids: {"github_repo": "verilator/verilator"}
links:
  official_site: "https://www.verilator.org/"
  documentation: "https://verilator.org/guide/latest/"
  repository: "https://github.com/verilator/verilator"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "LGPL-3.0-only", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "Dual licence terms were not pinned to a single SPDX identifier in this record; check the repository licence files for your release.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Verilog", "SystemVerilog", "C++"]
software_status:
  state: "active"
  replaced_by: null
  note: "Verilator is actively developed and widely used for open-source RTL simulation in C++ testbenches."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme": "semver", "latest_stable": "5.054", "lts": null, "tracked_majors": [{"major": "5", "status": "current", "released_at": null}]}
fit:
  use_when:
    - statement: "You verify Verilog or SystemVerilog RTL and want fast cycle simulation from a compiled C++ model and testbench."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need full event-driven timing simulation with delays at gate level; a commercial timing simulator fits better there."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Compiled C++ speed and open tooling versus cycle-based semantics that exclude some timing constructs."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:verilog", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Verilator compiles Verilog and SystemVerilog designs into executable C++ simulation models.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:cpp", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Generated simulation models and C++ testbenches are compiled with a C++ compiler.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:systemc", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Verilator can generate SystemC models from Verilog designs for software co-simulation.", "status": "conditional", "evidence_ids": ["ev-001"]}
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "Verilator compiles HDL and C++ testbenches into native executables; build only trusted sources and pin the release."}
evidence:
  - {"id": "ev-001", "claim": "The verilator/verilator repository is the home of Verilator, converting Verilog and SystemVerilog designs into C++ or SystemC models.", "source_url": "https://github.com/verilator/verilator", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Verilator documentation describes verilating designs into C++ models for fast cycle-based simulation and linting.", "source_url": "https://verilator.org/guide/latest/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Official LICENSE file in verilator/verilator contains the GNU Lesser General Public License version 3 text.", "source_url": "https://raw.githubusercontent.com/verilator/verilator/master/LICENSE", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-15"}
  - {"id": "ev-004", "claim": "Latest stable version 5.054 confirmed via Official Verilator GitHub tags page: newest tag is v5.054, above v5.052 and earlier tags. (accessed 2026-12-12).", "source_url": "https://github.com/verilator/verilator/tags", "source_tier": "tier1_official_primary", "version_scope": "5.054", "observed_at": "2026-12-12"}
  - {"id": "ev-005", "claim": "Official pricing page states: Open License section: Verilator is free software under LGPL Version 3 or Perl Artistic License 2.0; site also mentions commercial support contracts (no prices). (accessed 2026-12-12).", "source_url": "https://www.veripool.org/verilator/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
unknowns:
  - "No single SPDX identifier was recorded: Verilator dual licence terms were not pinned in this record; confirm them for your release."
  - "The exact latest stable Verilator release and the SystemVerilog feature subset your design needs were not recorded."
spec:
  interface: "cli"
  install_methods: ["system_package_manager", "homebrew", "source_build"]
  primary_workflows: ["verilog_compilation", "cycle_simulation", "linting"]
  config_files: []
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: null
---

# Verilator

## Overview
Verilator is an open-source Verilog and SystemVerilog simulator that compiles designs into a C++ model rather than interpreting events. After `verilator` generates the model, a C++ testbench drives clocked cycles at speeds far above event-driven simulators, which suits regression-heavy RTL verification and software co-simulation. It also provides linting and supports SystemC output. Semantics are cycle-based, so delay and timing constructs found in event-driven simulators are limited by design.

## When to use
- You verify Verilog or SystemVerilog RTL and want fast cycle simulation from a compiled C++ model and testbench.
- Regression suites and software-driven hardware tests needing compiled-model speed.

## When to avoid
- You need full event-driven timing simulation with delays at gate level; a commercial timing simulator fits better there.
- Testbenches written entirely in SystemVerilog classes without a C++ harness plan.

## Installation and setup
Install Verilator from your distribution package manager, then confirm the tool:
```bash
sudo apt install -y verilator
verilator --version
```

## Configuration and usage
Verilate a design into a C++ model and build it with its generated makefiles:
```bash
verilator --cc design.v --exe sim_main.cpp --build -j
./obj_dir/Vdesign
```
The `--cc` flow generates C++ from `design.v`; drive it from a small `sim_main.cpp` testbench you maintain.

## Limitations and trade-offs
- Cycle-based semantics exclude most `#delay` timing and some event constructs from event-driven simulators.
- The C++ testbench must be written and maintained alongside the RTL, adding harness code.
- Compiled C++ speed and open tooling versus cycle-based semantics that exclude some timing constructs.

## Security and trust
- Generated models and testbenches are native code; only compile trusted HDL and C++ sources.
- Pin the Verilator release per project, since language coverage and lint behaviour change between releases.

## Version notes
- Verilator ships frequent semver releases; the exact latest stable release was not recorded.
- SystemVerilog coverage advances per release; confirm features against your pinned release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | verilator/verilator repository hosts Verilator converting designs to C++ models | github.com/verilator/verilator | 2026-12-11 |
| `ev-002` | Verilator guide describes C++ model generation for cycle simulation and linting | verilator.org/guide/latest | 2026-12-11 |

**Unknowns:** No single SPDX identifier was recorded: Verilator dual licence terms were not pinned in this record; confirm them for your release. The exact latest stable Verilator release and the SystemVerilog feature subset your design needs were not recorded.
