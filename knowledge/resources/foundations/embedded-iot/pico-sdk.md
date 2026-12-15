---
schema_version: "2.0.0"
id: "tech:pico-sdk"
record_revision: 2
kind: "developer_tool"
name: "Raspberry Pi Pico SDK"
aliases: []
summary: "Software development kit for Raspberry Pi RP2040 and RP2350 microcontrollers providing C and C++ libraries and board support."
primary_category: "foundations"
subcategory: "embedded-iot"
tags: ["embedded", "open-source", "systems-programming", "cross-platform"]
maintainer: {name: "Raspberry Pi", type: "company", url: "https://github.com/raspberrypi"}
external_ids: {github_repo: "raspberrypi/pico-sdk"}
links:
  official_site: "https://www.raspberrypi.com/documentation/microcontrollers/pico-sdk.html"
  documentation: "https://github.com/raspberrypi/pico-sdk/blob/HEAD/README.md"
  repository: "https://github.com/raspberrypi/pico-sdk"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD-3-Clause", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD-3-Clause licensed open-source SDK.", status: "verified", evidence_ids: ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["C", "C++"]
software_status:
  state: "active"
  replaced_by: null
  note: "The Pico SDK targets Raspberry Pi RP2040/RP2350 boards such as Pico and Pico 2."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2.3.1","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2021-02-01"},{"major":"2","status":"current","released_at":"2024-08-08"}]}
fit:
  use_when:
    - statement: "You build C or C++ firmware for Raspberry Pi Pico-class RP2040/RP2350 boards with CMake."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You target non-Raspberry-Pi silicon, or need a general RTOS rather than a board SDK; Zephyr fits better there."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "First-party RP2040/RP2350 libraries and examples versus hardware tied to Raspberry Pi silicon."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:cmake", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Pico SDK projects are configured and built with CMake for RP2040/RP2350 targets.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:platformio", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "PlatformIO can build Pico SDK projects as one of its supported embedded frameworks.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:zephyr", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both are embedded development platforms; the Pico SDK targets Raspberry Pi RP2040 and RP2350 chips while Zephyr supports a broader range of boards.", "status": "conditional", "evidence_ids": ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "Firmware and USB stacks run on-device; audit SDK examples before deploying and pin SDK releases for production boards."}
evidence:
  - {"id": "ev-001", "claim": "The raspberrypi/pico-sdk repository LICENSE states the Pico SDK is distributed under the BSD 3-Clause license.", "source_url": "https://github.com/raspberrypi/pico-sdk/blob/master/LICENSE.TXT", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Raspberry Pi documentation describes the Pico SDK as C/C++ libraries and tools for RP2040/RP2350 microcontrollers.", "source_url": "https://www.raspberrypi.com/documentation/microcontrollers/pico-sdk.html", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Official raspberrypi/pico-sdk release 2.3.1 confirms Pico SDK version 2.3.1.", "source_url": "https://github.com/raspberrypi/pico-sdk/releases/tag/2.3.1", "source_tier": "tier1_official_primary", "version_scope": "2.3.1", "observed_at": "2026-12-15"}
  - id: "ev-004"
    claim: "Official raspberrypi/pico-sdk releases page publishes the 2.x release history used for tracked majors."
    source_url: "https://github.com/raspberrypi/pico-sdk/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official raspberrypi/pico-sdk releases page lists versioned Pico SDK releases."
    source_url: "https://github.com/raspberrypi/pico-sdk/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
unknowns:
  - "The exact latest Pico SDK release minor was not recorded; check the Raspberry Pi documentation before pinning."
  - "Whether your board is RP2040 or RP2350 based, and which SDK support level it needs, was not recorded."
spec:
  interface: "cli"
  install_methods: ["git_clone", "system_package_manager"]
  primary_workflows: ["configure_cmake_builds", "flash_pico_devices", "debug_on_target"]
  config_files: ["CMakeLists.txt"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: null
---

# Raspberry Pi Pico SDK

## Overview
The Raspberry Pi Pico SDK is the official C/C++ software development kit for RP2040 and RP2350 microcontrollers used in Raspberry Pi Pico boards. It provides hardware abstraction libraries for GPIO, clocks, DMA, networking (Pico W), and USB, plus CMake tooling that produces UF2 firmware images. It is the first-party path for bare-metal and RTOS-based Pico firmware.

## When to use
- You build C or C++ firmware for Raspberry Pi Pico-class RP2040/RP2350 boards with CMake.

## When to avoid
- You target non-Raspberry-Pi silicon, or need a general RTOS rather than a board SDK; Zephyr fits better there.

## Installation and setup
Clone the Pico SDK, install a cross-compiler toolchain, then configure a project with CMake:
```bash
git clone https://github.com/raspberrypi/pico-sdk.git
# install arm-none-eabi-gcc and cmake for your platform
cmake -B build && cmake --build build -j
```

## Configuration and usage
A minimal Pico SDK CMake project blink:
```cmake
cmake_minimum_required(VERSION 3.13)
include(pico_sdk_import.cmake)
project(hello)
pico_sdk_init()
add_executable(hello hello.c)
target_link_libraries(hello pico_stdlib)
pico_add_extra_outputs(hello)
```

## Limitations and trade-offs
- The SDK targets only Raspberry Pi RP2040/RP2350 silicon, not other microcontrollers.
- Firmware built from SDK examples still needs board-level testing for clocks, pins, and power modes.
- First-party RP2040/RP2350 libraries and examples versus hardware tied to Raspberry Pi silicon.

## Security and trust
- Firmware and USB stacks run on-device; audit SDK examples before deploying and pin SDK releases for production boards.
- Pin the exact version you deploy and track upstream security advisories for your release line.

## Version notes
- The Pico SDK ships semver releases aligned with chip generations; exact latest minor was not recorded.
- Pin the SDK release matching your board (RP2040 vs RP2350) and toolchain versions.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The raspberrypi/pico-sdk repository LICENSE states the Pico SDK is distributed under the BSD 3-Clause license. | github.com/raspberrypi/pico-sdk/blob/master/LICENSE.TXT | 2026-12-11 |
| `ev-002` | Raspberry Pi documentation describes the Pico SDK as C/C++ libraries and tools for RP2040/RP2350 microcontrollers. | www.raspberrypi.com/documentation/microcontrollers/pico-sdk.html | 2026-12-11 |

**Unknowns:** The exact latest Pico SDK release minor was not recorded; check the Raspberry Pi documentation before pinning. Whether your board is RP2040 or RP2350 based, and which SDK support level it needs, was not recorded.
