---
schema_version: "2.0.0"
id: "tech:verilog"
record_revision: 1
kind: "language"
name: "Verilog"
aliases: []
summary: "Hardware description language standardized by IEEE for modelling digital logic, simulation testbenches, and synthesis to gates, FPGAs, and ASICs."
primary_category: "foundations"
subcategory: "embedded-iot"
tags: ["open-standard", "reference"]
maintainer: {"name": "IEEE", "type": "foundation", "url": "https://standards.ieee.org"}
links:
  official_site: "https://standards.ieee.org"
  documentation: "https://standards.ieee.org/standard/1364-2005.html"
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": null, "status": "unknown", "evidence_ids": ["ev-001"]}
pricing: {"model":"paid","summary":"IEEE Std 1364 Verilog standard is sold by IEEE SA via purchase/subscription access; the fetched official page shows no USD amount, so the tier price is null rather than invented.","status":"unknown","evidence_ids":["ev-002","ev-003"],"tiers":[{"name":"IEEE Std 1364-2005","price_usd_month":null,"summary":"Purchase Access via Subscription per IEEE SA page; amount genuinely not listed in fetched content, so null."}]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Verilog", "SystemVerilog"]
software_status:
  state: "active"
  replaced_by: null
  note: "Language standard only; simulators/synthesizers (Icarus, Verilator, Vivado, Quartus) implement subsets and vary in licensing."
verification: {"status": "partially_verified", "last_verified_at": "2026-12-11", "review_interval_days": 180}
versions: {"scheme": "unversioned", "latest_stable": null, "lts": null, "tracked_majors": []}
fit:
  use_when:
    - statement: "You describe synthesizable digital logic, simulation testbenches, or FPGA/ASIC blocks at register-transfer level."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need software execution semantics or high-level modelling; use C/SystemC/HLS or firmware languages instead."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Precise cycle-level hardware semantics versus simulation/synthesis dialect splits and event-scheduling complexity."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:cmake", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "CMake-driven flows commonly invoke Verilog simulators/synthesizers (Icarus/Verilator/Yosys) as build steps for HDL.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:platformio", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "PlatformIO/FPGA-adjacent flows can drive Verilog toolchains for custom hardware alongside embedded firmware builds.", "status": "verified", "evidence_ids": ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "Simulator/synthesis tools execute build scripts and plugins; pin tool versions and review third-party IP cores like code dependencies."}
evidence:
  - {"id": "ev-001", "claim": "Verilog is an IEEE standard (IEEE 1364, extended by SystemVerilog IEEE 1800); the standard text is not SPDX-licensed open source.", "source_url": "https://standards.ieee.org/standard/1364-2005.html", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "IEEE catalogue entry for 1364-2005 defines the Verilog hardware description language for digital-systems modelling and simulation.", "source_url": "https://standards.ieee.org/standard/1364-2005.html", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"Staging draft evidence: pricing model set to paid from official pricing page (source: https://standards.ieee.org/ieee/1364/3641/). IEEE SA's official page for IEEE Std 1364-2005 (Verilog) offers Purchase Access via Subscription with no amount shown in the f…","source_url":"https://standards.ieee.org/ieee/1364/3641/","source_tier":"tier1_official_primary","version_scope":null,"observed_at":"2026-12-14"}
unknowns:
  - "Verilog has no single SPDX license because it is an IEEE standard; exact edition/scope (1364 vs SystemVerilog 1800) must be pinned per project."
  - "Simulator and synthesis subset support varies by tool (Icarus, Verilator, Vivado, Quartus); verify constructs against your target tool."
spec:
  paradigms: ["hardware_description", "concurrent", "imperative"]
  typing_discipline: "weakly/static nets and variables (reg/logic/wire) with sized literals"
  memory_model: "event-driven simulation of nets/registers; synthesis maps behaviour to gates/FFs"
  execution_modes: ["simulation", "synthesis_to_hardware"]
  standard_body: "IEEE 1364 / IEEE 1800 (SystemVerilog)"
  package_ecosystems: ["tool-specific IP cores"]
  interop_targets: ["VHDL co-simulation", "C testbenches (DPI)", "FPGA/ASIC synthesis"]
  edition_or_spec: "IEEE 1364-2005 and IEEE 1800 (SystemVerilog)"
---

# Verilog

## Overview
Verilog is the IEEE-standard hardware description language (1364, now largely superseded in features by SystemVerilog 1800) used to model digital systems at behavioural and register-transfer levels. The same source is simulated with testbenches for verification and synthesized into gates for FPGAs/ASICs, so semantics are event-driven in simulation but structural in hardware. Tool support (Icarus Verilog and Verilator open-source; Vivado/Quartus/Questa commercial) varies by construct subset, making tool pinning part of the language contract.

## When to use
- You describe synthesizable digital logic, simulation testbenches, or FPGA/ASIC blocks at register-transfer level.
- RTL design for FPGAs/ASICs, verification testbenches, and golden-model simulation of digital blocks.

## When to avoid
- You need software execution semantics or high-level modelling; use C/SystemC/HLS or firmware languages instead.
- Software firmware/control logic — write that in C/Rust on a processor; do not model CPUs behaviourally in RTL unless verifying hardware.

## Installation and setup
Install an open simulator (Icarus Verilog shown) from your package manager, then verify:
```bash
sudo apt install -y iverilog
iverilog -V
```

## Configuration and usage
A minimal combinational module with a simulation testbench:
```verilog
module hello;
  initial begin
    $display("Hello from Verilog");
    $finish;
  end
endmodule
```

## Limitations and trade-offs
- Simulation/synthesis mismatches (delays, X-propagation, unsupported constructs) are classic verification traps.
- IEEE standard access is paid/members-only in full text, and dialect coverage differs sharply across tools.
- Precise cycle-level hardware semantics versus simulation/synthesis dialect splits and event-scheduling complexity.

## Security and trust
- Treat third-party RTL/IP cores as trusted hardware code; review parameter overrides and tool scripts before synthesis.
- Pin simulator/synthesis tool versions: identical RTL can elaborate differently across tool releases.

## Version notes
- Verilog editions are standard revisions (1364-2005; SystemVerilog 1800 successors); no single latest_stable (see unknowns).
- Record the exact standard/tool subset per project and run lint (Verilator/lint) before synthesis sign-off.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Verilog is an IEEE standard (IEEE 1364, extended by SystemVerilog IEEE 1800); the standard text is not SPDX-licensed open source. | IEEE 1364-2005 Verilog standard (no SPDX license) | 2026-12-11 |
| `ev-002` | IEEE catalogue entry for 1364-2005 defines the Verilog hardware description language for digital-systems modelling and simulation. | IEEE standards catalogue entry 1364-2005 | 2026-12-11 |

**Unknowns:** Verilog has no single SPDX license because it is an IEEE standard; exact edition/scope (1364 vs SystemVerilog 1800) must be pinned per project. Simulator and synthesis subset support varies by tool (Icarus, Verilator, Vivado, Quartus); verify constructs against your target tool.
