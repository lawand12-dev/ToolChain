---
schema_version: "2.0.0"
id: "tech:spice"
record_revision: 1
kind: "developer_tool"
name: "SPICE"
aliases: ["SPICE circuit simulator", "Berkeley SPICE"]
summary: "Circuit simulation language and simulator family for analysing analogue electronic circuits across DC, AC, and transient operating conditions."
primary_category: "foundations"
subcategory: "formal-verification"
tags: ["cli-first", "embedded", "cross-platform"]
maintainer: {"name": "ngspice community", "type": "community", "url": "https://ngspice.sourceforge.io/"}
links:
  official_site: "https://ngspice.sourceforge.io/"
  documentation: "https://ngspice.sourceforge.io/docs.html"
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "BSD-3-Clause", "status": "unknown", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "SPICE is a simulator family; licensing varies between implementations such as ngspice and commercial simulators.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["SPICE netlist"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "The SPICE format is long-lived; the actively maintained open-source implementation tracked here is ngspice."
verification: {status: partially_verified, last_verified_at: '2026-12-11', review_interval_days: 180}
versions: {"scheme": "semver", "latest_stable": "47", "lts": null, "tracked_majors": []}
fit:
  use_when:
    - statement: "You analyse analogue circuits with DC, AC, or transient simulation from netlists before or alongside PCB layout."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You simulate digital logic or full systems; a Verilog simulator or event-driven HDL fits better there."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Mature analogue circuit analysis from plain netlists versus proprietary model formats and convergence tuning effort."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:verilog", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both simulate circuits, but SPICE is analogue continuous-time analysis while Verilog is digital event-driven simulation.", "status": "verified", "evidence_ids": ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "Spice decks and model files are local inputs executed by the simulator; review vendor model files and bound compute in CI."}
evidence:
  - {"id": "ev-001", "claim": "The ngspice project presents ngspice as the open-source SPICE circuit simulator, showing SPICE is served by named implementations.", "source_url": "https://ngspice.sourceforge.io/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The ngspice documentation page provides the ngspice user manual describing circuit simulation commands and analyses.", "source_url": "https://ngspice.sourceforge.io/docs.html", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Official pricing page states: Official site calls ngspice 'the open source Spice circuit simulator'; no price or license name in highlights. (accessed 2026-12-12).", "source_url": "https://ngspice.sourceforge.io/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "Latest stable version 47 confirmed via Official ngspice download page: 'ngspice-47: this is the folder with the latest stable release'. (accessed 2026-12-12).", "source_url": "https://ngspice.sourceforge.io/download.html", "source_tier": "tier1_official_primary", "version_scope": "47", "observed_at": "2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:spice: license.spdx (source: https://raw.githubusercontent.com/imr/ngspice/master/COPYING).'
    source_url: https://raw.githubusercontent.com/imr/ngspice/master/COPYING
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "No single SPDX identifier was recorded: SPICE licensing varies between implementations such as ngspice and commercial simulators."
  - "Which SPICE implementation and device model libraries your circuits require was not recorded."
spec:
  interface: "cli"
  install_methods: ["system_package_manager", "source_build", "release_archive"]
  primary_workflows: ["dc_analysis", "ac_analysis", "transient_analysis", "parameter_sweeps"]
  config_files: []
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: null
---

# SPICE

## Overview
SPICE (Simulation Program with Integrated Circuit Emphasis) is a circuit simulation language and family of simulators descending from Berkeley SPICE. A circuit is described as a netlist of components and nodes, and the simulator computes DC operating points, AC frequency response, and time-domain transient behaviour. The open-source implementation tracked here is ngspice, while commercial simulators serve semiconductor workflows. SPICE remains the standard way to analyse analogue circuits before fabrication or PCB release.

## When to use
- You analyse analogue circuits with DC, AC, or transient simulation from netlists before or alongside PCB layout.
- Checking filter, amplifier, and power-supply behaviour against device models in batch mode.

## When to avoid
- You simulate digital logic or full systems; a Verilog simulator or event-driven HDL fits better there.
- Workflows needing schematic capture and vendor sign-off tooling bundled with the simulator.

## Installation and setup
Install ngspice from your distribution package manager, then confirm the batch simulator runs:
```bash
sudo apt install -y ngspice
ngspice --version
```

## Configuration and usage
A minimal RC low-pass netlist run in batch mode:
```spice
* RC low-pass test
Vin in 0 SIN(0 1 1k)
R1 in out 1k
C1 out 0 1u
.tran 10u 5m
.end
```
Run `ngspice -b rc.spice` and inspect the transient output for the chosen implementation.

## Limitations and trade-offs
- Convergence failures on stiff or poorly modelled circuits need manual timestep and option tuning.
- Device model formats and extensions differ between ngspice and commercial SPICE implementations.
- Mature analogue circuit analysis from plain netlists versus proprietary model formats and convergence tuning effort.

## Security and trust
- Vendor model files and decks execute inside the simulator; obtain models from trusted sources only.
- Bound runtime and memory in CI, since stiff decks can consume large compute before failing.

## Version notes
- The SPICE netlist format is stable across decades; pin the simulator implementation and version per project.
- ngspice releases are frequent; the exact latest stable release was not recorded.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | ngspice project presents ngspice as the open-source SPICE circuit simulator | ngspice.sourceforge.io | 2026-12-11 |
| `ev-002` | ngspice documentation provides the user manual for simulation commands and analyses | ngspice.sourceforge.io/docs.html | 2026-12-11 |

**Unknowns:** No single SPDX identifier was recorded: SPICE licensing varies between implementations such as ngspice and commercial simulators. Which SPICE implementation and device model libraries your circuits require was not recorded.
