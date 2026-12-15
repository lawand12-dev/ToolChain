---
schema_version: "2.0.0"
id: "tech:particle"
record_revision: 2
kind: "developer_tool"
name: "Particle"
aliases: []
summary: "IoT device platform combining Particle hardware, Device OS firmware, and a cloud service for building and fleet-managing connected devices."
primary_category: "foundations"
subcategory: "embedded-iot"
tags: ["embedded", "managed-saas", "cli-first", "cross-platform"]
maintainer: {"name": "Particle", "type": "company", "url": "https://www.particle.io/"}
external_ids: {"github_repo": "particle-iot/device-os"}
links:
  official_site: "https://www.particle.io/"
  documentation: "https://docs.particle.io/"
  repository: "https://github.com/particle-iot/device-os"
  changelog: null
  pricing: "https://www.particle.io/pricing/"
  security_advisories: null
license: {"spdx": "LGPL-3.0", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "freemium", "summary": "Particle cloud offers free developer tiers and paid product plans; exact current pricing was not recorded.", "status": "unknown", "evidence_ids": ["ev-002"], "tiers": [{name: "Free", price_usd_month: 0, summary: "$0/month forever: prototyping/personal projects; up to 100 devices and 100K Data Operations/month, monthly pooling, no payment method (comparison table)"}, {name: "Basic", price_usd_month: 299, summary: "$299/month per block, credit card: simple IoT products with limited data automation; each block = 100 devices + 720K Data Operations/month, 90-day location retention"}, {name: "Plus", price_usd_month: 599, summary: "$599/month per block, credit card: powerful data automation; each block = 100 devices + 5M Data Operations/month, 90-day location retention, high-resolution sensor data"}, {name: "Professional", price_usd_month: null, summary: "Custom/contact sales (invoice): 'Basic' or 'Plus' packages at discounted rates, annual Data Operations pooling, premium support/connectivity, 6+ months location retention"}, {name: "Enterprise", price_usd_month: null, summary: "Custom/contact sales (invoice): customized Data Operations packages, annual pooling, dedicated Particle Watchdogs support, enterprise security/compliance; no fixed price shown"}]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["C++"]
software_status:
  state: "active"
  replaced_by: null
  note: "Particle sells current-generation devices and continues Device OS and cloud development."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme": "unversioned", "latest_stable": "6.6.0", "lts": null, "tracked_majors": [{"major": "6", "status": "current", "released_at": null}]}
fit:
  use_when:
    - statement: "You ship connected products on Particle hardware and want cloud device management plus OTA firmware without building your own fleet backend."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need vendor-neutral firmware on arbitrary MCUs, or offline-only devices; Zephyr or FreeRTOS fits better."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Integrated hardware, firmware, and cloud versus vendor lock-in and recurring cloud dependence."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:zephyr", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Zephyr is a vendor-neutral RTOS for arbitrary MCUs; Particle pairs its own hardware and Device OS with a hosted cloud.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:freertos", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "FreeRTOS is a bare RTOS kernel for MCUs; Particle adds devices, firmware tooling, and cloud fleet services on top.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:arduino", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both are platforms for developing firmware for connected embedded devices; Particle pairs Device OS with cloud services while Arduino focuses on boards and the Arduino IDE ecosystem.", "status": "conditional", "evidence_ids": ["ev-002"]}
security: {"execution_model": "mixed", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write", "network_outbound"], "trust_notes": "Particle CLI and cloud credentials can flash firmware and call device functions; scope tokens narrowly and rotate them."}
evidence:
  - {"id": "ev-001", "claim": "Particle documentation spans device firmware, cloud APIs, and hardware terms, showing licensing and pricing vary across the platform rather than one SPDX identifier.", "source_url": "https://docs.particle.io/", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Particle documentation describes the Particle cloud, Device OS, and CLI workflows for provisioning, flashing, and managing devices.", "source_url": "https://docs.particle.io/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Official particle-iot/device-os LICENSE file contains the GNU Lesser General Public License version 3 text.", "source_url": "https://raw.githubusercontent.com/particle-iot/device-os/HEAD/LICENSE", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-15"}
  - id: "ev-004"
    claim: "Official Particle pricing page lists plans for connecting and managing Particle devices."
    source_url: "https://www.particle.io/pricing/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official particle-iot/device-os release v6.6.0 confirms Device OS version 6.6.0."
    source_url: "https://github.com/particle-iot/device-os/releases/tag/v6.6.0"
    source_tier: "tier1_official_primary"
    version_scope: "6.6.0"
    observed_at: "2026-12-15"
unknowns:
  - "No single SPDX identifier was recorded: Device OS, cloud services, and hardware carry different terms."
  - "Exact current Particle cloud pricing tiers were not recorded."
spec:
  interface: "cli"
  install_methods: ["npm", "firmware_toolchain"]
  primary_workflows: ["device_provisioning", "firmware_build_flash", "ota_updates", "cloud_messaging"]
  config_files: ["project.properties", "particle.ctl"]
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: null
---

# Particle

## Overview
Particle is an end-to-end IoT platform: Particle hardware (Boron, Electron, Argon class devices), the open Device OS firmware written in C++, a CLI and web IDE, and a hosted device cloud for messaging, OTA firmware updates, and fleet management. A product team writes device firmware once and manages deployed devices through Particle's cloud instead of operating its own update and telemetry servers.

## When to use
- You ship connected products on Particle hardware and want cloud device management plus OTA firmware without building your own fleet backend.
- Connected products built on Particle hardware that want hosted fleet management and OTA updates.

## When to avoid
- You need vendor-neutral firmware on arbitrary MCUs, or offline-only devices; Zephyr or FreeRTOS fits better.
- Vendor-neutral firmware on third-party MCUs, offline-only deployments, or products that cannot depend on a hosted cloud.

## Installation and setup
Install the Particle CLI with npm and log in:
```bash
npm install -g particle-cli
particle login
particle list
```

## Configuration and usage
Minimal Device OS firmware publishing an event (`src/main.cpp`):
```cpp
#include "Particle.h"

void setup() { Particle.publish("boot", "ready"); }

void loop() {
    Particle.process();
    delay(1000);
}
```

## Limitations and trade-offs
- Committed to Particle hardware and cloud identity limits porting to other vendors' MCUs.
- Devices depend on cloud reachability for management features even when sensing works locally.
- Integrated hardware, firmware, and cloud versus vendor lock-in and recurring cloud dependence.

## Security and trust
- CLI tokens can flash firmware to your whole fleet; use scoped tokens and protect them like production credentials.
- Review OTA signing and device function exposure; cloud-callable functions are remote attack surface.

## Version notes
- Particle devices, Device OS, and cloud services version independently; exact latest Device OS release was not recorded.
- Pin Device OS versions per product line and test OTA rollbacks before fleet-wide updates.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Particle documentation spans device firmware, cloud APIs, and hardware terms, showing licensing and pricing vary across the platform rather than one SPDX identifier. | docs.particle.io/ | 2026-12-11 |
| `ev-002` | Particle documentation describes the Particle cloud, Device OS, and CLI workflows for provisioning, flashing, and managing devices. | docs.particle.io/ | 2026-12-11 |

**Unknowns:** No single SPDX identifier was recorded: Device OS, cloud services, and hardware carry different terms. Exact current Particle cloud pricing tiers were not recorded.
