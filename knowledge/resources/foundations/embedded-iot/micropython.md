---
schema_version: "2.0.0"
id: "tech:micropython"
record_revision: 2
kind: "runtime_toolchain"
name: "MicroPython"
aliases: []
summary: "Lean Python 3 implementation with a small core runtime for microcontrollers, supporting REPL-driven embedded development and standard-library subsets."
primary_category: "foundations"
subcategory: "embedded-iot"
tags: ["open-source", "embedded", "python", "runtime", "cross-platform"]
maintainer: {"name": "MicroPython Community", "type": "community", "url": "https://micropython.org"}
external_ids: {"github_repo": "micropython/micropython"}
links:
  official_site: "https://micropython.org"
  documentation: "https://docs.micropython.org/en/latest/"
  repository: "https://github.com/micropython/micropython"
  changelog: "https://github.com/micropython/micropython/releases"
  pricing: null
  security_advisories: null
license: {"spdx": "MIT", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "MIT licensed open-source software (MicroPython).", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Ports target specific boards (PyBoard, ESP32/ESP8266, RP2040, STM32); upstream is MIT-licensed."
verification: {"status": "partially_verified", "last_verified_at": "2026-12-15", "review_interval_days": 180}
versions: {"scheme": "semver", "latest_stable": "1.29.0", "lts": null, "tracked_majors": [{major: "1", status: "current", released_at: "2017-08-23"}]}
fit:
  use_when:
    - statement: "You prototype or ship microcontroller firmware where Python ergonomics and a live REPL beat C development speed."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need hard real-time guarantees, maximum performance, or full CPython library compatibility."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Fast Python prototyping on MCUs versus constrained memory, subset libraries, and slower execution than native C."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:python", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "MicroPython implements a Python 3 subset; code and mental models transfer from CPython with hardware-module differences.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:platformio", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "PlatformIO can build/upload MicroPython firmware alongside native embedded projects in one workflow.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:circuitpython"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "CircuitPython is a beginner-focused MicroPython-derived implementation for microcontrollers; MicroPython is the fuller upstream implementation. Derivation is explicit on the CircuitPython site, hence conditional."
    status: "conditional"
    evidence_ids: ["ev-005"]
security: {"execution_model": "local_code", "osv_ecosystem": "PyPI", "openssf_scorecard": null, "permissions_required": ["filesystem_read_write", "network_outbound"], "trust_notes": "Device code has hardware privileges; audit micropython-lib packages and keep device credentials off shared REPL consoles."}
evidence:
  - {"id": "ev-001", "claim": "The micropython/micropython repository LICENSE states MicroPython is distributed under the MIT License.", "source_url": "https://github.com/micropython/micropython/blob/master/LICENSE", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official MicroPython documentation describes a lean Python 3 implementation for microcontrollers with REPL and hardware modules.", "source_url": "https://docs.micropython.org/en/latest/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 1.29.0 confirmed via GitHub releases/latest redirects to tag v1.29.0 in official micropython/micropython repo. (accessed 2026-12-12).", "source_url": "https://github.com/micropython/micropython/releases/tag/v1.29.0", "source_tier": "tier1_official_primary", "version_scope": "1.29.0", "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official micropython/micropython releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/micropython/micropython/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official CircuitPython site says CircuitPython would not exist without the MicroPython community work to reimplement Python on microcontrollers."
    source_url: "https://circuitpython.org/"
    source_tier: "tier1_official_primary"
    version_scope: "current"
    observed_at: "2026-12-15"
unknowns:
  - "The exact latest stable MicroPython release per port was not recorded; check micropython.org/download before flashing production boards."
spec:
  role: "runtime"
  target_languages: ["Python"]
  install_methods: ["firmware_download", "build_from_source"]
  supported_specs: ["Python 3 subset", "machine/time modules per port", "mip package installs where supported"]
  native_targets: ["stm32", "esp32", "esp8266", "rp2", "unix"]
---

# MicroPython

## Overview
MicroPython is a lean implementation of Python 3 optimized for microcontrollers: a small core interpreter with garbage collection, a REPL over serial/USB, and board ports (PyBoard/STM32, ESP32/ESP8266, RP2040, and more) exposing `machine`, pins, buses, and networking modules. It trades CPython completeness for footprint — typically hundreds of KiB — so interactive development on tiny devices is practical. Upstream is MIT-licensed and developed in the open.

## When to use
- You prototype or ship microcontroller firmware where Python ergonomics and a live REPL beat C development speed.
- Sensor/IoT prototypes, interactive hardware debugging, and education kits where Python speed of iteration matters.

## When to avoid
- You need hard real-time guarantees, maximum performance, or full CPython library compatibility.
- Hard-real-time control loops, tight power/performance budgets, or code needing arbitrary CPython packages.

## Installation and setup
Download the firmware build for your exact board from micropython.org/download and flash it, then connect to the REPL:
```bash
# example (ESP32):
esptool.py --chip esp32 write_flash 0x1000 micropython.bin
python3 -m serial.tools.miniterm /dev/ttyUSB0 115200
```

## Configuration and usage
Blink an LED with the canonical `machine.Pin` API (`main.py`):
```python
from machine import Pin
import time

led = Pin(2, Pin.OUT)
while True:
    led.value(not led.value())
    time.sleep(0.5)
```

## Limitations and trade-offs
- Only a Python subset and micropython-lib ports are available; many desktop packages simply do not fit.
- Interpreted performance and GC pauses rule out tight loops that native C/Rust handles comfortably.
- Fast Python prototyping on MCUs versus constrained memory, subset libraries, and slower execution than native C.

## Security and trust
- Anyone with serial/code access owns the device; protect production units and review auto-run `main.py` contents.
- Pin firmware and lib versions per board fleet; port builds differ in modules and memory budgets.

## Version notes
- MicroPython releases are per-port snapshots on a rolling upstream; exact latest per-board stable was not recorded (see unknowns).
- Verify board, flash offset, and available modules for the exact firmware build before deploying fleets.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The micropython/micropython repository LICENSE states MicroPython is distributed under the MIT License. | MicroPython distributed under MIT License | 2026-12-11 |
| `ev-002` | Official MicroPython documentation describes a lean Python 3 implementation for microcontrollers with REPL and hardware modules. | docs.micropython.org overview | 2026-12-11 |

**Unknowns:** The exact latest stable MicroPython release per port was not recorded; check micropython.org/download before flashing production boards.
