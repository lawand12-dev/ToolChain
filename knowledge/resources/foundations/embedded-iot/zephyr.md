---
schema_version: "2.0.0"
id: "tech:zephyr"
record_revision: 1
kind: "runtime_toolchain"
name: Zephyr RTOS
aliases: []
summary: Scalable real-time operating system for constrained devices spanning microcontrollers to native POSIX targets.
primary_category: "foundations"
subcategory: "embedded-iot"
tags: [open-source, embedded, cross-platform, systems-programming]
maintainer: {name: Zephyr Project (Linux Foundation), type: foundation, url: 'https://www.zephyrproject.org'}
external_ids: {github_repo: zephyrproject-rtos/zephyr}
links:
  official_site: https://www.zephyrproject.org
  documentation: https://docs.zephyrproject.org/latest/
  repository: https://github.com/zephyrproject-rtos/zephyr
  changelog: https://github.com/zephyrproject-rtos/zephyr/releases
  pricing: null
  security_advisories: null
license: {spdx: Apache-2.0, status: verified, evidence_ids: [ev-001]}
pricing: {model: open_source_free, summary: Apache-2.0 licensed open-source RTOS., status: verified, evidence_ids: [ev-001]}
platforms: [linux, macos, windows, cross-platform]
languages: [C]
software_status:
  state: "active"
  replaced_by: null
  note: Kconfig/CMake-driven; supports hundreds of boards via devicetree.
verification: {status: partially_verified, last_verified_at: '2026-12-11', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.5.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2017-03-12"},{"major":"2","status":"unknown","released_at":"2022-04-22"},{"major":"3","status":"unknown","released_at":"2022-09-30"},{"major":"4","status":"current","released_at":"2024-11-16"}]}
fit:
  use_when:
    - statement: You build firmware for constrained MCUs (sensors, BLE, industrial) across vendors with a modern RTOS and drivers.
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: You ship a feature-rich Linux appliance or only need a bare-metal loop on one tiny MCU.
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: Broad board/driver support and LTS releases versus Kconfig/CMake/deventicetree learning curve and size.
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: 'tech:cmake', relation: works_with, source_version_range: null, target_version_range: null, conditions: 'Zephyr''s build system is CMake-based, driven by `west build` with board targets.', status: verified, evidence_ids: [ev-002]}
security: {execution_model: local_code, osv_ecosystem: null, openssf_scorecard: null, permissions_required: [filesystem_read_write, network_outbound], trust_notes: Firmware runs on-device with hardware privileges; audit drivers and enable stack/heap canaries in production.}
evidence:
  - {id: ev-001, claim: The zephyrproject-rtos/zephyr repository LICENSE states Zephyr is distributed under the Apache License 2.0., source_url: 'https://github.com/zephyrproject-rtos/zephyr/blob/main/LICENSE', source_tier: tier1_official_primary, version_scope: all, observed_at: '2026-12-11'}
  - {id: ev-002, claim: Official Zephyr documentation describes Zephyr as a scalable real-time operating system for resource-constrained devices with extensive board support., source_url: 'https://docs.zephyrproject.org/latest/', source_tier: tier1_official_primary, version_scope: current, observed_at: '2026-12-11'}
  - {"id":"ev-003","claim":"GitHub latest release confirms zephyrproject-rtos/zephyr latest stable version 4.5.0 (accessed 2026-12-12).","source_url":"https://github.com/zephyrproject-rtos/zephyr/releases/tag/v4.5.0","source_tier":"tier2_registry_advisory","version_scope":"4.5.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:zephyr: versions.tracked_majors (source: https://github.com/zephyrproject-rtos/zephyr/releases).'
    source_url: https://github.com/zephyrproject-rtos/zephyr/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://api.github.com/repos/zephyrproject-rtos/zephyr/releases?per_page=100&page=1). github releases zephyrproject-rtos/zephyr: major 1 last tag v1.14.3 published 2021-11-…'
    source_url: https://api.github.com/repos/zephyrproject-rtos/zephyr/releases?per_page=100&page=1
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - The exact latest stable Zephyr LTS minor was not recorded; check docs.zephyrproject.org/releases before pinning an LTS.
spec:
  role: runtime
  target_languages: [C]
  install_methods: [west, pip_wheel, sdk_installer]
  supported_specs: [POSIX target, Bluetooth LE, Devicetree boards]
  native_targets: [arm, riscv, x86, native_posix]
---

# Zephyr RTOS

## Overview
Zephyr is a scalable, upstreamable RTOS for constrained devices: a small kernel with threads, timing, power management, and a large driver/Kconfig ecosystem described by devicetree. It targets hundreds of MCU boards plus a native POSIX build for host testing. The `west` tool fetches modules and the Zephyr SDK supplies cross-compilers.

## When to use
- You build firmware for constrained MCUs (sensors, BLE, industrial) across vendors with a modern RTOS and drivers.
- Cross-vendor MCU firmware, BLE/sensor products, and teams wanting LTS releases and upstream drivers.

## When to avoid
- You ship a feature-rich Linux appliance or only need a bare-metal loop on one tiny MCU.
- Rich Linux-class applications or single-purpose bare-metal loops where a microcontroller HAL suffices.

## Installation and setup
Install west and fetch Zephyr with the SDK (abbreviated):
```bash
pip install west
west init -m https://github.com/zephyrproject-rtos/zephyr ~/zephyrproject
cd ~/zephyrproject && west update
```

## Configuration and usage
A minimal Zephyr application thread:
```c
#include <zephyr/kernel.h>
#include <zephyr/sys/printk.h>

int main(void)
{
    printk("Hello from Zephyr\n");
    k_sleep(K_SECONDS(1));
    return 0;
}
```

## Limitations and trade-offs
- Kconfig, devicetree, and CMake layering take real ramp-up time.
- Full driver stacks bloat images on the smallest MCUs without careful pruning.
- Broad board/driver support and LTS releases versus Kconfig/CMake/deventicetree learning curve and size.

## Security and trust
- Firmware is privileged on-device code; enable MPU/stack options and audit out-of-tree modules.
- Pin Zephyr LTS and module revisions; track upstream security advisories for drivers.

## Version notes
- Zephyr ships semver releases with annual LTS lines; exact latest LTS minor was not recorded.
- Follow LTS backport policy when choosing between feature and LTS branches.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The zephyrproject-rtos/zephyr repository LICENSE states Zephyr is distributed under the Apache License 2.0. | github.com/zephyrproject-rtos/zephyr/blob/main/LICENSE | 2026-12-11 |
| `ev-002` | Official Zephyr documentation describes Zephyr as a scalable real-time operating system for resource-constrained devices with extensive board support. | docs.zephyrproject.org/latest/ | 2026-12-11 |

**Unknowns:** The exact latest stable Zephyr LTS minor was not recorded; check docs.zephyrproject.org/releases before pinning an LTS.
