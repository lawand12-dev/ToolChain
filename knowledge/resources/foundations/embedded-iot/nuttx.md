---
schema_version: "2.0.0"
id: "tech:nuttx"
record_revision: 2
kind: "runtime_toolchain"
name: "Apache NuttX"
aliases: []
summary: "Apache-licensed real-time operating system providing a POSIX-like environment scaled from microcontrollers to larger embedded systems."
primary_category: "foundations"
subcategory: "embedded-iot"
tags: ["embedded", "open-source", "systems-programming", "cross-platform"]
maintainer: {"name": "Apache Software Foundation", "type": "foundation", "url": "https://nuttx.apache.org/"}
external_ids: {"github_repo": "apache/nuttx"}
links:
  official_site: "https://nuttx.apache.org/"
  documentation: "https://nuttx.apache.org/docs/latest/"
  repository: "https://github.com/apache/nuttx"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "Apache-2.0", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "Apache-2.0 licensed open-source operating system from the Apache Software Foundation.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["C"]
software_status:
  state: "active"
  replaced_by: null
  note: "Apache NuttX is an Apache top-level project with continuing releases and board support."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme": "semver", "latest_stable": "13.1.1", "lts": null, "tracked_majors": [{"major": "13", "status": "current", "released_at": null}]}
fit:
  use_when:
    - statement: "You want POSIX-like APIs (filesystems, pthreads, sockets) on a microcontroller-class RTOS target."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a minimal kernel only, or full Linux user space; FreeRTOS or Linux fits those ends better."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "POSIX-scaled RTOS under Apache-2.0 versus configuration complexity and a steep first-build curve."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:zephyr", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Zephyr and NuttX both offer scalable open RTOS platforms; NuttX leans harder on POSIX compatibility.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:freertos", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "FreeRTOS is a minimal kernel; NuttX provides a fuller POSIX-like OS above the kernel.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {target_id: "tech:riot-os", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "Both are real-time operating systems for constrained embedded devices, with NuttX providing a POSIX-like environment and RIOT providing a microkernel Internet of Things system.", status: "conditional", evidence_ids: ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "Kernel and driver code runs privileged on the target; review board configurations and enable supported memory protections."}
evidence:
  - {"id": "ev-001", "claim": "The apache/nuttx repository LICENSE states Apache NuttX is distributed under the Apache License 2.0.", "source_url": "https://github.com/apache/nuttx", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "NuttX documentation presents Apache NuttX as a real-time operating system with a POSIX-like API for constrained embedded systems.", "source_url": "https://nuttx.apache.org/docs/latest/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 13.1.1 confirmed via Highest stable nuttx-X.Y.Z tag (nuttx-13.1.1) in official apache/nuttx repo; RC tags excluded. (accessed 2026-12-12).", "source_url": "https://github.com/apache/nuttx/tree/nuttx-13.1.1", "source_tier": "tier1_official_primary", "version_scope": "13.1.1", "observed_at": "2026-12-12"}
unknowns:
  - "The exact latest stable NuttX release was not recorded; check nuttx.apache.org before pinning a board config."
  - "Which board configuration (defconfig) matches your target hardware was not recorded."
spec:
  role: "runtime"
  target_languages: ["C"]
  install_methods: ["git_clone", "source_build"]
  supported_specs: ["POSIX-like APIs", "pthread"]
  native_targets: ["arm", "risc-v", "x86_64"]
---

# Apache NuttX

## Overview
Apache NuttX is a real-time operating system from the Apache Software Foundation that scales from 8-bit microcontrollers to larger systems while exposing a POSIX-like API: threads, filesystems, sockets, and standard C library interfaces. Its flat or protected build modes, Kconfig configuration, and extensive board support make existing POSIX-shaped C code portable to MCU-class hardware.

## When to use
- You want POSIX-like APIs (filesystems, pthreads, sockets) on a microcontroller-class RTOS target.
- MCU and embedded firmware that wants POSIX-like APIs and an Apache-2.0 RTOS across many boards.

## When to avoid
- You need a minimal kernel only, or full Linux user space; FreeRTOS or Linux fits those ends better.
- Bare-metal superloops, minimal-kernel needs, or devices that can simply run full Linux.

## Installation and setup
Clone NuttX with its apps tree and configure a board defconfig:
```bash
git clone https://github.com/apache/nuttx.git
git clone https://github.com/apache/nuttx-apps.git apps
cd nuttx
./tools/configure.sh sim:nsh
make -j
```

## Configuration and usage
A POSIX-flavoured NuttX application entry point:
```c
#include <stdio.h>

int main(int argc, char *argv[])
{
    puts("Hello from Apache NuttX");
    return 0;
}
```

## Limitations and trade-offs
- Kconfig options and board defconfigs are numerous; first builds take orientation time.
- POSIX surface is broad but not identical to Linux, so ported code still needs target testing.
- POSIX-scaled RTOS under Apache-2.0 versus configuration complexity and a steep first-build curve.

## Security and trust
- Board drivers and filesystem code are privileged; review defconfigs and disable unused network services.
- Use protected/kernel build modes and supported MPU configurations where your MCU provides them.

## Version notes
- NuttX releases are versioned (10.x/11.x/12.x lines); exact latest release was not recorded.
- Pin kernel, apps tree, and board defconfig together when upgrading NuttX releases.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The apache/nuttx repository LICENSE states Apache NuttX is distributed under the Apache License 2.0. | github.com/apache/nuttx | 2026-12-11 |
| `ev-002` | NuttX documentation presents Apache NuttX as a real-time operating system with a POSIX-like API for constrained embedded systems. | nuttx.apache.org/docs/latest/ | 2026-12-11 |

**Unknowns:** The exact latest stable NuttX release was not recorded; check nuttx.apache.org before pinning a board config. Which board configuration (defconfig) matches your target hardware was not recorded.
