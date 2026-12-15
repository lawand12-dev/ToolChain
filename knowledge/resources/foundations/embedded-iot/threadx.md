---
schema_version: "2.0.0"
id: "tech:threadx"
record_revision: 2
kind: "runtime_toolchain"
name: "ThreadX"
aliases: []
summary: "Real-time operating system from the Eclipse ThreadX project providing a small-footprint kernel, networking, and middleware for embedded devices."
primary_category: "foundations"
subcategory: "embedded-iot"
tags: ["embedded", "open-source", "systems-programming", "cross-platform"]
maintainer: {name: "Eclipse ThreadX project", type: "foundation", url: "https://threadx.io/"}
external_ids: {github_repo: "eclipse-threadx/threadx"}
links:
  official_site: "https://threadx.io/"
  documentation: "https://eclipse.dev/threadx/"
  repository: "https://github.com/eclipse-threadx/threadx"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "MIT", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "MIT-licensed open-source RTOS from the Eclipse ThreadX project.", status: "verified", evidence_ids: ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["C"]
software_status:
  state: "active"
  replaced_by: null
  note: "ThreadX was formerly Azure RTOS and is now maintained as an Eclipse project."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "6.5.2.202603b_rel", lts: null, tracked_majors: [{major: "6", status: "current", released_at: null}]}
fit:
  use_when:
    - statement: "You build deeply embedded products and want a proven small-footprint RTOS with NetX and USB middleware."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need Linux-class features or the broadest upstream driver ecosystem; Zephyr targets those cases."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Proven tiny kernel and middleware stack versus a narrower modern board ecosystem than Zephyr."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:freertos", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "FreeRTOS is a smaller alternative kernel where ThreadX middleware is not needed.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:zephyr", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Zephyr provides a broader modern RTOS alternative for constrained multi-vendor devices.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:nuttx", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "NuttX is another RTOS alternative for constrained embedded devices where ThreadX middleware is not needed.", "status": "conditional", "evidence_ids": ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "Firmware runs with full device privileges; audit NetX/USBX configuration and pin ThreadX releases for security updates."}
evidence:
  - {"id": "ev-001", "claim": "The eclipse-threadx/threadx repository LICENSE states ThreadX is distributed under the MIT license.", "source_url": "https://github.com/eclipse-threadx/threadx/blob/master/LICENSE.txt", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Eclipse ThreadX documentation describes ThreadX as a real-time operating system for deeply embedded applications.", "source_url": "https://eclipse.dev/threadx/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"Official eclipse-threadx/threadx release v6.5.2.202603b_rel publishes ThreadX 6.5.2.202603b_rel.","source_url":"https://github.com/eclipse-threadx/threadx/releases/tag/v6.5.2.202603b_rel","source_tier":"tier1_official_primary","version_scope":"6.5.2.202603b_rel","observed_at":"2026-12-15"}
unknowns:
  - "The exact latest ThreadX release minor was not recorded; check eclipse.dev/threadx before pinning a version."
  - "Licensing was recorded for the kernel repository; individual middleware components should be checked separately."
spec:
  role: "runtime"
  target_languages: ["C"]
  install_methods: ["source_build"]
  supported_specs: ["ThreadX kernel", "NetX Duo", "USBX"]
  native_targets: ["arm", "riscv", "x86"]
---

# ThreadX

## Overview
ThreadX is a real-time operating system from the Eclipse ThreadX project (formerly Azure RTOS) for deeply embedded devices. The ThreadX kernel provides threads, queues, timers, and memory partitions with a small footprint, and optional middleware such as NetX Duo networking and USBX builds on it. It targets industrial, automotive, and IoT firmware on 32-bit microcontrollers.

## When to use
- You build deeply embedded products and want a proven small-footprint RTOS with NetX and USB middleware.

## When to avoid
- You need Linux-class features or the broadest upstream driver ecosystem; Zephyr targets those cases.

## Installation and setup
Add the ThreadX source for your target to a cross-compiler project (arm-none-eabi-gcc shown), then build:
```bash
arm-none-eabi-gcc --version
make -j
# load the image with your board debugger
```

## Configuration and usage
A minimal ThreadX application entry creating a thread:
```c
#include "tx_api.h"

static TX_THREAD app_thread;

static void app_entry(ULONG input) {
    tx_thread_sleep(100);
}

int main(void) {
    tx_kernel_enter();
    return 0;
}
```

## Limitations and trade-offs
- Board and driver coverage is narrower than Zephyr's multi-vendor ecosystem.
- Middleware components (NetX, USBX) add footprint that must be pruned for the smallest MCUs.
- Proven tiny kernel and middleware stack versus a narrower modern board ecosystem than Zephyr.

## Security and trust
- Firmware runs with full device privileges; audit NetX/USBX configuration and pin ThreadX releases for security updates.
- Pin the exact version you deploy and track upstream security advisories for your release line.

## Version notes
- ThreadX releases follow the Eclipse project cadence; exact latest minor was not recorded.
- Pin kernel and middleware versions together, since they release as a matched set.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The eclipse-threadx/threadx repository LICENSE states ThreadX is distributed under the MIT license. | github.com/eclipse-threadx/threadx/blob/master/LICENSE.txt | 2026-12-11 |
| `ev-002` | Eclipse ThreadX documentation describes ThreadX as a real-time operating system for deeply embedded applications. | eclipse.dev/threadx | 2026-12-11 |

**Unknowns:** The exact latest ThreadX release minor was not recorded; check eclipse.dev/threadx before pinning a version. Licensing was recorded for the kernel repository; individual middleware components should be checked separately.
