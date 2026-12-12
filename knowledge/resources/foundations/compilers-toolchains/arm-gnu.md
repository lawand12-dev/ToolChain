---
schema_version: "2.0.0"
id: "tech:arm-gnu"
record_revision: 1
kind: "runtime_toolchain"
name: "Arm GNU Toolchain"
aliases: []
summary: "Free Arm-supplied GNU cross-toolchain (GCC, Binutils, GDB, libraries) for bare-metal and Linux targets across Cortex-A, Cortex-R, and Cortex-M processors."
primary_category: "foundations"
subcategory: "compilers-toolchains"
tags: ["compiler", "embedded", "systems-programming", "cross-platform"]
maintainer: {name: "Arm", type: "company", url: "https://developer.arm.com/"}
links:
  official_site: "https://developer.arm.com/dev2/Tools%20and%20Software/GNU%20Toolchain"
  documentation: null
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: null, status: "unknown", evidence_ids: ["ev-001"]}
pricing: {model: "free", summary: "Free to download and use per Arm; bundled GCC/Binutils/glibc/Newlib/GDB components carry their own GPL/LGPL terms.", status: "verified", evidence_ids: ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["C", "C++", "Assembly"]
software_status:
  state: "active"
  replaced_by: null
  note: "Arm GNU Toolchain is Arm's validated, twice-yearly packaged release of GCC, Binutils, GDB, glibc/Newlib for Arm architectures."
verification: {status: partially_verified, last_verified_at: '2026-12-11', review_interval_days: 180}
versions: {scheme: "major_minor", latest_stable: "16.2.rel1", lts: null, tracked_majors: []}
fit:
  use_when:
    - statement: "You cross-compile bare-metal or Linux C/C++ for Cortex-A/R/M and Neoverse targets and want a validated free Arm-supplied toolchain."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need your silicon vendor's qualified compiler (Keil/IAR) or a Clang/LLVM-based flow; those fit better for certification or LLVM tooling."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Validated free cross-toolchain with broad Arm coverage versus community-supported releases with no warranty for your specific use case."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:gcc", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Arm GNU Toolchain packages GCC and Binutils from upstream open-source projects for Arm targets.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:clang", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Clang/LLVM is an alternative cross-compiler path for Arm targets when LLVM tooling is preferred.", "status": "verified", "evidence_ids": ["ev-002"]}
security: {execution_model: "local_code", osv_ecosystem: null, openssf_scorecard: null, permissions_required: ["filesystem_read_write"], trust_notes: "Download toolchains only from Arm or your distribution and verify checksums; cross-compilers execute build scripts with host privileges."}
evidence:
  - {id: "ev-001", claim: "Arm's GNU Toolchain page states the toolchain is free to download and use, integrating GCC, Binutils, glibc, Newlib, and GDB under their component licences.", source_url: "https://developer.arm.com/dev2/Tools%20and%20Software/GNU%20Toolchain", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Arm's GNU Toolchain overview lists support for C/C++ on Arm A, R, and M profile CPUs (Cortex-A/R/M and Neoverse) with bare-metal and Linux variants.", source_url: "https://developer.arm.com/dev2/Tools%20and%20Software/GNU%20Toolchain", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 16.2.rel1 confirmed via Arm GitLab gnu-toolchains-for-arm generic package 'gnu-toolchain' version 16.2.rel1 created 2026-12-09 is the newest package (next: 15.3.rel2, 2026-10-12); developer.arm.com states new releases from 15.3.Rel1…", "source_url": "https://gitlab.arm.com/tooling/gnu-toolchains-for-arm/-/packages/5371", "source_tier": "tier1_official_primary", "version_scope": "16.2.rel1", "observed_at": "2026-12-12"}
unknowns:
  - "No SPDX identifier was recorded: Arm GNU Toolchain bundles GCC/Binutils/GDB (GPL) and glibc/Newlib (LGPL/BSD-style) components under separate terms."
  - "The exact latest Arm GNU Toolchain release for your host/target variant was not recorded; check Arm developer downloads before pinning."
spec:
  role: "compiler"
  target_languages: ["C", "C++"]
  install_methods: ["tarball_installer", "system_package_manager"]
  supported_specs: ["Arm A/R/M profiles", "Cortex-A/R/M and Neoverse", "bare-metal and Linux targets"]
  native_targets: ["aarch32", "aarch64"]
---

# Arm GNU Toolchain

## Overview
Free Arm-supplied GNU cross-toolchain (GCC, Binutils, GDB, libraries) for bare-metal and Linux targets across Cortex-A, Cortex-R, and Cortex-M processors. Arm GNU Toolchain is Arm's validated, twice-yearly packaged release of GCC, Binutils, GDB, glibc/Newlib for Arm architectures.

## When to use
- You cross-compile bare-metal or Linux C/C++ for Cortex-A/R/M and Neoverse targets and want a validated free Arm-supplied toolchain.

## When to avoid
- You need your silicon vendor's qualified compiler (Keil/IAR) or a Clang/LLVM-based flow; those fit better for certification or LLVM tooling.

## Installation and setup
Download the Arm GNU Toolchain tarball for your host from Arm, unpack it, and verify the cross-compiler:
```bash
tar -xf arm-gnu-toolchain-*.tar.xz
export PATH=$PWD/arm-gnu-toolchain-*/bin:$PATH
arm-none-eabi-gcc --version
```

## Configuration and usage
Cross-compile a bare-metal C file for Cortex-M:
```c
#include <stdint.h>
volatile uint32_t *const LED = (uint32_t *)0x40021000;
int main(void) { *LED = 1; for (;;) { } }
```

## Limitations and trade-offs
- Releases are community supported with no warranty and are not tailored to every silicon vendor's errata or qualification needs.
- Bare-metal and Linux variants differ (newlib vs glibc sysroot); picking the wrong variant wastes days.
- Validated free cross-toolchain with broad Arm coverage versus community-supported releases with no warranty for your specific use case.

## Security and trust
- Download toolchains only from Arm or your distribution and verify checksums; cross-compilers execute build scripts with host privileges.
- Pin the exact version you deploy and track upstream security advisories for your release line.

## Version notes
- Arm releases the toolchain twice a year; pin the exact release and variant (bare-metal vs Linux) per project.
- Exact latest stable release was not recorded in this record (see unknowns); verify before pinning in production.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Arm's GNU Toolchain page states the toolchain is free to download and use, integrating GCC, Binutils, glibc, Newlib, and GDB under their component licences. | developer.arm.com/dev2/Tools%20and%20Software/GNU%20Toolchain | 2026-12-11 |
| `ev-002` | Arm's GNU Toolchain overview lists support for C/C++ on Arm A, R, and M profile CPUs (Cortex-A/R/M and Neoverse) with bare-metal and Linux variants. | developer.arm.com/dev2/Tools%20and%20Software/GNU%20Toolchain | 2026-12-11 |

**Unknowns:** No SPDX identifier was recorded: Arm GNU Toolchain bundles GCC/Binutils/GDB (GPL) and glibc/Newlib (LGPL/BSD-style) components under separate terms. The exact latest Arm GNU Toolchain release for your host/target variant was not recorded; check Arm developer downloads before pinning.
