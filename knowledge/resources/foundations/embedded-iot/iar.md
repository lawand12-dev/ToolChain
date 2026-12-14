---
schema_version: "2.0.0"
id: "tech:iar"
record_revision: 1
kind: "developer_tool"
name: "IAR Embedded Workbench"
aliases: []
summary: "Proprietary IAR Embedded Workbench IDE and optimizing C/C++ compiler for microcontrollers, with device support, debugger, and static analysis tooling."
primary_category: "foundations"
subcategory: "embedded-iot"
tags: ["embedded", "compiler", "debugging", "performance"]
maintainer: {name: "IAR", type: "company", url: "https://www.iar.com/"}
links:
  official_site: "https://www.iar.com/"
  documentation: "https://docs.iar.com/"
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "Proprietary", status: "unknown", evidence_ids: ["ev-001"]}
pricing: {model: "paid", summary: "Proprietary IAR licence sold by architecture/edition under IAR terms; exact pricing was not recorded.", status: "unknown", evidence_ids: ["ev-001"]}
platforms: ["windows"]
languages: ["C", "C++"]
software_status:
  state: "active"
  replaced_by: null
  note: "IAR Embedded Workbench combines an optimizing compiler, C-SPY debugger, and optional C-STAT static analysis across many microcontroller architectures."
verification: {status: partially_verified, last_verified_at: '2026-12-11', review_interval_days: 180}
versions: {scheme: "major_minor", latest_stable: null, lts: null, tracked_majors: []}
fit:
  use_when:
    - statement: "You ship microcontroller firmware needing IAR's optimizing compiler, broad device support, and certified/safety-oriented workflows."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a free open-source toolchain or a Linux-native IDE flow; Arm GNU/GCC or PlatformIO fits better there."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Highly optimizing commercial compiler with deep device support versus proprietary per-architecture licensing and host constraints."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:gcc", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "GCC (including Arm GNU Toolchain) is the free open-source compiler alternative for the same microcontroller targets.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:zephyr", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Zephyr RTOS projects commonly standardise on GCC/Zephyr SDK toolchains instead of a proprietary IAR flow.", "status": "verified", "evidence_ids": ["ev-002"]}
security: {execution_model: "local_code", osv_ecosystem: null, openssf_scorecard: null, permissions_required: ["filesystem_read_write"], trust_notes: "IAR tools execute locally and manage licence seats; audit device packs and libraries, since compiled firmware runs with hardware privileges."}
evidence:
  - {id: "ev-001", claim: "IAR's documentation portal publishes user documentation for IAR releases under proprietary product terms rather than an SPDX licence.", source_url: "https://docs.iar.com/", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "IAR documentation covers Embedded Workbench releases and tools including the compiler, debugger, and build utilities for embedded targets.", source_url: "https://docs.iar.com/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official pricing page states: Official IAR site pitches its embedded platform with flexible licensing and cost-effective deployment; no public price amount was shown in highlights (commercial tool, quote/trial-led). (accessed 2026-12-12).", "source_url": "https://www.iar.com/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:iar: license.spdx (source: https://www.iar.com/embedded-development-tools/iar-embedded-workbench).'
    source_url: https://www.iar.com/embedded-development-tools/iar-embedded-workbench
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "No SPDX identifier was recorded: IAR Embedded Workbench is proprietary commercial software sold under IAR licence terms."
  - "The exact latest EWARM/EWxx major you licence and the architectures covered were not recorded; check iar.com before pinning."
spec:
  interface: "gui"
  install_methods: ["windows_installer", "iar_license_manager"]
  primary_workflows: ["EWARM project build", "C-SPY debugging", "C-STAT static analysis"]
  config_files: ["*.ewp", "*.eww"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: true
---

# IAR Embedded Workbench

## Overview
Proprietary IAR Embedded Workbench IDE and optimizing C/C++ compiler for microcontrollers, with device support, debugger, and static analysis tooling. IAR Embedded Workbench combines an optimizing compiler, C-SPY debugger, and optional C-STAT static analysis across many microcontroller architectures.

## When to use
- You ship microcontroller firmware needing IAR's optimizing compiler, broad device support, and certified/safety-oriented workflows.

## When to avoid
- You need a free open-source toolchain or a Linux-native IDE flow; Arm GNU/GCC or PlatformIO fits better there.

## Installation and setup
Install IAR Embedded Workbench for your architecture from IAR (licence required), then verify the build tool:
```bash
# Windows: install Embedded Workbench, then check IarBuild
IarBuild.exe --version
```

## Configuration and usage
Build an EWARM project from the command line:
```powershell
& 'C:\Program Files\IAR Systems\Embedded Workbench 9.2\common\bin\IarBuild.exe' project.ewp -build Debug
```

## Limitations and trade-offs
- Licences are per-architecture/edition, so multi-architecture teams juggle multiple seats and versions.
- Code optimised by IAR may use compiler-specific extensions that do not port cleanly to GCC/Clang.
- Highly optimizing commercial compiler with deep device support versus proprietary per-architecture licensing and host constraints.

## Security and trust
- IAR tools execute locally and manage licence seats; audit device packs and libraries, since compiled firmware runs with hardware privileges.
- Pin the exact version you deploy and track upstream security advisories for your release line.

## Version notes
- Embedded Workbench ships major.minor lines per architecture (EWARM, EW71, etc.); pin compiler and library versions per product.
- Exact latest stable release was not recorded in this record (see unknowns); verify before pinning in production.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | IAR's documentation portal publishes user documentation for IAR releases under proprietary product terms rather than an SPDX licence. | docs.iar.com | 2026-12-11 |
| `ev-002` | IAR documentation covers Embedded Workbench releases and tools including the compiler, debugger, and build utilities for embedded targets. | docs.iar.com | 2026-12-11 |

**Unknowns:** No SPDX identifier was recorded: IAR Embedded Workbench is proprietary commercial software sold under IAR licence terms. The exact latest EWARM/EWxx major you licence and the architectures covered were not recorded; check iar.com before pinning.
