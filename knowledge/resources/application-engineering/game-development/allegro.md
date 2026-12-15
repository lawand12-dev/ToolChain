---
schema_version: "2.0.0"
id: "tech:allegro"
record_revision: 2
kind: "library"
name: "Allegro"
aliases: ["Allegro 5"]
summary: "Portable C game programming library providing graphics, input, audio, timers, threads, and file IO across desktop and mobile platforms."
primary_category: "application-engineering"
subcategory: "game-development"
tags: ["open-source", "cross-platform", "desktop", "embedded"]
maintainer: {name: "Allegro contributors", type: "community", url: "https://liballeg.org"}
external_ids: {github_repo: "liballeg/allegro5"}
links: {official_site: "https://liballeg.org", documentation: "https://liballeg.org/a5docs/5.2.11.3/", repository: "https://github.com/liballeg/allegro5", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "Zlib"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Zlib-licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "android", "ios"]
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
  latest_stable: "5.2.11.3"
  lts: null
  tracked_majors:
    - major: '4'
      status: unknown
      released_at: "2017-04-30"
    - major: '5'
      status: current
      released_at: "2017-04-30"
fit:
  use_when:
    - {statement: "You write C games or multimedia programs and want a portable graphics, input, audio, and timer layer.", evidence_ids: ["ev-002"]}
    - {statement: "You maintain existing Allegro 5 code or need a mature C alternative to hand-rolled platform windowing.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You want a modern editor-driven engine or a higher-level 2D framework with tooling included.", evidence_ids: ["ev-002"]}
    - {statement: "Your language is C++ or Python-first and a bindings-focused library fits your stack better.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Allegro is a proven portable C layer, traded against manual memory and resource management in C.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:godot", relation: "alternative_to", status: "conditional", conditions: "Godot is a complete cross-platform engine with an editor; Allegro is a portable C library beneath your own game code.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:sfml", relation: "alternative_to", status: "conditional", conditions: "Both are low-level multimedia libraries for games; Allegro 5 is a portable C library while SFML is a C++ multimedia library.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:cmake", relation: "works_with", status: "conditional", conditions: "Allegro 5 is built and integrated into projects with CMake as its build system.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_access"]
  trust_notes: "Allegro is native C: build only trusted sources, manage bitmaps and samples carefully, and keep Allegro and platform dependencies patched."
evidence:
  - {id: "ev-001", claim: "Allegro 5 is distributed under the zlib licence in the liballeg/allegro5 repository, recorded here with SPDX identifier Zlib.", source_url: "https://github.com/liballeg/allegro5", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official Allegro site and manual describe Allegro 5 graphics, display and bitmaps, events and input, audio, timers, threads, and file APIs.", source_url: "https://liballeg.org", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"Official liballeg/allegro5 release 5.2.11.3 confirms latest stable version 5.2.11.3.","source_url":"https://github.com/liballeg/allegro5/releases/tag/5.2.11.3","source_tier":"tier1_official_primary","version_scope":"5.2.11.3","observed_at":"2026-12-15"}
  - id: ev-004
    claim: 'Official liballeg/allegro5 releases page publishes the 5.x release history used for tracked majors.'
    source_url: https://github.com/liballeg/allegro5/releases
    source_tier: tier1_official_primary
    version_scope: 5.x
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check official Allegro releases."
  - "Current platform support matrix per Allegro release was not pinned in this revision."
spec:
  package_ecosystem: "source"
  package_name: "allegro5"
  install_command: "git clone https://github.com/liballeg/allegro5.git"
  module_formats: ["static-library", "shared-library"]
  runtime_requirements: "C compiler and platform graphics, audio, and windowing libraries"
  typescript_types: null
---

# Allegro

## Overview
Allegro is a portable C game programming library. Allegro 5 provides displays and bitmaps, hardware-accelerated drawing, event queues for keyboard, mouse, touch, and timers, audio samples and streams, threads, and file routines.

It has powered cross-platform 2D games for decades and remains a low-level foundation rather than an editor-driven engine.

## When to use
- You write C games or multimedia programs and want a portable graphics, input, audio, and timer layer.
- You maintain existing Allegro 5 code or need a mature C alternative to hand-rolled platform windowing.

## When to avoid
- You want a modern editor-driven engine or a higher-level 2D framework with tooling included.
- Your language is C++ or Python-first and a bindings-focused library fits your stack better.

## Installation and setup
```bash
git clone https://github.com/liballeg/allegro5.git
```

## Configuration and usage
Initialise Allegro, open a display, and draw a frame in C:

```c
#include <allegro5/allegro.h>

int main(void) {
    al_init();
    al_install_keyboard();
    ALLEGRO_DISPLAY *display = al_create_display(800, 600);
    al_clear_to_color(al_map_rgb(0, 0, 0));
    al_flip_display();
    al_rest(2.0);
    al_destroy_display(display);
    return 0;
}
```

## Limitations and trade-offs
- C API means manual lifetime management for displays, bitmaps, fonts, and samples.
- No editor, asset pipeline, or scene system is included.
- Platform backends vary; test input and audio devices per target.

## Security and trust
- Allegro is native C: build only trusted sources, manage bitmaps and samples carefully, and keep Allegro and platform dependencies patched.
- Validate file paths and image assets loaded through Allegro routines before use.
- License claims are evidenced by ev-001 and product claims are evidenced by ev-002.

## Version notes
- Allegro 5 versions on the 5.2 line; pin a patch release because platform backend fixes land between releases.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Allegro 5 is distributed under the zlib licence in the liballeg/allegro5 repository, recorded here with SPDX identifier Zlib. | https://github.com/liballeg/allegro5 | 2026-12-11 |
| `ev-002` | The official Allegro site and manual describe Allegro 5 graphics, display and bitmaps, events and input, audio, timers, threads, and file APIs. | https://liballeg.org | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check official Allegro releases. Current platform support matrix per Allegro release was not pinned in this revision.
