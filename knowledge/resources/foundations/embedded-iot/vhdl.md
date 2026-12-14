---
schema_version: "2.0.0"
id: "tech:vhdl"
record_revision: 1
kind: "language"
name: "VHDL"
aliases: []
summary: "Hardware description language standardised as IEEE 1076 for modelling digital hardware, simulation, and FPGA/ASIC synthesis."
primary_category: "foundations"
subcategory: "embedded-iot"
tags: ["embedded", "systems-programming", "typed", "open-standard"]
maintainer: {"name": "IEEE / Accellera VHDL working group", "type": "foundation", "url": "https://www.accellera.org/"}
links:
  official_site: "https://www.accellera.org/"
  documentation: null
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": null, "status": "unknown", "evidence_ids": ["ev-001"]}
pricing: {"model":"paid","summary":"IEEE Std 1076 VHDL standard is sold by IEEE SA via purchase/subscription access; the fetched official page shows no USD amount, so the tier price is null rather than invented.","status":"unknown","evidence_ids":["ev-001","ev-003"],"tiers":[{"name":"IEEE Std 1076-2019","price_usd_month":null,"summary":"Purchase Access via Subscription per IEEE SA page; amount genuinely not listed in fetched content, so null."}]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["VHDL"]
software_status:
  state: "active"
  replaced_by: null
  note: "VHDL-2008 (IEEE 1076-2008) remains the widely implemented revision maintained by the Accellera/IEEE working group."
verification: {status: partially_verified, last_verified_at: '2026-12-11', review_interval_days: 180}
versions: {"scheme": "unversioned", "latest_stable": null, "lts": null, "tracked_majors": []}
fit:
  use_when:
    - statement: "You design FPGA or ASIC digital logic that must simulate and synthesise from one strongly typed HDL source."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You write software or firmware logic; C or Rust is the right language and an HDL simulator adds nothing there."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Simulation-to-synthesis modelling of real hardware versus steep concurrency concepts and tool costs."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:verilog", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Verilog/SystemVerilog and VHDL are the two dominant HDLs; VHDL is more strongly typed, Verilog more C-like.", "status": "verified", "evidence_ids": ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "Simulators and synthesis tools execute local code; review third-party HDL IP and testbenches before synthesising them."}
evidence:
  - {"id": "ev-001", "claim": "Accellera hosts the VHDL standards activity, showing VHDL is an IEEE standard family rather than a single vendor product with one licence.", "source_url": "https://www.accellera.org/", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Accellera and IEEE present VHDL (IEEE 1076) as the standard hardware description language for modelling and synthesising digital systems.", "source_url": "https://www.accellera.org/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"Staging draft evidence: pricing model set to paid from official pricing page (source: https://standards.ieee.org/ieee/1076/5179/). IEEE SA's official page for IEEE Std 1076-2019 (VHDL) offers Purchase Access via Subscription with no amount shown in the fetc…","source_url":"https://standards.ieee.org/ieee/1076/5179/","source_tier":"tier1_official_primary","version_scope":null,"observed_at":"2026-12-14"}
unknowns:
  - "No single SPDX identifier was recorded: VHDL tools and IP cores carry vendor-specific licences."
  - "Which standard revision (VHDL-93, 2002, or 2008) your synthesis tool fully supports was not recorded."
spec:
  paradigms: ["hardware description", "concurrent"]
  typing_discipline: "strong, static"
  memory_model: "Concurrent signal assignment and processes; registers and wires model hardware, not software memory"
  execution_modes: ["simulated", "synthesised"]
  standard_body: "IEEE 1076"
  package_ecosystems: []
  interop_targets: ["Verilog/SystemVerilog (mixed simulation)"]
  edition_or_spec: "VHDL-2008 (IEEE 1076-2008)"
---

# VHDL

## Overview
VHDL is a hardware description language standardised as IEEE 1076: you describe digital hardware as entities with ports, concurrent signal assignments, and clocked processes, and the same source drives simulation testbenches and FPGA/ASIC synthesis. It is strongly and statically typed, verbose, and conceptually concurrent — signals update in simulation cycles rather than executing top-to-bottom like software. VHDL-2008 remains the revision most synthesis tools implement well.

## When to use
- You design FPGA or ASIC digital logic that must simulate and synthesise from one strongly typed HDL source.
- FPGA and ASIC digital design where simulation and synthesis must agree on one strongly typed HDL source.

## When to avoid
- You write software or firmware logic; C or Rust is the right language and an HDL simulator adds nothing there.
- Embedded firmware, control software, or scripting, where C, Rust, or Python is the correct tool.

## Installation and setup
Install an open simulator/synthesis flow (GHDL shown) to parse and simulate VHDL:
```bash
sudo apt install -y ghdl
cat > hello.vhdl <<'EOF'
entity hello is end entity;
architecture beh of hello is
begin
  process begin wait; end process;
end architecture;
EOF
ghdl -a hello.vhdl
ghdl -s hello
```

## Configuration and usage
A minimal combinational entity with a testbench-friendly architecture:
```vhdl
library ieee;
use ieee.std_logic_1164.all;

entity adder is
  port (a, b : in std_logic_vector(7 downto 0);
        sum  : out std_logic_vector(7 downto 0));
end entity;

architecture rtl of adder is
begin
  sum <= std_logic_vector(unsigned(a) + unsigned(b));
end architecture;
```

## Limitations and trade-offs
- Synthesisable subsets are narrower than the simulation language; testbenches can use constructs hardware cannot.
- Verbose typing and packages slow small designs compared with SystemVerilog or Chisel workflows.
- Simulation-to-synthesis modelling of real hardware versus steep concurrency concepts and tool costs.

## Security and trust
- Third-party HDL IP is executable hardware logic; review it before synthesis because bugs become silicon behaviour.
- Keep simulator and synthesis tool versions pinned; dialect support for VHDL-2008 features varies by vendor.

## Version notes
- VHDL is versioned by standard revision (93, 2002, 2008) rather than product releases; tool support was not recorded per feature.
- Check each synthesis tool's VHDL-2008 support matrix before using newer constructs in shipped logic.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Accellera hosts the VHDL standards activity, showing VHDL is an IEEE standard family rather than a single vendor product with one licence. | www.accellera.org/ | 2026-12-11 |
| `ev-002` | Accellera and IEEE present VHDL (IEEE 1076) as the standard hardware description language for modelling and synthesising digital systems. | www.accellera.org/ | 2026-12-11 |

**Unknowns:** No single SPDX identifier was recorded: VHDL tools and IP cores carry vendor-specific licences. Which standard revision (VHDL-93, 2002, or 2008) your synthesis tool fully supports was not recorded.
