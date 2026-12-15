---
schema_version: "2.0.0"
id: "tech:ecos"
record_revision: 2
kind: "runtime_toolchain"
name: "eCos"
aliases: []
summary: "Open-source real-time operating system for embedded systems providing a configurable kernel, networking, and hardware abstraction."
primary_category: "foundations"
subcategory: "embedded-iot"
tags: ["embedded", "open-source", "systems-programming", "cross-platform"]
maintainer: {name: "eCos community (Sourceware)", type: "community", url: "https://ecos.sourceware.org/"}
links:
  official_site: "https://ecos.sourceware.org/"
  documentation: "https://ecos.sourceware.org/docs-latest/"
  repository: "https://sourceware.org/git/ecos.git"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "GPL-2.0-only", status: "unknown", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "Licensing terms were not recorded for this record; eCos uses GPL terms with a hardware linking exception.", status: "unknown", evidence_ids: ["ev-001"]}
platforms: ["linux", "cross-platform"]
languages: ["C", "C++"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "eCos development continues on Sourceware at a slow, mature pace."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "3.0", lts: null, tracked_majors: [{major: "3", status: "current", released_at: null}]}
fit:
  use_when:
    - statement: "You build embedded firmware needing a mature configurable RTOS with networking on supported microcontrollers."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need modern board support, ThreadX/Zephyr driver breadth, or rapid upstream releases; Zephyr fits better today."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Mature configurable kernel with networking versus slow upstream pace and ageing board support."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:freertos", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "FreeRTOS is a smaller alternative RTOS where eCos's networking and configurability are not needed.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:zephyr", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Zephyr is a modern alternative RTOS with broader current board and driver support.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:threadx", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "eCos and ThreadX are both real-time operating systems for embedded targets.", "status": "conditional", "evidence_ids": ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "Firmware runs with hardware privileges on-device; audit eCos packages and enable the strongest available application isolation."}
evidence:
  - {"id": "ev-001", "claim": "The eCos project site on Sourceware presents eCos as an open-source RTOS for embedded systems.", "source_url": "https://ecos.sourceware.org/", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "eCos documentation describes the eCos kernel, packages, and configuration system for embedded targets.", "source_url": "https://ecos.sourceware.org/docs-latest/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Official pricing page states: Official site: eCos license version 2.0 approved/listed by the Open Source Initiative and conforms to the Open Source Definition; no price stated. (accessed 2026-12-12).", "source_url": "https://ecos.sourceware.org/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official eCos legal page describes eCos licensing conditions and links the eCos License Overview."
    source_url: "https://ecos.sourceware.org/legal.html"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official eCos getting started page references the pre-built eCos 3.0 host tools for 32-bit Linux."
    source_url: "https://ecos.sourceware.org/getstart.html"
    source_tier: "tier1_official_primary"
    version_scope: "3.0"
    observed_at: "2026-12-15"
unknowns:
  - "No SPDX identifier was recorded: eCos licensing uses GPL terms with a linking exception that varies by component."
  - "The exact latest eCos release and the target board support you need were not recorded."
spec:
  role: "runtime"
  target_languages: ["C", "C++"]
  install_methods: ["source_build", "system_package_manager"]
  supported_specs: ["eCos kernel", "RedBoot"]
  native_targets: ["arm", "x86", "mips"]
---

# eCos

## Overview
eCos is an open-source real-time operating system for embedded systems, built around a highly configurable C/C++ kernel. Components for networking, filesystems, and device drivers are selected at build time through the eCos Configuration Tool, and RedBoot provides boot and flash management. eCos is a mature choice for established embedded products on supported architectures.

## When to use
- You build embedded firmware needing a mature configurable RTOS with networking on supported microcontrollers.

## When to avoid
- You need modern board support, ThreadX/Zephyr driver breadth, or rapid upstream releases; Zephyr fits better today.

## Installation and setup
Build eCos for your target with the eCos Configuration Tool and a cross-compiler, following the docs for your board:
```bash
# install arm cross-compiler and eCos config tool for your target
arm-none-eabi-gcc --version
# configure, build, and flash the eCos image for your board
```

## Configuration and usage
A minimal eCos application thread entry point:
```c
#include <pkgconf/kernel.h>
#include <cyg/kernel/kapi.h>

static void app(cyg_addrword data)
{
    diag_printf("Hello from eCos\n");
}

CYG_IMPLEMENT_THREAD(app);
```

## Limitations and trade-offs
- Upstream development is slow and board support ages compared with Zephyr or ThreadX.
- GPL-with-exception licensing needs legal review for closed embedded products.
- Mature configurable kernel with networking versus slow upstream pace and ageing board support.

## Security and trust
- Firmware runs with hardware privileges on-device; audit eCos packages and enable the strongest available application isolation.
- Pin the exact version you deploy and track upstream security advisories for your release line.

## Version notes
- eCos releases are infrequent semver lines; exact latest minor was not recorded.
- Pin the eCos version and configuration for a product, since packages evolve independently.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The eCos project site on Sourceware presents eCos as an open-source RTOS for embedded systems. | ecos.sourceware.org | 2026-12-11 |
| `ev-002` | eCos documentation describes the eCos kernel, packages, and configuration system for embedded targets. | ecos.sourceware.org/docs-latest | 2026-12-11 |

**Unknowns:** No SPDX identifier was recorded: eCos licensing uses GPL terms with a linking exception that varies by component. The exact latest eCos release and the target board support you need were not recorded.
