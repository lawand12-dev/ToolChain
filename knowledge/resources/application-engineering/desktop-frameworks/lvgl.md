---
schema_version: "2.0.0"
id: "tech:lvgl"
record_revision: 2
kind: "library"
name: "LVGL"
aliases: []
summary: "Embedded C graphics library providing widgets, themes, and input handling for GUIs on microcontrollers, displays, and desktop-class embedded systems as well as desktop-style interfaces."
primary_category: "application-engineering"
subcategory: "desktop-frameworks"
tags: ["open-source", "embedded", "desktop", "cross-platform", "frontend"]
maintainer: {name: "LVGL contributors", type: "community", url: "https://lvgl.io"}
external_ids: {github_repo: "lvgl/lvgl"}
links: {official_site: "https://lvgl.io", documentation: "https://docs.lvgl.io/", repository: "https://github.com/lvgl/lvgl", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "edge"]
languages: ["C"]
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "9.6.0"
  lts: null
  tracked_majors:
    - major: '2'
      status: eol
      released_at: '2017-01-08'
    - major: '4'
      status: eol
      released_at: '2017-05-19'
      snapshot_path: "knowledge/versions/tech-lvgl/4.md"
      migration_url: "https://api.github.com/repos/lvgl/lvgl/releases?per_page=100&page=1"
    - major: '5'
      status: eol
      released_at: '2017-12-21'
      snapshot_path: "knowledge/versions/tech-lvgl/5.md"
      migration_url: "https://api.github.com/repos/lvgl/lvgl/releases?per_page=100&page=1"
    - major: '6'
      status: eol
      released_at: '2019-06-30'
      snapshot_path: "knowledge/versions/tech-lvgl/6.md"
      migration_url: "https://api.github.com/repos/lvgl/lvgl/releases?per_page=100&page=1"
    - major: '7'
      status: eol
      released_at: '2020-05-19'
      snapshot_path: "knowledge/versions/tech-lvgl/7.md"
      migration_url: "https://api.github.com/repos/lvgl/lvgl/releases?per_page=100&page=1"
    - major: '8'
      status: unknown
      released_at: '2021-06-01'
    - major: '9'
      status: current
      released_at: '2024-01-22'
