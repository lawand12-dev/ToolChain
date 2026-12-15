---
schema_version: "2.0.0"
id: "tech:sdcc"
record_revision: 2
kind: "runtime_toolchain"
name: "SDCC"
aliases: ["Small Device C Compiler"]
summary: "C compiler for 8-bit and 16-bit microcontrollers generating assembly and machine code for embedded firmware across many small-device ports."
primary_category: "foundations"
subcategory: "compilers-toolchains"
tags: ["compiler", "embedded", "gpl", "cross-platform"]
maintainer: {"name": "SDCC community", "type": "community", "url": "https://sdcc.sourceforge.io/"}
links:
  official_site: "https://sdcc.sourceforge.io/"
  documentation: "https://sdcc.sourceforge.net/doc/sdccman.pdf"
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "GPL-3.0-or-later", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "GPL-3.0-or-later licensed open-source compiler collection for small devices.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["C"]
software_status:
  state: "active"
  replaced_by: null
  note: "SDCC is actively maintained as the principal open-source C compiler for small microcontroller families."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme": "semver", "latest_stable": "4.6.0", "lts": null, "tracked_majors": [{"major": "4", "status": "current", "released_at": null}]}
fit:
  use_when:
    - statement: "You write firmware in C for 8051, Z80-class, STM8, or similar small microcontrollers and need an open cross-compiler."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You target 32-bit application processors where GCC or Clang ports and optimisers are the right toolchain."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Broad small-device ports and free licensing versus code-size and optimisation limits on constrained targets."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:c", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "SDCC compiles C source programs for small-device microcontroller targets.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:gcc", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "GCC is the alternative compiler for larger processors; SDCC covers 8/16-bit microcontroller families GCC does not target.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:clang"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Clang is a general-purpose C compiler frontend for application platforms while SDCC targets 8/16-bit microcontroller families."
    status: "conditional"
    evidence_ids: ["ev-002"]
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "Compilers execute build scripts with your privileges; obtain SDCC from the project site and pin the exact release and port."}
evidence:
  - {"id": "ev-001", "claim": "The SDCC project site presents SDCC as free software distributed under the GNU General Public License for small-device development.", "source_url": "https://sdcc.sourceforge.io/", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The SDCC project site describes SDCC as a C compiler for 8051, Z80, STM8, and other small-device targets generating assembly code.", "source_url": "https://sdcc.sourceforge.io/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 4.6.0 confirmed via Official SDCC homepage news: '2026-06-22: SDCC 4.6.0 released' (4.6.0 RC2 on 2026-06-14 is earlier). (accessed 2026-12-12).", "source_url": "https://sdcc.sourceforge.io/", "source_tier": "tier1_official_primary", "version_scope": "4.6.0", "observed_at": "2026-12-12"}
unknowns:
  - "The exact latest stable SDCC release minor was not recorded; check sdcc.sourceforge.io before pinning a toolchain version."
  - "Which SDCC port (mcs51, z80, stm8, pic14/pic16) and device support your firmware needs was not recorded."
spec:
  role: "compiler"
  target_languages: ["C"]
  install_methods: ["system_package_manager", "release_archive", "source_build"]
  supported_specs: ["ISO C subset for small devices", "Intel 8051 (mcs51) port", "Z80 and STM8 ports"]
  native_targets: ["linux-x64", "darwin-x64", "windows-x64"]
---

# SDCC

## Overview
SDCC, the Small Device C Compiler, is a free compiler for C programs targeting 8-bit and 16-bit microcontrollers. It supports families such as Intel 8051, Z80-class processors, STM8, and PIC14/PIC16, generating assembly that is assembled and linked into firmware images. SDCC is the principal open-source route for programming those small devices in C without vendor toolchains. The project distributes SDCC under the GNU General Public License.

## When to use
- You write firmware in C for 8051, Z80-class, STM8, or similar small microcontrollers and need an open cross-compiler.
- Legacy and educational microcontroller projects standardised on SDCC ports and libraries.

## When to avoid
- You target 32-bit application processors where GCC or Clang ports and optimisers are the right toolchain.
- Code needing full hosted C libraries, threads, or large modern language features on small targets.

## Installation and setup
Install SDCC from your distribution package manager, then confirm the compiler:
```bash
sudo apt install -y sdcc
sdcc --version
```

## Configuration and usage
Compile a minimal firmware program for the 8051 port:
```c
void main(void)
{
    while (1) {
    }
}
```
Build it with the chosen port, for example `sdcc -mmcs51 main.c`, producing assembly and hex output via the assembler and linker.

## Limitations and trade-offs
- Code size and optimisation on constrained ports lag modern GCC and Clang backends.
- Port quality and device-header support vary by microcontroller family; verify per target.
- Broad small-device ports and free licensing versus code-size and optimisation limits on constrained targets.

## Security and trust
- Compiler builds run with your privileges; only compile trusted firmware sources in release pipelines.
- Pin the SDCC release and port per product, since code generation changes can affect timing-sensitive firmware.

## Version notes
- SDCC ships regular semver-style releases; the exact latest stable release was not recorded.
- Pin release plus port together, because libraries and device support evolve per port.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | SDCC project site presents SDCC as GPL free software for small devices | sdcc.sourceforge.io | 2026-12-11 |
| `ev-002` | SDCC project site describes ports for 8051, Z80, STM8, and other small devices | sdcc.sourceforge.io | 2026-12-11 |

**Unknowns:** The exact latest stable SDCC release minor was not recorded; check sdcc.sourceforge.io before pinning a toolchain version. Which SDCC port (mcs51, z80, stm8, pic14/pic16) and device support your firmware needs was not recorded.
