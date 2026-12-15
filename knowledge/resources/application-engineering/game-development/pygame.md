---
schema_version: "2.0.0"
id: "tech:pygame"
record_revision: 2
kind: "library"
name: "Pygame"
aliases: []
summary: "Python library for writing 2D games and multimedia applications with graphics, sound, input, and collision utilities on SDL."
primary_category: "application-engineering"
subcategory: "game-development"
tags: ["open-source", "python", "desktop", "cross-platform", "frontend"]
maintainer: {name: "Pygame contributors", type: "community", url: "https://www.pygame.org"}
external_ids: {context7_id: "/pygame/pygame", pypi_package: "pygame", purl: "pkg:pypi/pygame", github_repo: "pygame/pygame"}
links: {official_site: "https://www.pygame.org", documentation: "https://www.pygame.org/docs", repository: "https://github.com/pygame/pygame", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "LGPL-2.1-or-later"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "LGPL-2.1-or-later licensed open-source library; comply with LGPL terms when distributing."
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
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.6.1"
  tracked_majors: [{"major": "2", "status": "current", "released_at": "2020-10-28"}]
  lts: null
fit:
  use_when:
    - {statement: "You are writing a 2D desktop game or multimedia prototype in Python with sprites, sound, and input handling.", evidence_ids: ["ev-002"]}
    - {statement: "You value a simple, well-documented SDL wrapper for game loops, surfaces, and collision helpers.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need 3D rendering, a visual editor, or mobile/console export pipelines.", evidence_ids: ["ev-002"]}
    - {statement: "Your target is the browser; a JavaScript engine such as Phaser fits web deployment better.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Pygame is approachable and fast to prototype in, but you build editors, packaging, and performance tuning yourself.", evidence_ids: ["ev-002"]}
    - {statement: "Python overhead and per-frame allocation matter in large games compared with native engines.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:python", relation: "requires", status: "verified", conditions: "Pygame applications are written in Python.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:phaser", relation: "alternative_to", status: "conditional", conditions: "Phaser builds 2D browser games in JavaScript; Pygame builds 2D desktop games in Python.", evidence_ids: ["ev-002"]}
  - target_id: "tech:pyglet"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Pygame and pyglet are both Python multimedia libraries for 2D games; they differ in window and media handling."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["filesystem_access"]
  trust_notes: "Pygame runs local Python; load only trusted assets, keep pygame patched, and comply with LGPL terms when distributing."
evidence:
  - {id: "ev-001", claim: "Pygame is distributed under the LGPL-2.1-or-later license in the pygame/pygame repository on GitHub.", source_url: "https://github.com/pygame/pygame/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Pygame documentation describes installation, surfaces, sprites, sound, input, and the game loop.", source_url: "https://www.pygame.org/docs", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official pygame/pygame release 2.6.1 confirms latest stable version 2.6.1.", source_url: "https://github.com/pygame/pygame/releases/tag/2.6.1", source_tier: "tier1_official_primary", version_scope: "2.6.1", observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official pygame/pygame releases page publishes the Pygame release history used for tracked majors.", source_url: "https://github.com/pygame/pygame/releases", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-005", claim: "Official pygame/pygame releases page lists versioned Pygame releases.", source_url: "https://github.com/pygame/pygame/releases", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-006", claim: "Official pyglet site describes pyglet as a cross-platform windowing and multimedia library for Python.", source_url: "https://pyglet.org/", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official Pygame releases."
  - "The relationship and migration path between Pygame and the Pygame Community Edition fork were not pinned here."
spec:
  package_ecosystem: "pypi"
  package_name: "pygame"
  install_command: "pip install pygame"
  module_formats: ["wheel", "sdist"]
  typescript_types: "none"
---

# Pygame

## Overview
Pygame is a Python library for writing multimedia applications and 2D games on SDL. It provides window and surface drawing, sprite and rect helpers, sound and mixer support, fonts, event input, and collision utilities around a simple game loop.

## When to use
- 2D desktop games, game-jam prototypes, and multimedia experiments written in Python.
- Teaching and hobby projects that want a gentle on-ramp to game-loop programming.

## When to avoid
- 3D games, editor-driven workflows, or mobile/console deployment as primary targets.
- Browser games, where Phaser or another web engine deploys naturally.

## Installation and setup
```bash
pip install pygame
```

## Configuration and usage
A minimal Pygame loop:

```python
import pygame
pygame.init()
screen = pygame.display.set_mode((640, 480))
clock = pygame.time.Clock()
running = True
while running:
    for event in pygame.event.get():
        if event.type == pygame.QUIT:
            running = False
    screen.fill((20, 20, 40))
    pygame.display.flip()
    clock.tick(60)

pygame.quit()
```

## Limitations and trade-offs
- No visual editor, scene system, or asset pipeline is bundled; everything is code and conventions you choose.
- Python performance requires careful sprite counts and avoiding per-frame allocations.
- Packaging executable games for each OS is extra work beyond `pip install`.

## Security and trust
- Run only trusted Python code and assets; Pygame has full local user privileges.
- Keep pygame patched and comply with LGPL-2.1-or-later terms when distributing builds.
- License claims are evidenced by ev-001 and product claims by ev-002.

## Version notes
- Pygame versions semantically; SDL2-based 2.x releases are the current line.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Pygame is distributed under the LGPL-2.1-or-later license in the pygame/pygame repository on GitHub. | https://github.com/pygame/pygame/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Pygame documentation describes installation, surfaces, sprites, sound, input, and the game loop. | https://www.pygame.org/docs | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Pygame releases. The relationship and migration path between Pygame and the Pygame Community Edition fork were not pinned here.
