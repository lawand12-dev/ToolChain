---
schema_version: "2.0.0"
id: "tech:chibios"
record_revision: 2
kind: "runtime_toolchain"
name: "ChibiOS"
aliases: []
summary: "Compact real-time operating system for embedded microcontrollers providing a preemptive kernel, hardware abstraction, and device drivers."
primary_category: "foundations"
subcategory: "embedded-iot"
tags: ["embedded", "systems-programming", "cross-platform"]
maintainer: {name: "Giovanni Di Sirio", type: "individual", url: "https://www.chibios.org/"}
external_ids: {github_repo: "ChibiOS/ChibiOS"}
links:
  official_site: "https://www.chibios.org/"
  documentation: "https://www.chibios.org/dokuwiki/"
  repository: "https://github.com/ChibiOS/ChibiOS"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "GPL-3.0", status: "unknown", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "Licence terms were not recorded for this record; ChibiOS components carry GPL terms with exceptions that vary.", status: "unknown", evidence_ids: ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["C"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "ChibiOS is maintained by its author with periodic stable releases."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "21.11.5", lts: null, tracked_majors: [{major: "21", status: "current", released_at: null}]}
fit:
  use_when:
    - statement: "You write small microcontroller firmware in C and want a compact preemptive RTOS with drivers and HAL support."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need the broadest board support or a foundation-backed ecosystem; Zephyr or FreeRTOS may fit better."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Compact capable kernel and drivers versus single-maintainer pace and GPL licensing review."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:freertos", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "FreeRTOS is a widely deployed alternative small RTOS kernel for microcontrollers.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:zephyr", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Zephyr offers a broader modern RTOS and driver ecosystem for constrained devices.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {target_id: "tech:mbed", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "ChibiOS and mbed RTOS both target embedded microcontrollers with real-time kernels and hardware abstraction layers.", status: "conditional", evidence_ids: ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "Firmware is privileged on-device code; audit ChibiOS HAL drivers and confirm licensing when shipping closed products."}
evidence:
  - {"id": "ev-001", "claim": "The ChibiOS website presents ChibiOS as a compact RTOS for embedded applications using microcontrollers.", "source_url": "https://www.chibios.org/", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "ChibiOS documentation describes the ChibiOS/RT kernel, HAL, and low-level drivers for supported boards.", "source_url": "https://www.chibios.org/dokuwiki/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {id: "ev-003", claim: "Official ChibiOS/ChibiOS license.txt contains the GNU General Public License version 3 text.", source_url: "https://raw.githubusercontent.com/ChibiOS/ChibiOS/master/license.txt", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-004", "claim": "Latest stable version 21.11.5 confirmed via ChibiOS SourceForge files page (official download host linked from chibios.org): 'Download Latest Version ChibiOS_21.11.5.7z' (2026-04-04), newest file in the Branch 21.11.x folder; GitHub ChibiOS/ChibiOS has no…", "source_url": "https://sourceforge.net/projects/chibios/files/", "source_tier": "tier1_official_primary", "version_scope": "21.11.5", "observed_at": "2026-12-12"}
  - {"id": "ev-005", "claim": "Official pricing page states: Repo About/Resources states GPL-3.0 license; no price stated in highlights. (accessed 2026-12-12).", "source_url": "https://github.com/ChibiOS/ChibiOS", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
unknowns:
  - "No SPDX identifier was recorded: licensing varies between ChibiOS/RT, HAL, and contributed components."
  - "The exact latest stable ChibiOS release for your board was not recorded; check chibios.org before pinning."
spec:
  role: "runtime"
  target_languages: ["C"]
  install_methods: ["source_build"]
  supported_specs: ["ChibiOS/RT", "ChibiOS/HAL"]
  native_targets: ["arm", "avr", "msp430"]
---

# ChibiOS

## Overview
ChibiOS is a compact real-time operating system for microcontrollers, combining the ChibiOS/RT preemptive kernel with a hardware abstraction layer and low-level drivers. Applications use threads, virtual timers, and synchronisation primitives in C, with optional RTOS-less lightweight (LLD) driver use. It targets small ARM and other microcontroller firmware where FreeRTOS-class footprint matters.

## When to use
- You write small microcontroller firmware in C and want a compact preemptive RTOS with drivers and HAL support.

## When to avoid
- You need the broadest board support or a foundation-backed ecosystem; Zephyr or FreeRTOS may fit better.

## Installation and setup
Copy the ChibiOS source tree for your board into a cross-compiler project (arm-none-eabi-gcc shown), then build:
```bash
arm-none-eabi-gcc --version
make -j
# flash the resulting binary with your board debugger
```

## Configuration and usage
A minimal ChibiOS application thread:
```c
#include "ch.h"
#include "hal.h"

static THD_FUNCTION(app_thread, arg) {
    (void)arg;
    while (true) {
        palTogglePad(GPIOA, 5);
        chThdSleepMilliseconds(500);
    }
}
```

## Limitations and trade-offs
- Single-maintainer development means slower releases and less community support than FreeRTOS.
- GPL licensing with exceptions requires review for commercial firmware distribution.
- Compact capable kernel and drivers versus single-maintainer pace and GPL licensing review.

## Security and trust
- Firmware is privileged on-device code; audit ChibiOS HAL drivers and confirm licensing when shipping closed products.
- Pin the exact version you deploy and track upstream security advisories for your release line.

## Version notes
- ChibiOS ships periodic stable releases; exact latest minor was not recorded.
- Pin the ChibiOS release matching your board port and compiler version.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The ChibiOS website presents ChibiOS as a compact RTOS for embedded applications using microcontrollers. | www.chibios.org | 2026-12-11 |
| `ev-002` | ChibiOS documentation describes the ChibiOS/RT kernel, HAL, and low-level drivers for supported boards. | www.chibios.org/dokuwiki | 2026-12-11 |

**Unknowns:** No SPDX identifier was recorded: licensing varies between ChibiOS/RT, HAL, and contributed components. The exact latest stable ChibiOS release for your board was not recorded; check chibios.org before pinning.
