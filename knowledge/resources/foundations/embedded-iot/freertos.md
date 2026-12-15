---
schema_version: "2.0.0"
id: "tech:freertos"
record_revision: 2
kind: "runtime_toolchain"
name: FreeRTOS
aliases: []
summary: Lightweight real-time kernel providing preemptive tasks, queues, and timers for microcontrollers under permissive licensing.
primary_category: "foundations"
subcategory: "embedded-iot"
tags: [open-source, embedded, systems-programming, cross-platform]
maintainer: {name: Amazon Web Services, type: company, url: 'https://aws.amazon.com'}
external_ids: {github_repo: FreeRTOS/FreeRTOS-Kernel}
links:
  official_site: https://www.freertos.org
  documentation: https://www.freertos.org/Documentation/02-Kernel
  repository: https://github.com/FreeRTOS/FreeRTOS-Kernel
  changelog: https://github.com/FreeRTOS/FreeRTOS-Kernel/releases
  pricing: null
  security_advisories: null
license: {spdx: MIT, status: verified, evidence_ids: [ev-001]}
pricing: {model: open_source_free, summary: MIT-licensed kernel; optional libraries carry their own licences., status: verified, evidence_ids: [ev-001]}
platforms: [linux, macos, windows, cross-platform]
languages: [C]
software_status:
  state: "active"
  replaced_by: null
  note: 'Kernel only: bring your own HAL, drivers, and build integration.'
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: major_minor, latest_stable: "11.3.3", lts: null, tracked_majors: [{major: "10", status: "unknown", released_at: "2020-11-10"}, {major: "11", status: "current", released_at: "2023-12-18"}]}
fit:
  use_when:
    - statement: You need a tiny preemptive RTOS kernel on an MCU and will supply board drivers and tooling yourself.
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: You want a full board-support OS with drivers out of the box; Zephyr or vendor SDKs cover more.
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: Tiny footprint and permissive licensing versus bring-your-own-everything below the kernel API.
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: 'tech:cmake', relation: works_with, source_version_range: null, target_version_range: null, conditions: FreeRTOS-Kernel integrates into CMake projects for supported ports and toolchains., status: verified, evidence_ids: [ev-002]}
  - target_id: "tech:gcc"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "FreeRTOS-Kernel README selects GCC_POSIX and GCC_ARM_CA9 ports for supported toolchains."
    status: "verified"
    evidence_ids: ["ev-005"]
  - target_id: "tech:git"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "FreeRTOS-Kernel README recommends vendoring the kernel with git submodule add."
    status: "verified"
    evidence_ids: ["ev-006"]
security: {execution_model: local_code, osv_ecosystem: null, openssf_scorecard: null, permissions_required: [filesystem_read_write], trust_notes: Kernel code runs privileged on-device; audit heap implementations and stack sizing per task.}
evidence:
  - {id: ev-001, claim: FreeRTOS documentation states the FreeRTOS kernel and libraries are distributed under the MIT open-source licence., source_url: 'https://www.freertos.org/Documentation/03-Libraries/01-Library-overview/04-Licensing', source_tier: tier1_official_primary, version_scope: all, observed_at: '2026-12-11'}
  - {id: ev-002, claim: 'Official FreeRTOS kernel documentation describes preemptive scheduling, tasks, queues, and software timers for microcontrollers.', source_url: 'https://www.freertos.org/Documentation/02-Kernel', source_tier: tier1_official_primary, version_scope: current, observed_at: '2026-12-11'}
  - {id: "ev-003", claim: "Official FreeRTOS/FreeRTOS-Kernel release V11.3.3 confirms version 11.3.3 exists as a published GitHub release.", source_url: "https://github.com/FreeRTOS/FreeRTOS-Kernel/releases/tag/V11.3.3", source_tier: "tier1_official_primary", version_scope: "11.3.3", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official FreeRTOS/FreeRTOS-Kernel releases page publishes the 11.x release history used for tracked majors."
    source_url: "https://github.com/FreeRTOS/FreeRTOS-Kernel/releases"
    source_tier: "tier1_official_primary"
    version_scope: "11.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official FreeRTOS-Kernel README shows selecting GCC ports such as GCC_POSIX and GCC_ARM_CA9 in CMake configuration."
    source_url: "https://raw.githubusercontent.com/FreeRTOS/FreeRTOS-Kernel/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official FreeRTOS-Kernel README recommends adding the kernel as a git submodule with git submodule add."
    source_url: "https://raw.githubusercontent.com/FreeRTOS/FreeRTOS-Kernel/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - The exact latest stable FreeRTOS kernel minor was not recorded; check FreeRTOS-Kernel releases before pinning.
spec:
  role: runtime
  target_languages: [C]
  install_methods: [git_submodule, zip_download]
  supported_specs: [ARM Cortex-M, RISC-V, POSIX simulator]
  native_targets: [arm-cortex-m, riscv32, posix]
---

# FreeRTOS

## Overview
FreeRTOS is a lightweight real-time kernel: preemptive tasks, queues, semaphores, event groups, timers, and stream/message buffers in a few tens of kilobytes. It provides the scheduler core only — board support, drivers, and networking come from vendor ports or FreeRTOS+ libraries. The kernel is MIT-licensed and maintained by AWS.

## When to use
- You need a tiny preemptive RTOS kernel on an MCU and will supply board drivers and tooling yourself.
- Resource-tight MCU firmware needing deterministic multitasking with full control of drivers and footprint.

## When to avoid
- You want a full board-support OS with drivers out of the box; Zephyr or vendor SDKs cover more.
- Products needing batteries-included board support, filesystems, or wireless stacks out of the box.

## Installation and setup
Vendor the kernel as a submodule:
```bash
git submodule add https://github.com/FreeRTOS/FreeRTOS-Kernel.git third_party/FreeRTOS-Kernel
```

## Configuration and usage
Create a task and start the scheduler:
```c
static void vWorker(void *pvParameters)
{
    (void)pvParameters;
    for (;;) {
        vTaskDelay(pdMS_TO_TICKS(1000));
    }
}

xTaskCreate(vWorker, "worker", 256, NULL, 1, NULL);
vTaskStartScheduler();
```

## Limitations and trade-offs
- No drivers, HAL abstraction, or build system included — budget integration time.
- Stack sizing and heap choice (heap_1..heap_5) are manual, error-prone footguns.
- Tiny footprint and permissive licensing versus bring-your-own-everything below the kernel API.

## Security and trust
- Size task stacks generously and enable stack-overflow checking for shipped firmware.
- Audit third-party FreeRTOS+ libraries separately; their licences and quality vary.

## Version notes
- FreeRTOS kernel ships 10.x/11.x style minors; exact latest minor was not recorded.
- Diff `FreeRTOSConfig.h` requirements when upgrading ports.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | FreeRTOS documentation states the FreeRTOS kernel and libraries are distributed under the MIT open-source licence. | www.freertos.org/Documentation/03-Libraries/01-Library-overview/04-Licensing | 2026-12-11 |
| `ev-002` | Official FreeRTOS kernel documentation describes preemptive scheduling, tasks, queues, and software timers for microcontrollers. | www.freertos.org/Documentation/02-Kernel | 2026-12-11 |

**Unknowns:** The exact latest stable FreeRTOS kernel minor was not recorded; check FreeRTOS-Kernel releases before pinning.
