---
schema_version: "2.0.0"
id: "tech:circuitpython"
record_revision: 2
kind: "runtime_toolchain"
name: "CircuitPython"
aliases: []
summary: "Beginner-friendly MicroPython fork from Adafruit with education-focused libraries, drag-and-drop deployment, and CircuitPython hardware bundle support."
primary_category: "foundations"
subcategory: "embedded-iot"
tags: ["open-source", "embedded", "python", "runtime", "cross-platform"]
maintainer: {"name": "Adafruit Industries", "type": "company", "url": "https://circuitpython.org"}
external_ids: {"github_repo": "adafruit/circuitpython"}
links:
  official_site: "https://circuitpython.org"
  documentation: "https://docs.circuitpython.org/"
  repository: "https://github.com/adafruit/circuitpython"
  changelog: "https://github.com/adafruit/circuitpython/releases"
  pricing: null
  security_advisories: null
license: {"spdx": "MIT", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "MIT licensed open-source software (CircuitPython).", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform", "browser"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Fork of MicroPython with Adafruit-Blinka-compatible libraries, USB mass-storage code deployment, and bundle ecosystem."
verification: {"status": "partially_verified", "last_verified_at": '2026-12-15', "review_interval_days": 180}
versions: {"scheme":"semver","latest_stable":"11.0.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2017-01-09"},{"major":"1","status":"eol","released_at":"2017-07-19","snapshot_path":"knowledge/versions/tech-circuitpython/1.md","migration_url":"https://api.github.com/repos/adafruit/circuitpython/releases?per_page=100&page=1"},{"major":"2","status":"eol","released_at":"2017-09-12","snapshot_path":"knowledge/versions/tech-circuitpython/2.md","migration_url":"https://api.github.com/repos/adafruit/circuitpython/releases?per_page=100&page=1"},{"major":"3","status":"eol","released_at":"2018-07-09","snapshot_path":"knowledge/versions/tech-circuitpython/3.md","migration_url":"https://api.github.com/repos/adafruit/circuitpython/releases?per_page=100&page=1"},{"major":"4","status":"eol","released_at":"2019-05-20","snapshot_path":"knowledge/versions/tech-circuitpython/4.md","migration_url":"https://api.github.com/repos/adafruit/circuitpython/releases?per_page=100&page=1"},{"major":"5","status":"eol","released_at":"2020-03-02","snapshot_path":"knowledge/versions/tech-circuitpython/5.md","migration_url":"https://api.github.com/repos/adafruit/circuitpython/releases?per_page=100&page=1"},{"major":"6","status":"eol","released_at":"2020-11-16","snapshot_path":"knowledge/versions/tech-circuitpython/6.md","migration_url":"https://api.github.com/repos/adafruit/circuitpython/releases?per_page=100&page=1"},{"major":"7","status":"eol","released_at":"2021-09-20","snapshot_path":"knowledge/versions/tech-circuitpython/7.md","migration_url":"https://api.github.com/repos/adafruit/circuitpython/releases?per_page=100&page=1"},{"major":"8","status":"unknown","released_at":"2023-02-06"},{"major":"9","status":"unknown","released_at":"2024-03-18"},{"major":"10","status":"unknown","released_at":"2025-10-01"},{"major":"11","status":"current","released_at":"2026-12-08"}]}
fit:
  use_when:
    - statement: "You teach embedded Python or ship maker/education devices where drag-and-drop deployment and friendly libraries matter."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need upstream MicroPython ports/features absent from CircuitPython or bare-metal performance."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Beginner ergonomics and library bundles versus divergence from upstream MicroPython and education-tooling focus."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:python", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "CircuitPython implements a Python 3 subset derived from MicroPython; core syntax transfers from CPython with board-module differences.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:platformio", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "PlatformIO ecosystems can target CircuitPython-capable boards and libraries alongside native firmware projects.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:micropython"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "CircuitPython is a MicroPython-based beginner-friendly variant with USB and BLE file workflows, while MicroPython is the upstream base runtime with machine APIs CircuitPython omits."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
