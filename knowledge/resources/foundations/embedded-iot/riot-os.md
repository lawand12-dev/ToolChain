---
schema_version: "2.0.0"
id: "tech:riot-os"
record_revision: 2
kind: "runtime_toolchain"
name: "RIOT OS"
aliases: []
summary: "Friendly open-source RTOS for Internet-of-Things microcontrollers with tickless scheduling, GNRC networking, and support for 100+ boards."
primary_category: "foundations"
subcategory: "embedded-iot"
tags: ["open-source", "embedded", "systems-programming", "cross-platform"]
maintainer: {"name": "RIOT Community", "type": "community", "url": "https://www.riot-os.org"}
external_ids: {"github_repo": "RIOT-OS/RIOT"}
links:
  official_site: "https://www.riot-os.org"
  documentation: "https://doc.riot-os.org/"
  repository: "https://github.com/RIOT-OS/RIOT"
  changelog: "https://github.com/RIOT-OS/RIOT/releases"
  pricing: null
  security_advisories: null
license: {"spdx": "LGPL-2.1-only", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "LGPL-2.1-only licensed open-source software (RIOT OS).", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["C", "C++"]
software_status:
  state: "active"
  replaced_by: null
  note: "Module-based OS (no kernel config like Zephyr Kconfig); builds with Make-based RIOT build system."
verification: {"status": "partially_verified", "last_verified_at": "2026-12-15", "review_interval_days": 180}
versions: {"scheme":"semver","latest_stable":"2026.10","lts":null,"tracked_majors":[{"major":"2013","status":"eol","released_at":"2014-05-24"},{"major":"2014","status":"eol","released_at":"2014-01-21","snapshot_path":"knowledge/versions/tech-riot-os/2014.md","migration_url":"https://api.github.com/repos/RIOT-OS/RIOT/releases?per_page=100&page=1"},{"major":"2015","status":"eol","released_at":"2015-10-05","snapshot_path":"knowledge/versions/tech-riot-os/2015.md","migration_url":"https://api.github.com/repos/RIOT-OS/RIOT/releases?per_page=100&page=1"},{"major":"2016","status":"eol","released_at":"2016-04-22","snapshot_path":"knowledge/versions/tech-riot-os/2016.md","migration_url":"https://api.github.com/repos/RIOT-OS/RIOT/releases?per_page=100&page=1"},{"major":"2017","status":"eol","released_at":"2017-02-01","snapshot_path":"knowledge/versions/tech-riot-os/2017.md","migration_url":"https://api.github.com/repos/RIOT-OS/RIOT/releases?per_page=100&page=1"},{"major":"2018","status":"eol","released_at":"2018-01-31","snapshot_path":"knowledge/versions/tech-riot-os/2018.md","migration_url":"https://api.github.com/repos/RIOT-OS/RIOT/releases?per_page=100&page=1"},{"major":"2019","status":"eol","released_at":"2019-02-15","snapshot_path":"knowledge/versions/tech-riot-os/2019.md","migration_url":"https://api.github.com/repos/RIOT-OS/RIOT/releases?per_page=100&page=1"},{"major":"2020","status":"eol","released_at":"2020-02-03","snapshot_path":"knowledge/versions/tech-riot-os/2020.md","migration_url":"https://api.github.com/repos/RIOT-OS/RIOT/releases?per_page=100&page=1"},{"major":"2021","status":"eol","released_at":"2021-02-04","snapshot_path":"knowledge/versions/tech-riot-os/2021.md","migration_url":"https://api.github.com/repos/RIOT-OS/RIOT/releases?per_page=100&page=1"},{"major":"2022","status":"eol","released_at":"2022-02-01","snapshot_path":"knowledge/versions/tech-riot-os/2022.md","migration_url":"https://api.github.com/repos/RIOT-OS/RIOT/releases?per_page=100&page=1"},{"major":"2023","status":"eol","released_at":"2023-01-31","snapshot_path":"knowledge/versions/tech-riot-os/2023.md","migration_url":"https://api.github.com/repos/RIOT-OS/RIOT/releases?per_page=100&page=1"},{"major":"2024","status":"unknown","released_at":"2024-02-08"},{"major":"2025","status":"unknown","released_at":"2025-02-04"},{"major":"2026","status":"current","released_at":"2026-02-10"}]}
fit:
  use_when:
    - statement: "You build IoT/MCU firmware needing low-power tickless operation, IPv6 (GNRC), and broad board support with C modules."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You ship Linux-class applications or single-purpose bare-metal loops; RIOT's OS/threading model is overhead there."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Energy-efficient IoT networking stack and modularity versus smaller commercial backing and Make-era build ergonomics."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:zephyr", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Zephyr is the Linux Foundation RTOS with devicetree/Kconfig breadth; RIOT offers a lighter module system and GNRC IoT focus.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:freertos", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "FreeRTOS is a minimal kernel library; RIOT provides a fuller OS with networking, drivers, and shell tooling included.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:contiki-ng"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "RIOT and Contiki-NG are both Internet of Things operating systems for constrained devices; RIOT emphasizes modular GNRC networking while Contiki-NG emphasizes low-power IPv6 stacks."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write", "network_outbound"], "trust_notes": "Firmware runs privileged on-device; audit RIOT modules/pkgs (third-party code fetched at build) and enable supported hardening options."}
evidence:
  - {"id": "ev-001", "claim": "The RIOT-OS/RIOT repository LICENSE states RIOT is distributed under the LGPLv2.1 license.", "source_url": "https://github.com/RIOT-OS/RIOT/blob/master/LICENSE", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official RIOT documentation describes RIOT as an open-source microcontroller OS for IoT with modules, GNRC networking, and many boards.", "source_url": "https://doc.riot-os.org/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 2026.10 confirmed via GitHub releases/latest redirects to tag 2026.10 in official RIOT-OS/RIOT repo. (accessed 2026-12-12).", "source_url": "https://github.com/RIOT-OS/RIOT/releases/tag/2026.10", "source_tier": "tier1_official_primary", "version_scope": "2026.10", "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official RIOT-OS/RIOT releases page publishes the RIOT release history used for tracked majors."
    source_url: "https://github.com/RIOT-OS/RIOT/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official RIOT-OS/RIOT releases page lists versioned RIOT releases with publication dates."
    source_url: "https://github.com/RIOT-OS/RIOT/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Contiki-NG site describes Contiki-NG as an open-source operating system for the Internet of Things."
    source_url: "https://www.contiki-ng.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "The exact latest stable RIOT release minor was not recorded; check doc.riot-os.org/releases before pinning an LTS-style branch."
spec:
  role: "runtime"
  target_languages: ["C", "C++"]
  install_methods: ["git_clone", "system_package_manager"]
  supported_specs: ["GNRC IPv6 networking", "POSIX-ish thread/threading APIs", "100+ board support"]
  native_targets: ["arm", "riscv", "x86", "native"]
---

# RIOT OS

## Overview
RIOT is an open-source operating system for constrained IoT devices: a tickless microkernel-style RTOS with threads, timers, power management, and a modular C codebase (drivers, GNRC IPv6/6LoWPAN networking, CoAP, sensors) assembled per-application via Make modules. It supports 100+ microcontroller boards plus a native port for host testing. Its LGPL licensing and academic/community maintenance distinguish it from Zephyr/FreeRTOS.

## When to use
- You build IoT/MCU firmware needing low-power tickless operation, IPv6 (GNRC), and broad board support with C modules.
- Battery IoT nodes, sensor networks with IPv6/6LoWPAN, and teaching/research embedded systems.

## When to avoid
- You ship Linux-class applications or single-purpose bare-metal loops; RIOT's OS/threading model is overhead there.
- Rich Linux appliances, web servers on MCUs without networking needs, or products needing vendor commercial RTOS support.

## Installation and setup
Clone RIOT and its toolchains (or install via your distro), then build the hello-world example:
```bash
git clone https://github.com/RIOT-OS/RIOT.git ~/RIOT
cd ~/RIOT/examples/hello-world && make BOARD=native all term
```

## Configuration and usage
A minimal RIOT application entry (`main.c`):
```c
#include <stdio.h>

int main(void)
{
    puts("Hello from RIOT");
    return 0;
}
```

## Limitations and trade-offs
- The Make-based build and module graph take ramp-up time versus CMake/Kconfig systems like Zephyr.
- Some drivers lag vendor SDKs (Zephyr/FreeRTOS ecosystems); board support depth varies per platform.
- Energy-efficient IoT networking stack and modularity versus smaller commercial backing and Make-era build ergonomics.

## Security and trust
- Review fetched RIOT packages (external code built into firmware) and patch promptly — firmware is privileged code.
- For networked nodes, enable GNRC security defaults and update keys/credentials management per deployment.

## Version notes
- RIOT ships dated stable releases atop rolling development; exact latest stable minor was not recorded (see unknowns).
- Pin RIOT branch plus board/toolchain versions together; native and MCU ports evolve at different rates.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The RIOT-OS/RIOT repository LICENSE states RIOT is distributed under the LGPLv2.1 license. | RIOT distributed under LGPLv2.1 | 2026-12-11 |
| `ev-002` | Official RIOT documentation describes RIOT as an open-source microcontroller OS for IoT with modules, GNRC networking, and many boards. | doc.riot-os.org RIOT documentation | 2026-12-11 |

**Unknowns:** The exact latest stable RIOT release minor was not recorded; check doc.riot-os.org/releases before pinning an LTS-style branch.
