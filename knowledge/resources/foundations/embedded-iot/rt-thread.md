---
schema_version: "2.0.0"
id: "tech:rt-thread"
record_revision: 2
kind: "runtime_toolchain"
name: "RT-Thread"
aliases: []
summary: "Real-time operating system for microcontrollers written in C with a component ecosystem, supporting many ARM, RISC-V, and x86 targets."
primary_category: "foundations"
subcategory: "embedded-iot"
tags: ["embedded", "open-source", "systems-programming", "cross-platform"]
maintainer: {"name": "RT-Thread community", "type": "community", "url": "https://www.rt-thread.org/"}
external_ids: {"github_repo": "RT-Thread/rt-thread"}
links:
  official_site: "https://www.rt-thread.org/"
  documentation: "https://www.rt-thread.org/document/site/"
  repository: "https://github.com/RT-Thread/rt-thread"
  changelog: "https://github.com/RT-Thread/rt-thread/releases"
  pricing: null
  security_advisories: null
license: {"spdx": "Apache-2.0", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "Apache-2.0 licensed open-source real-time operating system.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["C"]
software_status:
  state: "active"
  replaced_by: null
  note: "RT-Thread continues releases with broad MCU and SoC board support."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"5.3.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2014-11-03"},{"major":"2","status":"eol","released_at":"2015-02-02","snapshot_path":"knowledge/versions/tech-rt-thread/2.md","migration_url":"https://api.github.com/repos/RT-Thread/rt-thread/releases?per_page=100&page=1"},{"major":"3","status":"eol","released_at":"2017-11-06","snapshot_path":"knowledge/versions/tech-rt-thread/3.md","migration_url":"https://api.github.com/repos/RT-Thread/rt-thread/releases?per_page=100&page=1"},{"major":"4","status":"unknown","released_at":"2019-01-27"},{"major":"5","status":"current","released_at":"2023-03-31"}]}
fit:
  use_when:
    - statement: "You build MCU firmware in C and want a full-featured open RTOS with drivers, packages, and a component framework."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need classic POSIX APIs on an RTOS or the Zephyr ecosystem's tooling; consider Zephyr or NuttX there."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Rich components and board support versus configuration complexity and a large BSP surface."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:freertos", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "FreeRTOS is a minimal RTOS kernel; RT-Thread adds a component framework, drivers, and package ecosystem.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:zephyr", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both are open RTOS options for MCUs; Zephyr emphasises Kconfig/CMake and upstream Linux-style development.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:gcc", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "RT-Thread applications are typically built with GCC toolchains for microcontroller targets.", "status": "verified", "evidence_ids": ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "Firmware runs with full MCU privileges; review BSP code and packages, and enable stack/MPU checks for untrusted inputs."}
evidence:
  - {"id": "ev-001", "claim": "The RT-Thread/rt-thread repository LICENSE states RT-Thread is distributed under the Apache License 2.0.", "source_url": "https://github.com/RT-Thread/rt-thread", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "RT-Thread presents itself as an open-source real-time operating system for microcontrollers and embedded devices.", "source_url": "https://www.rt-thread.org/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 5.3.0 confirmed via GitHub releases/latest redirects to tag v5.3.0 in official RT-Thread/rt-thread repo. (accessed 2026-12-12).", "source_url": "https://github.com/RT-Thread/rt-thread/releases/tag/v5.3.0", "source_tier": "tier1_official_primary", "version_scope": "5.3.0", "observed_at": "2026-12-12"}
  - id: ev-004
    claim: 'Official RT-Thread/rt-thread releases page publishes the 5.x release history used for tracked majors.'
    source_url: https://github.com/RT-Thread/rt-thread/releases
    source_tier: tier1_official_primary
    version_scope: 5.x
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Official RT-Thread/rt-thread releases page lists 5.x releases with their publication dates.'
    source_url: https://github.com/RT-Thread/rt-thread/releases
    source_tier: tier1_official_primary
    version_scope: 5.x
    observed_at: '2026-12-15'
unknowns:
  - "The exact latest stable RT-Thread release was not recorded; check rt-thread.org before pinning a BSP."
  - "Which board support package your target MCU needs was not recorded."
spec:
  role: "runtime"
  target_languages: ["C"]
  install_methods: ["git_clone", "source_build"]
  supported_specs: ["RT-Thread kernel APIs", "FinSH shell"]
  native_targets: ["arm", "risc-v", "x86"]
---

# RT-Thread

## Overview
RT-Thread is a real-time operating system written in C for microcontrollers and SoCs: a preemptive kernel with threads, timers, and IPC, plus a component layer providing device drivers, a FinSH shell, networking, filesystems, and the Env package tool. It supports an unusually wide range of Chinese and Western boards from ARM Cortex-M to RISC-V. Its shape sits between minimal FreeRTOS and the larger Zephyr/NuttX systems.

## When to use
- You build MCU firmware in C and want a full-featured open RTOS with drivers, packages, and a component framework.
- MCU firmware needing RTOS primitives plus drivers, networking, and packages in one Apache-2.0 tree.

## When to avoid
- You need classic POSIX APIs on an RTOS or the Zephyr ecosystem's tooling; consider Zephyr or NuttX there.
- Linux-class devices needing full user-space processes, or tiny bare-metal loops where a kernel is overhead.

## Installation and setup
Clone RT-Thread and build the QEMU or your board BSP with SCons:
```bash
git clone https://github.com/RT-Thread/rt-thread.git
cd rt-thread/bsp/qemu-vexpress-a9
scons -j
```

## Configuration and usage
Create a thread in C (`src/main.c`):
```c
#include <rtthread.h>

static void hello(void *param)
{
    rt_kprintf("Hello from RT-Thread\n");
}

int main(void)
{
    rt_thread_t t = rt_thread_create("hello", hello, RT_NULL, 1024, 10, 10);
    if (t) rt_thread_startup(t);
    return 0;
}
```

## Limitations and trade-offs
- The component and BSP surface is large; configuration choices affect footprint and maintenance burden.
- Some packages and BSPs receive less upstream review than core kernel code.
- Rich components and board support versus configuration complexity and a large BSP surface.

## Security and trust
- BSP and driver code runs privileged on the MCU; audit third-party packages before shipping firmware.
- Configure stack protection and memory checks, and treat network-facing components as untrusted-input surface.

## Version notes
- RT-Thread releases are 4.x/5.x lines; exact latest release was not recorded.
- Pin kernel, BSP, and package versions together; mixing releases across trees commonly breaks builds.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The RT-Thread/rt-thread repository LICENSE states RT-Thread is distributed under the Apache License 2.0. | github.com/RT-Thread/rt-thread | 2026-12-11 |
| `ev-002` | RT-Thread presents itself as an open-source real-time operating system for microcontrollers and embedded devices. | www.rt-thread.org/ | 2026-12-11 |

**Unknowns:** The exact latest stable RT-Thread release was not recorded; check rt-thread.org before pinning a BSP. Which board support package your target MCU needs was not recorded.
