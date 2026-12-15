---
schema_version: "2.0.0"
id: "tech:contiki-ng"
record_revision: 2
kind: "runtime_toolchain"
name: "Contiki-NG"
aliases: []
summary: "Open-source operating system for constrained IoT devices with IPv6 networking, built for low-power wireless sensor networks."
primary_category: "foundations"
subcategory: "embedded-iot"
tags: [embedded, open-source, cross-platform, systems-programming]
maintainer: {"name": "Contiki-NG contributors", "type": "community", "url": "https://www.contiki-ng.org/"}
external_ids: {"github_repo": "contiki-ng/contiki-ng"}
links:
  official_site: "https://www.contiki-ng.org/"
  documentation: "https://docs.contiki-ng.org/"
  repository: "https://github.com/contiki-ng/contiki-ng"
  changelog: "https://github.com/contiki-ng/contiki-ng/releases"
  pricing: null
  security_advisories: null
license: {"spdx": "BSD-3-Clause", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "BSD-3-Clause licensed open-source IoT operating system.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: [linux, macos, windows, cross-platform]
languages: ["C"]
software_status:
  state: "active"
  replaced_by: null
  note: "Research-born IoT OS with Cooja network simulator and extensive wireless examples."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: semver, latest_stable: "5.2", lts: null, tracked_majors: [{major: "5", status: "current", released_at: null}]}
fit:
  use_when:
    - statement: "You build low-power IPv6 sensor/mesh firmware for constrained radios and want simulation before hardware."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You ship rich Linux-class devices or one-off bare-metal loops; Yocto/OpenWrt or a HAL fits better."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Proven low-power IPv6/mesh stack and simulator versus a specialised niche OS with a steeper API curve."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:zephyr", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Zephyr is the broad-vendor modern RTOS; Contiki-NG specialises in low-power IPv6 wireless.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:freertos", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "FreeRTOS is a minimal kernel; Contiki-NG adds networking, Cooja simulation, and IoT protocols.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {target_id: "tech:riot-os", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "Both target constrained Internet of Things devices, with RIOT providing a POSIX-like real-time operating system and Contiki-NG specialising in low-power IPv6 networking.", status: "conditional", evidence_ids: ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "Local tooling runs with user privileges; audit third-party inputs before building or executing them."}
evidence:
  - {"id": "ev-001", "claim": "The contiki-ng/contiki-ng repository LICENSE states Contiki-NG is distributed under the BSD 3-clause license.", "source_url": "https://github.com/contiki-ng/contiki-ng/blob/master/LICENSE", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Contiki-NG documentation describes Contiki-NG as an open-source operating system for the Internet of Things with IPv6 networking support.", "source_url": "https://docs.contiki-ng.org/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 5.2 confirmed via Official contiki-ng/contiki-ng GitHub latest release tag release/v5.2. (accessed 2026-12-12).", "source_url": "https://github.com/contiki-ng/contiki-ng/releases/tag/release/v5.2", "source_tier": "tier1_official_primary", "version_scope": "5.2", "observed_at": "2026-12-12"}
unknowns:
  - "The exact latest stable Contiki-NG release was not recorded; check docs.contiki-ng.org before pinning."
  - "Per-board radio driver maturity for your target hardware was not recorded."
spec:
  role: "runtime"
  target_languages: ["C"]
  install_methods: ["git_clone_submodules", "source_build"]
  supported_specs: ["IPv6/6LoWPAN", "Cooja simulation"]
  native_targets: ["native_posix", "msp430", "arm"]
---

# Contiki-NG

## Overview
Contiki-NG is an open-source operating system for constrained, low-power IoT devices, descended from Contiki and optimised for IPv6 wireless sensor networks. Its event-driven process model, 6LoWPAN/RPL networking, and Cooja simulator let you test thousand-node meshes on a workstation before flashing hardware. It targets radios and microcontrollers where every milliwatt and kilobyte counts.

## When to use
- You build low-power IPv6 sensor/mesh firmware for constrained radios and want simulation before hardware.
- Low-power IPv6 sensor networks, mesh firmware, and wireless protocol research with Cooja simulation.

## When to avoid
- You ship rich Linux-class devices or one-off bare-metal loops; Yocto/OpenWrt or a HAL fits better.
- Linux-class appliances, rich user interfaces, or single-MCU bare-metal loops needing no networking OS.

## Installation and setup
Clone with submodules and build the hello-world example for the native (POSIX) target:
```bash
git clone --recurse-submodules https://github.com/contiki-ng/contiki-ng
cd contiki-ng/examples/hello-world
make TARGET=native
./hello-world.native
```

## Configuration and usage
A minimal Contiki-NG process (`hello-world.c`):
```c
#include "contiki.h"
#include <stdio.h>

PROCESS(hello_process, "Hello process");
AUTOSTART_PROCESSES(&hello_process);

PROCESS_THREAD(hello_process, ev, data)
{
  PROCESS_BEGIN();
  printf("Hello from Contiki-NG\n");
  PROCESS_END();
}
```

## Limitations and trade-offs
- The event-driven process API and timers take ramp-up time versus threaded RTOS models.
- Hardware support centres on sensor-radio platforms; mainstream MCU breadth trails Zephyr.
- Proven low-power IPv6/mesh stack and simulator versus a specialised niche OS with a steeper API curve.

## Security and trust
- Firmware runs privileged on devices; audit radio parsers and Cooja-loaded code paths.
- Pin the Contiki-NG release and submodule commits for reproducible builds.

## Version notes
- Contiki-NG follows semantic releases; exact latest release was not recorded.
- Submodule updates change drivers and the simulator together; test on Cooja before hardware.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The contiki-ng/contiki-ng repository LICENSE states Contiki-NG is distributed under the BSD 3-clause license. | github.com/contiki-ng/contiki-ng/blob/master/LICENSE | 2026-12-11 |
| `ev-002` | Contiki-NG documentation describes Contiki-NG as an open-source operating system for the Internet of Things with IPv6 networking support. | docs.contiki-ng.org/ | 2026-12-11 |

**Unknowns:** The exact latest stable Contiki-NG release was not recorded; check docs.contiki-ng.org before pinning. Per-board radio driver maturity for your target hardware was not recorded.
