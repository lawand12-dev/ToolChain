---
schema_version: "2.0.0"
id: "tech:systemc"
record_revision: 2
kind: "library"
name: "SystemC"
aliases: ["SystemC library"]
summary: "C++ class library and simulation framework from Accellera for system-level electronic design modelling at transaction and cycle accuracy."
primary_category: "foundations"
subcategory: "formal-verification"
tags: ["systems-programming", "cross-platform", "typed"]
maintainer: {"name": "Accellera Systems Initiative", "type": "foundation", "url": "https://www.accellera.org/"}
external_ids: {"github_repo": "accellera-official/systemc"}
links:
  official_site: "https://www.accellera.org/downloads/standards/systemc"
  documentation: "https://github.com/accellera-official/systemc/blob/HEAD/README.md"
  repository: "https://github.com/accellera-official/systemc"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "Apache-2.0", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "Licence terms for the pinned SystemC release were not recorded in this record; check the Accellera repository licence files.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["C++"]
software_status:
  state: "active"
  replaced_by: null
  note: "SystemC is maintained by Accellera as an open standard library for ESL design and verification."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme": "semver", "latest_stable": "3.0.3", "lts": null, "tracked_majors": [{"major": "3", "status": "current", "released_at": null}]}
fit:
  use_when:
    - statement: "You model electronic systems in C++ at transaction level and need a standard simulation kernel before RTL exists."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You only simulate finished RTL; a Verilog simulator fits better than building SystemC models."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Executable C++ system models and standardisation versus modelling effort and a slower simulation loop than compiled RTL simulators."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:cpp", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "SystemC is a C++ class library; models are C++ code compiled with the SystemC headers and kernel.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:verilog", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Verilog models RTL directly, while SystemC models systems in C++ before RTL implementation.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:verilator"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Verilator simulates Verilog and SystemVerilog directly, while SystemC models electronic systems in C++ before RTL exists."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "SystemC models are native C++ code with full process privileges; build only trusted models and pin the SystemC release."}
evidence:
  - {"id": "ev-001", "claim": "The accellera-official/systemc repository is the home of the SystemC library maintained under the Accellera open standard.", "source_url": "https://github.com/accellera-official/systemc", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Accellera presents SystemC as the standard system-level modelling language and library for electronic design.", "source_url": "https://www.accellera.org/downloads/standards/systemc", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {id: "ev-003", claim: "Official accellera-official/systemc LICENSE file at HEAD is the Apache License, Version 2.0 text.", source_url: "https://raw.githubusercontent.com/accellera-official/systemc/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-004", "claim": "Latest stable version 3.0.3 confirmed via Official Accellera SystemC downloads page, Current Releases: 'SystemC 3.0.3 (Includes TLM)' dated 2026-11-17, above Previous Releases 3.0.2/3.0.1/3.0.0. (accessed 2026-12-12).", "source_url": "https://www.accellera.org/downloads/standards/systemc", "source_tier": "tier1_official_primary", "version_scope": "3.0.3", "observed_at": "2026-12-12"}
  - {"id": "ev-005", "claim": "Official pricing page states: SystemC Reference Implementation repo states Apache-2.0 license; no price stated. (accessed 2026-12-12).", "source_url": "https://github.com/accellera-official/systemc", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-006", claim: "Official Verilator site presents Verilator, a fast simulator for Verilog and SystemVerilog designs.", source_url: "https://www.verilator.org/", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
unknowns:
  - "No SPDX identifier was recorded in this record; confirm the licence terms of your pinned SystemC release in the repository."
  - "The exact latest stable SystemC release and your platform build recipe were not recorded."
spec:
  package_ecosystem: "cpp"
  package_name: "systemc"
  install_command: "build SystemC from source for your platform (see Accellera release notes)"
  module_formats: ["static_library", "shared_library"]
  runtime_requirements: "C++ compiler (C++11 or later)"
  tree_shakeable: null
  typescript_types: "none"
  zero_dependencies: false
---

# SystemC

## Overview
SystemC is a C++ library and simulation framework standardised by Accellera for system-level electronic design. Engineers model hardware and software behaviour as C++ modules with ports, signals, and processes scheduled by the SystemC kernel, from abstract transaction-level models down to cycle-accurate ones. It supports early architecture exploration and verification before RTL, and co-simulation with RTL simulators. Installation varies by platform and release, so builds follow the Accellera release notes for the pinned version rather than one universal package command.

## When to use
- You model electronic systems in C++ at transaction level and need a standard simulation kernel before RTL exists.
- Architecture exploration, virtual prototyping, and pre-RTL verification in C++.

## When to avoid
- You only simulate finished RTL; a Verilog simulator fits better than building SystemC models.
- Teams unwilling to write and maintain C++ modelling code for abstract system behaviour.

## Installation and setup
Build SystemC from source for your platform following the Accellera release notes (CMake sketch):
```bash
git clone https://github.com/accellera-official/systemc.git
cmake -S systemc -B systemc-build -DCMAKE_BUILD_TYPE=Release
cmake --build systemc-build -j
```

## Configuration and usage
A minimal SystemC module with a `sc_main` entry point:
```cpp
#include <systemc>

SC_MODULE(Pulse) {
  sc_out<int> y;
  void gen() { y.write(1); sc_wait(10, SC_NS); y.write(0); }
  SC_CTOR(Pulse) { SC_THREAD(gen); }
};

int sc_main(int, char*[]) {
  sc_signal<int> s;
  Pulse p("p");
  p.y(s);
  sc_start();
  return 0;
}
```

## Limitations and trade-offs
- Writing maintainable SystemC models is specialist C++ work with a modest hiring pool.
- Interpreted-mode modelling loops are slower than compiled RTL simulation for large designs.
- Executable C++ system models and standardisation versus modelling effort and a slower simulation loop than compiled RTL simulators.

## Security and trust
- SystemC models run as native code; only simulate models you trust on build machines.
- Pin the SystemC release and compiler flags per project, since ABI details differ between builds.

## Version notes
- SystemC releases are infrequent semver lines; the exact latest stable release was not recorded.
- Confirm the build recipe for your pinned release in the Accellera release notes before scripting installs.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | accellera-official/systemc repository hosts the SystemC library | github.com/accellera-official/systemc | 2026-12-11 |
| `ev-002` | Accellera presents SystemC as its system-level modelling standard | accellera.org/downloads/standards/systemc | 2026-12-11 |

**Unknowns:** No SPDX identifier was recorded in this record; confirm the licence terms of your pinned SystemC release in the repository. The exact latest stable SystemC release and your platform build recipe were not recorded.
