---
schema_version: "2.0.0"
id: "tech:pyxel"
record_revision: 2
kind: "framework"
name: "Pyxel"
aliases: []
summary: "Python retro game engine inspired by PICO-8 providing a game loop, drawing, input, audio, tilemaps, and built-in pixel-art, tilemap, sound, and music editors."
primary_category: "application-engineering"
subcategory: "game-development"
tags: ["open-source", "python", "desktop", "cross-platform"]
maintainer: {name: "Takashi Kitao", type: "individual", url: "https://github.com/kitao/pyxel"}
external_ids: {pypi_package: "pyxel", purl: "pkg:pypi/pyxel", github_repo: "kitao/pyxel"}
links: {official_site: "https://pyxel.dev", documentation: "https://github.com/kitao/pyxel/blob/HEAD/README.md", repository: "https://github.com/kitao/pyxel", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "wasm"]
languages: ["Python"]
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
  latest_stable: "3.0.6"
  lts: null
  tracked_majors:
    - major: '1'
      status: eol
      released_at: '2019-06-16'
    - major: '2'
      status: unknown
      released_at: '2023-12-08'
    - major: '3'
      status: current
      released_at: '2026-11-05'
fit:
  use_when:
    - {statement: "You create 2D retro games in Python and want built-in sprite, tilemap, sound, and music editors.", evidence_ids: ["ev-002"]}
    - {statement: "You teach or prototype tiny games that should run on desktop and in the browser from Python code.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a full 3D engine, physics middleware, or console deployment pipeline.", evidence_ids: ["ev-002"]}
    - {statement: "Your game is a large production title needing an asset store, team editor workflow, and engine support contracts.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Pyxel bundles fantasy-console constraints and editors in Python, traded against retro resolution and scope limits.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:python", relation: "works_with", status: "verified", conditions: "Pyxel games are authored in Python using pyxel.init, update/draw callbacks, and pyxel.run.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:pygame", relation: "alternative_to", status: "conditional", conditions: "Pygame is a general 2D library set; Pyxel is a retro fantasy-console engine with integrated editors and resource banks.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:godot", relation: "alternative_to", conditions: "Pyxel is a retro fantasy console for Python games while Godot is a general-purpose 2D and 3D game engine with a visual editor.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["filesystem_access"]
  trust_notes: "Pyxel runs local Python and loads resource banks from disk: run only trusted games and assets, and keep the pyxel package patched."
evidence:
  - {id: "ev-001", claim: "Pyxel is distributed under the MIT License in the kitao/pyxel repository.", source_url: "https://github.com/kitao/pyxel/blob/main/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official Pyxel site and repository describe a Python retro game engine with pixel-art, tilemap, sound, and music editors and desktop and browser delivery.", source_url: "https://pyxel.dev", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official kitao/pyxel release v3.0.6 confirms Pyxel version 3.0.6.", "source_url": "https://github.com/kitao/pyxel/releases/tag/v3.0.6", "source_tier": "tier1_official_primary", "version_scope": "3.0.6", "observed_at": "2026-12-15"}
  - id: "ev-004"
    claim: "Official kitao/pyxel releases page publishes the 3.x release history used for tracked majors."
    source_url: "https://github.com/kitao/pyxel/releases"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official kitao/pyxel releases page lists versioned Pyxel releases."
    source_url: "https://github.com/kitao/pyxel/releases"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check official Pyxel releases."
  - "Current supported Python and platform packaging specifics were not pinned in this revision."
spec:
  domain: "game_development"
  primary_languages: ["Python"]
  rendering_or_execution_model: "Python game loop with fantasy-console resolution limits, tilemaps, audio, and built-in editors"
  install_command: "pip install pyxel"
  routing_model: null
  deployment_targets: ["linux", "macos", "windows", "wasm"]
  built_in_capabilities: ["game_loop", "tilemaps", "audio", "pixel_art_editor", "music_editor"]
---

# Pyxel

## Overview
Pyxel is a retro game engine for Python inspired by fantasy consoles such as PICO-8 and TIC-80. Games initialise a small virtual screen, define update and draw callbacks, and use built-in editors for pixel art, tilemaps, sounds, and music.

Resource banks bundle sprites, tiles, sounds, and music with the game, and Pyxel targets desktop systems and the web.

## When to use
- You create 2D retro games in Python and want built-in sprite, tilemap, sound, and music editors.
- You teach or prototype tiny games that should run on desktop and in the browser from Python code.

## When to avoid
- You need a full 3D engine, physics middleware, or console deployment pipeline.
- Your game is a large production title needing an asset store, team editor workflow, and engine support contracts.

## Installation and setup
```bash
pip install pyxel
```

## Configuration and usage
Boot a minimal Pyxel game with update and draw callbacks:

```python
import pyxel

def update():
    if pyxel.btnp(pyxel.KEY_Q):
        raise SystemExit
def draw():
    pyxel.text(40, 50, "HELLO PIXEL", pyxel.frame_count // 4 % 16)
pyxel.init(160, 120, title="Hello Pyxel")
pyxel.run(update, draw)
```

## Limitations and trade-offs
- Fantasy-console limits (small screen, palette, audio channels) are the point, but cap production scope.
- Editors are productive for retro assets, not a substitute for a full animation or 3D pipeline.
- Browser delivery depends on Pyxel's web support for your target platforms.

## Security and trust
- Pyxel runs local Python and loads resource banks from disk: run only trusted games and assets, and keep the pyxel package patched.
- Pyxel code runs with local user privileges; only open trusted resource files and games.
- License claims are evidenced by ev-001 and product claims are evidenced by ev-002.

## Version notes
- Pyxel versions semantically; pin the pip package and re-check editor and resource-bank compatibility per upgrade.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Pyxel is distributed under the MIT License in the kitao/pyxel repository. | https://github.com/kitao/pyxel/blob/main/LICENSE | 2026-12-11 |
| `ev-002` | The official Pyxel site and repository describe a Python retro game engine with pixel-art, tilemap, sound, and music editors and desktop and browser delivery. | https://pyxel.dev | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check official Pyxel releases. Current supported Python and platform packaging specifics were not pinned in this revision.