fit:
  use_when:
    - {statement: "You build a graphical interface for a microcontroller, display, or embedded Linux/Wasm target with limited resources.", evidence_ids: ["ev-002"]}
    - {statement: "You need C widgets, layouts, themes, and touch or pointer input without a desktop toolkit footprint.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your target is a conventional desktop application where a native toolkit such as Qt or GTK gives OS integration for free.", evidence_ids: ["ev-002"]}
    - {statement: "You need a hosted or browser UI rather than an embedded framebuffer/display-driver GUI.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "LVGL runs GUIs on constrained embedded hardware, traded against writing display and input drivers for your target.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:imgui", relation: "alternative_to", status: "conditional", conditions: "Dear ImGui is a desktop-oriented immediate-mode developer UI; LVGL is a retained-widget C GUI library for embedded displays.", evidence_ids: ["ev-002"]}
  - target_id: "tech:freertos"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "LVGL runs on FreeRTOS via the documented RTOS integration."
    status: "verified"
    evidence_ids: ["ev-006"]
  - target_id: "tech:zephyr"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "LVGL runs on Zephyr via the documented RTOS/framework integration."
    status: "verified"
    evidence_ids: ["ev-007"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_access"]
  trust_notes: "LVGL runs in-process on target hardware: review display drivers and fonts as trusted native code, keep lv_conf and the library patched, and never render untrusted input without validation."
evidence:
  - {id: "ev-001", claim: "LVGL is distributed under the MIT License in the lvgl/lvgl repository.", source_url: "https://github.com/lvgl/lvgl", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official LVGL documentation covers getting started, widgets, layouts, styles and themes, input devices, displays, and supported platforms and boards.", source_url: "https://docs.lvgl.io/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official lvgl/lvgl release v9.6.0 confirms latest stable version 9.6.0.", source_url: "https://github.com/lvgl/lvgl/releases/tag/v9.6.0", source_tier: "tier1_official_primary", version_scope: "9.6.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official lvgl/lvgl releases page publishes the 9.x release history used for tracked majors."
    source_url: "https://github.com/lvgl/lvgl/releases"
    source_tier: "tier1_official_primary"
    version_scope: "9.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official lvgl/lvgl releases page lists 9.x releases with publication dates used for tracked majors."
    source_url: "https://github.com/lvgl/lvgl/releases"
    source_tier: "tier1_official_primary"
    version_scope: "9.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official LVGL 9.5 documentation provides a FreeRTOS integration page under RTOS support."
    source_url: "https://lvgl.io/docs/open/9.5/integration/rtos/freertos.html"
    source_tier: "tier1_official_primary"
    version_scope: "9.5"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official LVGL 9.5 documentation provides a Zephyr integration page under RTOS support."
    source_url: "https://lvgl.io/docs/open/9.5/integration/rtos/zephyr.html"
    source_tier: "tier1_official_primary"
    version_scope: "9.5"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check official LVGL releases."
  - "Recommended memory and framebuffer sizes per board were not pinned in this revision."
spec:
  package_ecosystem: "source"
  package_name: "lvgl"
  install_command: "git clone https://github.com/lvgl/lvgl.git"
  module_formats: ["c-library", "source"]
  runtime_requirements: "C compiler and a display plus input driver for the target hardware"
  typescript_types: null
---

# LVGL

## Overview
LVGL is an embedded graphics library written in C for creating graphical user interfaces on microcontrollers, displays, and resource-constrained systems. Widgets, layouts, animations, styles, and themes compose screens rendered to a framebuffer through a display driver.

The same widget model also serves desktop-class embedded targets and desktop-style kiosk or appliance interfaces, so one codebase can span embedded and larger screens with different drivers and input devices.

## When to use
- You build a graphical interface for a microcontroller, display, or embedded Linux/Wasm target with limited resources.
- You need C widgets, layouts, themes, and touch or pointer input without a desktop toolkit footprint.

## When to avoid
- Your target is a conventional desktop application where a native toolkit such as Qt or GTK gives OS integration for free.
- You need a hosted or browser UI rather than an embedded framebuffer/display-driver GUI.

## Installation and setup
```bash
git clone https://github.com/lvgl/lvgl.git
```

## Configuration and usage
Initialise LVGL and place a label on the active screen:

```c
lv_init();

lv_obj_t *label = lv_label_create(lv_screen_active());
lv_label_set_text(label, "Hello LVGL");
lv_obj_align(label, LV_ALIGN_CENTER, 0, 0);
/* the platform display driver flushes the framebuffer in your main loop */
```

## Limitations and trade-offs
- You supply the display driver, tick source, and input-device integration for each board.
- Desktop OS integration (native windows, accessibility, IME) is far thinner than Qt or GTK.
- Widget and theme expertise is LVGL-specific and shapes embedded UI architecture.

## Security and trust
- LVGL runs in-process on target hardware: review display drivers and fonts as trusted native code, keep lv_conf and the library patched, and never render untrusted input without validation.
- Treat fonts, images, and themes loaded from storage as untrusted assets on exposed devices.
- License claims are evidenced by ev-001 and product claims are evidenced by ev-002.

## Version notes
- LVGL versions semantically on the 9.x line; pin a minor because widget and driver APIs change between majors.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | LVGL is distributed under the MIT License in the lvgl/lvgl repository. | https://github.com/lvgl/lvgl | 2026-12-11 |
| `ev-002` | Official LVGL documentation covers getting started, widgets, layouts, styles and themes, input devices, displays, and supported platforms and boards. | https://docs.lvgl.io/ | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check official LVGL releases. Recommended memory and framebuffer sizes per board were not pinned in this revision.