security: {"execution_model": "local_code", "osv_ecosystem": "PyPI", "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "Device `code.py` runs at boot with hardware access; review library bundles and protect deployed boards' USB/file access."}
evidence:
  - {"id": "ev-001", "claim": "The adafruit/circuitpython repository LICENSE states CircuitPython is distributed under the MIT License.", "source_url": "https://github.com/adafruit/circuitpython/blob/master/LICENSE", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official CircuitPython documentation describes CircuitPython as MicroPython-based Python for education with Adafruit libraries and workflows.", "source_url": "https://docs.circuitpython.org/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 11.0.0 confirmed via Official adafruit/circuitpython GitHub latest release tag 11.0.0. (accessed 2026-12-12).", "source_url": "https://github.com/adafruit/circuitpython/releases/tag/11.0.0", "source_tier": "tier1_official_primary", "version_scope": "11.0.0", "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official adafruit/circuitpython releases page publishes the CircuitPython release history used for tracked majors."
    source_url: "https://github.com/adafruit/circuitpython/releases"
    source_tier: "tier1_official_primary"
    version_scope: "11.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official adafruit/circuitpython releases page lists CircuitPython releases with their publication dates."
    source_url: "https://github.com/adafruit/circuitpython/releases"
    source_tier: "tier1_official_primary"
    version_scope: "11.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official CircuitPython README states CircuitPython is based on MicroPython and documents differences from MicroPython."
    source_url: "https://raw.githubusercontent.com/adafruit/circuitpython/main/README.rst"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "The exact latest stable CircuitPython release per board was not recorded; check circuitpython.org/downloads before flashing fleets."
spec:
  role: "runtime"
  target_languages: ["Python"]
  install_methods: ["firmware_download", "drag_and_drop_uf2"]
  supported_specs: ["Python 3 subset (MicroPython-derived)", "Adafruit CircuitPython libraries/bundles", "board modules (board/digitalio)"]
  native_targets: ["stm32", "esp32s2", "esp32s3", "rp2040", "nrf52840"]
---

# CircuitPython

## Overview
CircuitPython is Adafruit's fork of MicroPython aimed at education and makers: same lean Python-on-microcontroller model, but with beginner-oriented libraries (Blinka-compatible APIs), a USB mass-storage workflow where copying `code.py` deploys it, and versioned library bundles. Boards expose `board`, `digitalio`, `analogio`, and `neopixel`-style modules. It diverges intentionally from upstream MicroPython in defaults and library choices.

## When to use
- You teach embedded Python or ship maker/education devices where drag-and-drop deployment and friendly libraries matter.
- Classrooms, workshops, STEM kits, and maker peripherals where instant REPL feedback and simple deployment win.

## When to avoid
- You need upstream MicroPython ports/features absent from CircuitPython or bare-metal performance.
- Industrial firmware needing upstream MicroPython parity, hard real-time loops, or maximum performance.

## Installation and setup
Download the UF2 firmware for your board from circuitpython.org/downloads, copy it to the board's boot drive, then edit `code.py`:
```bash
# drag the .uf2 onto the board boot drive (RPI-RP2 / CPBxx), it reboots as a USB drive
# then edit code.py on that drive and save to run
```

## Configuration and usage
Blink the onboard LED with `digitalio` (`code.py`):
```python
import board, digitalio, time

led = digitalio.DigitalInOut(board.LED)
led.direction = digitalio.Direction.OUTPUT
while True:
    led.value = not led.value
    time.sleep(0.5)
```

## Limitations and trade-offs
- Library/bundle API divergence from upstream MicroPython can surprise developers porting code between the two.
- Python-subset limits (like all MicroPython-family runtimes) constrain performance and package choice.
- Beginner ergonomics and library bundles versus divergence from upstream MicroPython and education-tooling focus.

## Security and trust
- Treat code.py and bundle libraries on the USB drive as privileged device code; review before classroom/fleet deployment.
- Pin firmware + bundle versions together per board model; mismatched bundles are a common beginner failure.

## Version notes
- CircuitPython releases are per-board builds on a rolling fork; exact latest per-board stable was not recorded (see unknowns).
- Match bundle version to firmware version when updating classroom fleets.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The adafruit/circuitpython repository LICENSE states CircuitPython is distributed under the MIT License. | CircuitPython distributed under MIT License | 2026-12-11 |
| `ev-002` | Official CircuitPython documentation describes CircuitPython as MicroPython-based Python for education with Adafruit libraries and workflows. | docs.circuitpython.org documentation | 2026-12-11 |

**Unknowns:** The exact latest stable CircuitPython release per board was not recorded; check circuitpython.org/downloads before flashing fleets.
