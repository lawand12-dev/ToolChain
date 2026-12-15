---
schema_version: "2.0.0"
id: "tech:mbed"
record_revision: 2
kind: "runtime_toolchain"
name: Arm Mbed
aliases: []
summary: Arm's embedded platform providing Mbed OS for Cortex-M devices with drivers and an RTOS, now in maintenance mode.
primary_category: "foundations"
subcategory: "embedded-iot"
tags: [open-source, embedded, cross-platform, systems-programming]
maintainer: {name: Arm, type: company, url: 'https://www.arm.com'}
external_ids: {github_repo: ArmMbed/mbed-os}
links:
  official_site: https://os.mbed.com
  documentation: https://os.mbed.com/docs/mbed-os/latest/
  repository: https://github.com/ArmMbed/mbed-os
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: Apache-2.0, status: verified, evidence_ids: [ev-001]}
pricing: {model: open_source_free, summary: Apache-2.0 licensed open-source OS; Arm directs new designs elsewhere., status: verified, evidence_ids: [ev-001]}
platforms: [linux, macos, windows, cross-platform]
languages: [C++]
software_status:
  state: "maintenance"
  replaced_by: null
  note: 'Arm moved Mbed OS to maintenance mode: LTS bug-fix releases only, no new features. New designs should prefer Zephyr or vendor SDKs.'
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: semver, latest_stable: "6.17.0", lts: null, tracked_majors: [{major: "6", status: "current", released_at: null}]}
fit:
  use_when:
    - statement: You maintain existing Cortex-M products already built on Mbed OS and need its LTS bug-fix stream.
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: You start a new embedded design; Arm itself steers new work to Zephyr/vendor/OS alternatives.
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: Mature Cortex-M drivers and APIs versus feature freeze under maintenance mode.
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: 'tech:cmake', relation: works_with, source_version_range: null, target_version_range: null, conditions: Current Mbed OS releases build with CMake and the Arm GNU toolchain., status: verified, evidence_ids: [ev-002]}
  - {target_id: "tech:zephyr", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "Both provide operating systems for Cortex-M and constrained embedded devices, with Mbed OS in maintenance mode and Zephyr offering a broad-vendor RTOS.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:freertos", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "Both target constrained embedded devices, with Mbed OS providing drivers and networking over a fuller platform and FreeRTOS providing a minimal kernel.", status: "conditional", evidence_ids: ["ev-002"]}
security: {execution_model: local_code, osv_ecosystem: null, openssf_scorecard: null, permissions_required: [filesystem_read_write], trust_notes: Firmware runs privileged on-device; plan migration since security fixes ride the LTS maintenance stream.}
evidence:
  - {id: ev-001, claim: The ArmMbed/mbed-os repository LICENSE states Mbed OS is distributed under the Apache License 2.0., source_url: 'https://github.com/ArmMbed/mbed-os/blob/master/LICENSE', source_tier: tier1_official_primary, version_scope: all, observed_at: '2026-12-11'}
  - {id: ev-002, claim: Arm's Mbed OS site states Mbed OS is in maintenance mode with long-term-support releases receiving bug fixes but no new feature development., source_url: 'https://os.mbed.com/docs/mbed-os/latest/', source_tier: tier1_official_primary, version_scope: current, observed_at: '2026-12-11'}
  - {"id": "ev-003", "claim": "Latest stable version 6.17.0 confirmed via GitHub releases/latest redirects to tag mbed-os-6.17.0 (Latest release in official ArmMbed/mbed-os repo). (accessed 2026-12-12).", "source_url": "https://github.com/ArmMbed/mbed-os/releases/tag/mbed-os-6.17.0", "source_tier": "tier1_official_primary", "version_scope": "6.17.0", "observed_at": "2026-12-12"}
unknowns:
  - Exact end-of-LTS dates per Mbed OS release were not recorded; check os.mbed.com before committing to a release.
  - The exact latest stable Mbed OS minor was not recorded.
spec:
  role: runtime
  target_languages: [C++]
  install_methods: [git_clone, cmake_arm_toolchain]
  supported_specs: [Cortex-M targets, CMake builds]
  native_targets: [arm-cortex-m]
---

# Arm Mbed

## Overview
Arm Mbed OS provided a C++ embedded platform for Cortex-M microcontrollers: HAL drivers, an RTOS (based on FreeRTOS), and connectivity stacks, historically via mbed-cli and now CMake. Its maintenance status is the headline fact: Arm placed Mbed OS in maintenance mode — LTS releases get bug fixes, but no new features are planned — so new designs should look elsewhere.

## When to use
- You maintain existing Cortex-M products already built on Mbed OS and need its LTS bug-fix stream.
- Sustaining existing Mbed OS Cortex-M products on LTS bug-fix releases while planning migration.

## When to avoid
- You start a new embedded design; Arm itself steers new work to Zephyr/vendor/OS alternatives.
- New embedded products; choose Zephyr, ESP-IDF, or a vendor SDK with an active feature roadmap.

## Installation and setup
Install the Arm cross-compiler and CMake build prerequisites:
```bash
sudo apt install -y gcc-arm-none-eabi cmake ninja-build
git clone https://github.com/ArmMbed/mbed-os.git
```

## Configuration and usage
A minimal Mbed OS program:
```cpp
#include "mbed.h"

int main() {
    DigitalOut led(LED1);
    while (true) {
        led = !led;
        thread_sleep_for(500);
    }
}
```

## Limitations and trade-offs
- Maintenance mode means no new features, targets, or drivers — backports only.
- Migration to Zephyr/vendor SDKs is eventually unavoidable for feature work.
- Mature Cortex-M drivers and APIs versus feature freeze under maintenance mode.

## Security and trust
- Security fixes arrive via LTS maintenance; track Arm LTS advisories and plan upgrades explicitly.
- Audit connectivity stacks (TLS/networking) in legacy Mbed code before deploying.

## Version notes
- Mbed OS 6.x LTS lines continue under maintenance; exact latest minor was not recorded.
- Pin an LTS release and schedule migration evaluation before its support ends.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The ArmMbed/mbed-os repository LICENSE states Mbed OS is distributed under the Apache License 2.0. | github.com/ArmMbed/mbed-os/blob/master/LICENSE | 2026-12-11 |
| `ev-002` | Arm's Mbed OS site states Mbed OS is in maintenance mode with long-term-support releases receiving bug fixes but no new feature development. | os.mbed.com/docs/mbed-os/latest/ | 2026-12-11 |

**Unknowns:** Exact end-of-LTS dates per Mbed OS release were not recorded; check os.mbed.com before committing to a release. The exact latest stable Mbed OS minor was not recorded.
