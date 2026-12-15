---
schema_version: "2.0.0"
id: "tech:esp-idf"
record_revision: 2
kind: "developer_tool"
name: ESP-IDF
aliases: []
summary: Espressif's official development framework for ESP32-family microcontrollers, combining FreeRTOS with drivers and wireless stacks.
primary_category: "foundations"
subcategory: "embedded-iot"
tags: [open-source, embedded, cross-platform, ci-cd]
maintainer: {name: Espressif Systems, type: company, url: 'https://www.espressif.com'}
external_ids: {github_repo: espressif/esp-idf}
links:
  official_site: https://www.espressif.com/en/products/sdks/esp-idf
  documentation: https://docs.espressif.com/projects/esp-idf/en/latest/esp32/get-started/
  repository: https://github.com/espressif/esp-idf
  changelog: https://github.com/espressif/esp-idf/releases
  pricing: null
  security_advisories: null
license: {spdx: Apache-2.0, status: verified, evidence_ids: [ev-001]}
pricing: {model: open_source_free, summary: Predominantly Apache-2.0; some bundled components carry other licences., status: verified, evidence_ids: [ev-001]}
platforms: [linux, macos, windows, cross-platform]
languages: [C, C++]
software_status:
  state: "active"
  replaced_by: null
  note: Vendor SDK for ESP32/ESP32-S3/C3-class chips; built on FreeRTOS with CMake/Ninja.
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"6.1.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2016-09-30"},{"major":"1","status":"eol","released_at":"2016-12-02","snapshot_path":"knowledge/versions/tech-esp-idf/1.md","migration_url":"https://api.github.com/repos/espressif/esp-idf/releases?per_page=100&page=1"},{"major":"2","status":"eol","released_at":"2017-04-06","snapshot_path":"knowledge/versions/tech-esp-idf/2.md","migration_url":"https://api.github.com/repos/espressif/esp-idf/releases?per_page=100&page=1"},{"major":"3","status":"eol","released_at":"2018-04-24","snapshot_path":"knowledge/versions/tech-esp-idf/3.md","migration_url":"https://api.github.com/repos/espressif/esp-idf/releases?per_page=100&page=1"},{"major":"4","status":"unknown","released_at":"2020-02-11"},{"major":"5","status":"current","released_at":"2022-12-02"},{"major":"6","status":"current","released_at":"2026-03-20"}]}
fit:
  use_when:
    - statement: You develop firmware for ESP32-family chips and want Espressif's drivers, Wi-Fi/BLE stacks, and idf.py workflow.
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: You target non-Espressif silicon or need vendor-neutral portability across MCU families.
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: Deep vendor integration and polish versus chip-vendor lock-in and large SDK weight.
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:freertos"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "ESP-IDF is built on the FreeRTOS kernel for task scheduling on ESP32 devices."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:arduino"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Arduino offers a simpler embedded framework including ESP32 cores, while ESP-IDF is the full official Espressif SDK."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - {target_id: 'tech:cmake', relation: works_with, source_version_range: null, target_version_range: null, conditions: ESP-IDF projects are CMake-based and built with Ninja via `idf.py`., status: verified, evidence_ids: [ev-002]}
security: {execution_model: local_code, osv_ecosystem: null, openssf_scorecard: null, permissions_required: [filesystem_read_write, network_outbound], trust_notes: Component code runs on-device; audit components (especially network-facing ones) before shipping.}
evidence:
  - {id: ev-001, claim: 'The espressif/esp-idf repository LICENSE states ESP-IDF is predominantly distributed under the Apache License 2.0, with some components under other licences.', source_url: 'https://github.com/espressif/esp-idf/blob/master/LICENSE', source_tier: tier1_official_primary, version_scope: all, observed_at: '2026-12-11'}
  - {id: ev-002, claim: 'Espressif''s ESP-IDF documentation describes the official development framework for ESP32, ESP32-S2/S3, and ESP32-C3 with build/flash/monitor tooling.', source_url: 'https://docs.espressif.com/projects/esp-idf/en/latest/esp32/get-started/', source_tier: tier1_official_primary, version_scope: current, observed_at: '2026-12-11'}
  - {id: "ev-003", claim: "Official espressif/esp-idf release v6.1.1 confirms latest stable version 6.1.1.", source_url: "https://github.com/espressif/esp-idf/releases/tag/v6.1.1", source_tier: "tier1_official_primary", version_scope: "6.1.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official espressif/esp-idf releases page publishes the 6.x release history used for tracked majors."
    source_url: "https://github.com/espressif/esp-idf/releases"
    source_tier: "tier1_official_primary"
    version_scope: "6.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official espressif/esp-idf releases page lists versioned ESP-IDF releases."
    source_url: "https://github.com/espressif/esp-idf/releases"
    source_tier: "tier1_official_primary"
    version_scope: "6.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official espressif/esp-idf repository presents ESP-IDF as the official development framework for Espressif ESP32-series chips."
    source_url: "https://github.com/espressif/esp-idf"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - Component-level licence variations inside ESP-IDF were not fully enumerated; check per-component LICENSE/COPYING files.
  - The exact latest stable ESP-IDF minor was not recorded; check Espressif releases before pinning.
spec:
  interface: cli
  install_methods: [git_clone, idf_tools_installer, docker_image]
  primary_workflows: [idf.py build, idf.py flash, idf.py monitor]
  config_files: [sdkconfig, CMakeLists.txt]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: true
---

# ESP-IDF

## Overview
ESP-IDF is Espressif's official framework for its ESP32-family microcontrollers: FreeRTOS-based, with HAL/drivers, Wi-Fi and Bluetooth stacks, OTA updates, and the `idf.py` build/flash/monitor wrapper around CMake and Ninja. Configuration lives in Kconfig (`sdkconfig`). It is predominantly Apache-2.0 with some components under other licences.

## When to use
- You develop firmware for ESP32-family chips and want Espressif's drivers, Wi-Fi/BLE stacks, and idf.py workflow.
- ESP32-family products needing Wi-Fi/BLE, peripherals, and vendor-supported drivers in one SDK.

## When to avoid
- You target non-Espressif silicon or need vendor-neutral portability across MCU families.
- Multi-vendor firmware strategies; ESP-IDF ties you to Espressif silicon and APIs.

## Installation and setup
Clone ESP-IDF recursively and install its tools:
```bash
git clone --recursive https://github.com/espressif/esp-idf.git
cd esp-idf && ./install.sh esp32
. ./export.sh
```

## Configuration and usage
A minimal ESP-IDF application entry point:
```c
#include "esp_log.h"

void app_main(void)
{
    ESP_LOGI("hello", "Hello from ESP-IDF");
}
```

## Limitations and trade-offs
- Vendor lock-in: code and tooling assume Espressif chips and peripherals.
- SDK weight and version churn (idf.py/components) demand disciplined upgrades.
- Deep vendor integration and polish versus chip-vendor lock-in and large SDK weight.

## Security and trust
- Audit third-party components before adding them; they run privileged on the device.
- Use secure-boot/flash-encryption options for production ESP32 builds.

## Version notes
- ESP-IDF ships semver minors (5.x lines); exact latest minor was not recorded.
- Follow Espressif migration guides between IDF majors; Kconfig renames are common.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The espressif/esp-idf repository LICENSE states ESP-IDF is predominantly distributed under the Apache License 2.0, with some components under other licences. | github.com/espressif/esp-idf/blob/master/LICENSE | 2026-12-11 |
| `ev-002` | Espressif's ESP-IDF documentation describes the official development framework for ESP32, ESP32-S2/S3, and ESP32-C3 with build/flash/monitor tooling. | docs.espressif.com/projects/esp-idf/en/latest/esp32/get-started/ | 2026-12-11 |

**Unknowns:** Component-level licence variations inside ESP-IDF were not fully enumerated; check per-component LICENSE/COPYING files. The exact latest stable ESP-IDF minor was not recorded; check Espressif releases before pinning.
