---
schema_version: "2.0.0"
id: "tech:python-arcade"
record_revision: 1
kind: "library"
name: "Arcade (Python)"
aliases: ["Arcade"]
summary: "Python library for creating 2D games and interactive graphics with windows, sprites, animation, sound, physics helpers, and GUI elements."
primary_category: "application-engineering"
subcategory: "game-development"
tags: ["open-source", "python", "desktop", "cross-platform"]
maintainer: {name: "Arcade contributors", type: "community", url: "https://api.arcade.academy"}
external_ids: {context7_id: "/pythonarcade/arcade", pypi_package: "arcade", purl: "pkg:pypi/arcade", github_repo: "pythonarcade/arcade"}
links: {official_site: "https://api.arcade.academy", documentation: null, repository: "https://github.com/pythonarcade/arcade", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.3.3"
  lts: null
  tracked_majors:
    - major: '1'
      status: unknown
      released_at: "2017-05-05"
    - major: '2'
      status: unknown
      released_at: "2019-03-10"
    - major: '3'
      status: current
      released_at: "2025-01-25"
fit:
  use_when:
    - {statement: "You build 2D Python games and want a modern window, sprite, camera, and GUI API without engine lock-in.", evidence_ids: ["ev-002"]}
    - {statement: "You teach game programming and want readable Python examples for drawing, sprites, and animation.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a full engine with editor, 3D rendering, or console export pipelines.", evidence_ids: ["ev-002"]}
    - {statement: "Your game is a retro fantasy-console piece where Pyxel's editors and constraints fit better.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Arcade is a friendly, modern 2D library in Python, traded against building game content tools yourself.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:python", relation: "works_with", status: "verified", conditions: "Arcade applications are Python programs using arcade.Window, drawing calls, and the arcade event loop.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:pygame", relation: "alternative_to", status: "conditional", conditions: "Pygame provides a broad legacy 2D surface set; Arcade provides a modern typed Python API with sprites, cameras, and GUI widgets.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["filesystem_access"]
  trust_notes: "Arcade runs local Python and loads images and sounds from disk: load only trusted assets, keep the arcade package patched, and audit native extensions."
evidence:
  - {id: "ev-001", claim: "Arcade is distributed under the MIT License in the pythonarcade/arcade repository.", source_url: "https://github.com/pythonarcade/arcade", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Arcade documentation covers windows and events, drawing, sprites, animation, sound, cameras, physics engines, and GUI widgets.", source_url: "https://api.arcade.academy", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms arcade latest stable version 3.3.3 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/arcade/json","source_tier":"tier2_registry_advisory","version_scope":"3.3.3","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:python-arcade: versions.tracked_majors (source: https://pypi.org/pypi/arcade/json).'
    source_url: https://pypi.org/pypi/arcade/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check official Arcade releases."
  - "Arcade major-version API migration specifics were not pinned in this revision."
spec:
  package_ecosystem: "pypi"
  package_name: "arcade"
  install_command: "pip install arcade"
  module_formats: ["wheel", "sdist"]
  typescript_types: "none"
---

# Arcade (Python)

## Overview
Arcade is a Python library for creating 2D games and interactive experiences. A Window owns the game surface and events, while drawing primitives, sprites, cameras, a simple physics engine, sound, and GUI widgets compose gameplay.

Its readable, modern Python API makes Arcade popular for learning and for small-to-mid-size desktop 2D games on Windows, macOS, and Linux.

## When to use
- You build 2D Python games and want a modern window, sprite, camera, and GUI API without engine lock-in.
- You teach game programming and want readable Python examples for drawing, sprites, and animation.

## When to avoid
- You need a full engine with editor, 3D rendering, or console export pipelines.
- Your game is a retro fantasy-console piece where Pyxel's editors and constraints fit better.

## Installation and setup
```bash
pip install arcade
```

## Configuration and usage
Open an Arcade window and draw text in its event handler:

```python
import arcade

window = arcade.Window(800, 600, "Hello Arcade")


@window.event
def on_draw():
    window.clear()
    arcade.draw_text("Hello Arcade", 320, 300, arcade.color.WHITE, 24)


arcade.run()
```

## Limitations and trade-offs
- Arcade is a library, not an editor-driven engine; level and asset tooling is your own work.
- Large sprite counts need Arcade's batching and spatial-hash features used deliberately.
- Desktop-first delivery; web and console targets are not the core story.

## Security and trust
- Arcade runs local Python and loads images and sounds from disk: load only trusted assets, keep the arcade package patched, and audit native extensions.
- Arcade code and assets run locally with your privileges; validate asset paths before loading.
- License claims are evidenced by ev-001 and product claims are evidenced by ev-002.

## Version notes
- Arcade versions semantically; pin the pip package because Window and drawing APIs changed across majors.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Arcade is distributed under the MIT License in the pythonarcade/arcade repository. | https://github.com/pythonarcade/arcade | 2026-12-11 |
| `ev-002` | Official Arcade documentation covers windows and events, drawing, sprites, animation, sound, cameras, physics engines, and GUI widgets. | https://api.arcade.academy | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check official Arcade releases. Arcade major-version API migration specifics were not pinned in this revision.
