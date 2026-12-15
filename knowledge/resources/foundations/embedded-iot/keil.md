---
schema_version: "2.0.0"
id: "tech:keil"
record_revision: 2
kind: "developer_tool"
name: "Keil MDK"
aliases: []
summary: "Proprietary Arm Keil MDK integrated development environment with uVision IDE, Arm Compiler, and debugger for Cortex-M microcontroller firmware."
primary_category: "foundations"
subcategory: "embedded-iot"
tags: ["embedded", "compiler", "debugging"]
maintainer: {name: "Arm (Keil)", type: "company", url: "https://www.keil.arm.com/"}
links:
  official_site: "https://www.keil.arm.com/"
  documentation: "https://www.keil.com/support/man/docs/uv4/"
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "Proprietary", status: "unknown", evidence_ids: ["ev-001"]}
pricing: {model: "freemium", summary: "Proprietary Keil editions (Community free for non-commercial use; Essential/Professional paid for commercial use) under Arm licence terms.", status: "unknown", evidence_ids: ["ev-001"], "tiers": [{name: "Keil MDK v6 Essential", price_usd_month: 99, summary: "$99 per license per month; one license required per user, including service accounts. Automatically renewing subscription with support and maintenance; legacy tools are not included."}]}
platforms: ["windows"]
languages: ["C", "C++"]
software_status:
  state: "active"
  replaced_by: null
  note: "Keil MDK bundles the uVision IDE, Arm Compiler 6, CMSIS packs, and debugger support for Cortex-M devices from all silicon vendors."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "major_minor", latest_stable: "6", lts: null, tracked_majors: [{major: "6", status: "current", released_at: null}]}
fit:
  use_when:
    - statement: "You develop Cortex-M firmware with vendor CMSIS packs, the uVision debugger, and a commercially supported Arm Compiler toolchain."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need an open-source, Linux-hosted, or multi-vendor-agnostic flow; Arm GNU Toolchain with GCC or PlatformIO fits better there."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Polished vendor-supported Cortex-M IDE/debugger versus proprietary licensing and a Windows-centric uVision host."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:gcc", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "GCC via the Arm GNU Toolchain is the free open-source alternative compiler for Cortex-M firmware.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:freertos", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "MDK integrates CMSIS-RTOS2 and middleware, and FreeRTOS kernels are commonly built/debugged inside Keil MDK projects.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:zephyr", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Zephyr RTOS applications for Arm Cortex-M targets can be built and debugged with Keil MDK tooling.", "status": "conditional", "evidence_ids": ["ev-002"]}
security: {execution_model: "local_code", osv_ecosystem: null, openssf_scorecard: null, permissions_required: ["filesystem_read_write"], trust_notes: "Keil tools run on the host and download device packs/support code; keep licence seats managed and audit pack contents before shipping firmware."}
evidence:
  - {id: "ev-001", claim: "Arm Keil states MDK tools are free for non-commercial projects under the Community Edition licence, while commercial use needs an Essential or Professional licence.", source_url: "https://www.keil.arm.com/", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Keil describes MDK as a complete development environment for Arm Cortex-M microcontrollers including uVision IDE, Arm C/C++ compiler, and debugger support.", source_url: "https://www.keil.com/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official pricing page states: Keil MDK tools are free for non-commercial projects under Community Edition license; commercial use requires Essential or Professional Edition license, per official Arm Keil page. (accessed 2026-12-12).", "source_url": "https://www.keil.arm.com/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "The official Arm Keil site describes MDK licensing, with Community Edition free for non-commercial projects and commercial editions for professional use."
    source_url: "https://www.keil.arm.com/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:keil: pricing.tiers (source: https://store.arm.com/mdk-6/essentials/?billingInterval=monthly).'
    source_url: https://store.arm.com/mdk-6/essentials/?billingInterval=monthly
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "No SPDX identifier was recorded: Keil MDK is proprietary Arm software distributed under Community/Essential/Professional edition licences."
  - "The exact latest MDK major/minor you licence was not recorded; check keil.arm.com before pinning a release."
spec:
  interface: "gui"
  install_methods: ["windows_installer", "mdk_community_edition"]
  primary_workflows: ["uVision project build", "ULINK/J-Link debugging", "CMSIS pack management"]
  config_files: ["*.uvprojx", "*.uvoptx"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: true
---

# Keil MDK

## Overview
Proprietary Arm Keil MDK integrated development environment with uVision IDE, Arm Compiler, and debugger for Cortex-M microcontroller firmware. Keil MDK bundles the uVision IDE, Arm Compiler 6, CMSIS packs, and debugger support for Cortex-M devices from all silicon vendors.

## When to use
- You develop Cortex-M firmware with vendor CMSIS packs, the uVision debugger, and a commercially supported Arm Compiler toolchain.

## When to avoid
- You need an open-source, Linux-hosted, or multi-vendor-agnostic flow; Arm GNU Toolchain with GCC or PlatformIO fits better there.

## Installation and setup
Download Keil MDK for Windows from Arm, install with your licence (Community Edition is free for non-commercial use), then launch uVision:
```bash
# Windows: run the MDK installer from keil.arm.com, then open uVision
UV4.exe --version
```

## Configuration and usage
Build a project from the command line (useful in CI):
```powershell
& 'C:\Keil_v5\UV4\UV4.exe' -b project.uvprojx -t 'Target 1' -o build.log
```

## Limitations and trade-offs
- uVision is Windows-hosted; Linux/macOS teams need Keil Studio/VS Code workflows or a different toolchain.
- Commercial use requires paid Essential/Professional licences once past Community/limits terms.
- Polished vendor-supported Cortex-M IDE/debugger versus proprietary licensing and a Windows-centric uVision host.

## Security and trust
- Keil tools run on the host and download device packs/support code; keep licence seats managed and audit pack contents before shipping firmware.
- Pin the exact version you deploy and track upstream security advisories for your release line.

## Version notes
- MDK majors (5.x, 6.x) pair with Arm Compiler versions; pin MDK, compiler, and device pack versions per product.
- Exact latest stable release was not recorded in this record (see unknowns); verify before pinning in production.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Arm Keil states MDK tools are free for non-commercial projects under the Community Edition licence, while commercial use needs an Essential or Professional licence. | www.keil.arm.com | 2026-12-11 |
| `ev-002` | Keil describes MDK as a complete development environment for Arm Cortex-M microcontrollers including uVision IDE, Arm C/C++ compiler, and debugger support. | www.keil.com | 2026-12-11 |

**Unknowns:** No SPDX identifier was recorded: Keil MDK is proprietary Arm software distributed under Community/Essential/Professional edition licences. The exact latest MDK major/minor you licence was not recorded; check keil.arm.com before pinning a release.
