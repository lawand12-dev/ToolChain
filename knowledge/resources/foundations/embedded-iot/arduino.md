---
schema_version: "2.0.0"
id: "tech:arduino"
record_revision: 1
kind: "developer_tool"
name: Arduino
aliases: []
summary: Beginner-friendly microcontroller platform pairing simplified boards, cores, and libraries with the Arduino IDE and arduino-cli.
primary_category: "foundations"
subcategory: "embedded-iot"
tags: [open-source, embedded, cross-platform, editor]
maintainer: {name: Arduino, type: company, url: 'https://www.arduino.cc'}
links:
  official_site: https://www.arduino.cc
  documentation: https://docs.arduino.cc/
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "GPL-3.0-only", status: unknown, evidence_ids: [ev-001]}
pricing: {model: "open_source_free", summary: 'Licensing is mixed: the IDE is GPLv2, cores LGPL, and libraries vary.', status: unknown, evidence_ids: [ev-001]}
platforms: [linux, macos, windows, cross-platform]
languages: [C++]
software_status:
  state: "active"
  replaced_by: null
  note: Skills/Hobbyist-to-prototyping ecosystem; IDE 2.x plus arduino-cli for CI.
verification: {status: partially_verified, last_verified_at: '2026-12-11', review_interval_days: 180}
versions: {scheme: major_minor, latest_stable: "2.3.6", lts: null, tracked_majors: []}
fit:
  use_when:
    - statement: You prototype with microcontroller boards, teach embedded basics, or ship simple sensor/actuator sketches fast.
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: You build production firmware needing fine-grained control, certification, or complex multitasking.
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: Unmatched beginner ergonomics and library breadth versus abstraction ceilings and sketch-size limits.
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: 'tech:cpp', relation: works_with, source_version_range: null, target_version_range: null, conditions: Arduino sketches are C++ programs compiled by the board core's GCC toolchain., status: verified, evidence_ids: [ev-002]}
security: {execution_model: local_code, osv_ecosystem: null, openssf_scorecard: null, permissions_required: [filesystem_read_write, network_outbound], trust_notes: Libraries run on-device/trusted locally; review third-party libraries and board-package URLs before adding them.}
evidence:
  - {id: ev-001, claim: 'The Arduino IDE 1.x repository license.txt covers the IDE under GPL terms, while Arduino cores carry LGPL terms — licensing is mixed across the platform.', source_url: 'https://github.com/arduino/Arduino/blob/master/license.txt', source_tier: tier1_official_primary, version_scope: all, observed_at: '2026-12-11'}
  - {id: ev-002, claim: 'Arduino documentation describes boards, cores, libraries, and the IDE/arduino-cli workflow for building and uploading sketches.', source_url: 'https://docs.arduino.cc/', source_tier: tier1_official_primary, version_scope: current, observed_at: '2026-12-11'}
  - {"id": "ev-003", "claim": "Official pricing page states: Arduino IDE 2.0 is open source with source hosted on GitHub and a free browser IDE experience per official Arduino software page; boards/hardware are separate. (accessed 2026-12-12).", "source_url": "https://www.arduino.cc/en/software", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:arduino: license.spdx (source: https://www.arduino.cc/en/software/).'
    source_url: https://www.arduino.cc/en/software/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:arduino: versions.latest_stable (source: https://github.com/arduino/arduino-ide/releases).'
    source_url: https://github.com/arduino/arduino-ide/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - 'No single SPDX identifier was recorded: IDE, cores, and libraries carry different licences (GPL/LGPL/various).'
  - Which upstream repository is canonical varies by component (IDE, cores, cli), so the repository link is null.
spec:
  interface: gui
  install_methods: [ide_download, arduino_cli, package_manager]
  primary_workflows: [verify sketch, upload to board, manage boards and libraries]
  config_files: [sketches (.ino)]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: true
---

# Arduino

## Overview
Arduino is the approachable microcontroller platform: boards, simplified C++ cores, a vast library ecosystem, the Arduino IDE, and `arduino-cli` for scripting and CI. Sketches use `setup()`/`loop()` and hide toolchain complexity behind board packages. Licensing is mixed across components (GPL IDE, LGPL cores, varied libraries).

## When to use
- You prototype with microcontroller boards, teach embedded basics, or ship simple sensor/actuator sketches fast.
- Education, rapid hardware prototyping, sensors/actuators, and simple always-on embedded sketches.

## When to avoid
- You build production firmware needing fine-grained control, certification, or complex multitasking.
- Certified, power-critical, or deeply concurrent production firmware — graduate to ESP-IDF/Zephyr/FreeRTOS.

## Installation and setup
Install arduino-cli (scriptable core of the platform):
```bash
curl -fsSL https://raw.githubusercontent.com/arduino/arduino-cli/master/install.sh | sh
./bin/arduino-cli --version
```

## Configuration and usage
A canonical Arduino sketch:
```cpp
void setup() {
  Serial.begin(115200);
}

void loop() {
  Serial.println("Hello from Arduino");
  delay(1000);
}
```

## Limitations and trade-offs
- The simplified core hides interrupts, memory, and power details beginners later need.
- Library quality varies wildly; board-package URLs add supply-chain surface.
- Unmatched beginner ergonomics and library breadth versus abstraction ceilings and sketch-size limits.

## Security and trust
- Review third-party libraries/board cores before installing — they run on your hardware path.
- Use arduino-cli in CI with pinned core/library versions for reproducible builds.

## Version notes
- IDE 2.x and arduino-cli follow semver-style releases; exact latest minors were not recorded.
- Pin board-core versions in `arduino-cli` commands for reproducible uploads.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The Arduino IDE 1.x repository license.txt covers the IDE under GPL terms, while Arduino cores carry LGPL terms — licensing is mixed across the platform. | github.com/arduino/Arduino/blob/master/license.txt | 2026-12-11 |
| `ev-002` | Arduino documentation describes boards, cores, libraries, and the IDE/arduino-cli workflow for building and uploading sketches. | docs.arduino.cc/ | 2026-12-11 |

**Unknowns:** No single SPDX identifier was recorded: IDE, cores, and libraries carry different licences (GPL/LGPL/various). Which upstream repository is canonical varies by component (IDE, cores, cli), so the repository link is null.
