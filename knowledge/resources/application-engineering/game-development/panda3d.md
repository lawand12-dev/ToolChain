---
schema_version: "2.0.0"
id: "tech:panda3d"
record_revision: 1
kind: "framework"
name: "Panda3D"
aliases: ["Panda3D Engine"]
summary: "Open-source 3D game and simulation engine written in C++ with a Python API, scene graph, collision, audio, and cross-platform rendering for games and visualization."
primary_category: "application-engineering"
subcategory: "game-development"
tags: ["open-source", "python", "cross-platform", "desktop"]
maintainer: {name: "Panda3D contributors", type: "community", url: "https://www.panda3d.org"}
external_ids: {pypi_package: "panda3d", purl: "pkg:pypi/panda3d", github_repo: "panda3d/panda3d"}
links: {official_site: "https://www.panda3d.org", documentation: "https://docs.panda3d.org/", repository: "https://github.com/panda3d/panda3d", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "BSD-3-Clause"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "BSD-3-Clause licensed open-source engine."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["Python", "C++"]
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
  latest_stable: "1.10.16"
  lts: null
  tracked_majors:
    - major: '1'
      status: current
      released_at: "2017-04-01"
fit:
  use_when:
    - {statement: "You are building a 3D desktop game, simulation, or visualization in Python with a native C++ scene-graph engine.", evidence_ids: ["ev-002"]}
    - {statement: "You need collision detection, actors, particles, and cross-platform deployment from one engine.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your target is a browser-only 2D game where a JavaScript framework deploys more simply.", evidence_ids: ["ev-002"]}
    - {statement: "You need a modern visual editor and asset-store workflow rather than a code-first engine.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Panda3D pairs Python ergonomics with a mature C++ core, traded against an older tooling ecosystem and smaller community.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:python", relation: "works_with", status: "verified", conditions: "Panda3D applications can be authored through its Python API on desktop platforms.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:threejs", relation: "alternative_to", status: "conditional", conditions: "Three.js renders 3D in the browser with JavaScript; Panda3D is a native engine with Python and C++ APIs.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["filesystem_access"]
  trust_notes: "Panda3D runs local Python/C++ and loads assets from disk: load only trusted models and scripts, keep panda3d patched, and audit native code paths."
evidence:
  - {id: "ev-001", claim: "Panda3D is distributed under the BSD-3-Clause license in the panda3d/panda3d repository on GitHub.", source_url: "https://github.com/panda3d/panda3d/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Panda3D documentation covers installation, the ShowBase application, scene graph, collision, lighting, and deployment.", source_url: "https://docs.panda3d.org/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms panda3d latest stable version 1.10.16 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/panda3d/json","source_tier":"tier2_registry_advisory","version_scope":"1.10.16","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:panda3d: versions.tracked_majors (source: https://pypi.org/pypi/panda3d/json).'
    source_url: https://pypi.org/pypi/panda3d/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check official Panda3D releases."
  - "Current Panda3D platform packaging specifics were not pinned here."
spec:
  domain: "game_development"
  primary_languages: ["Python", "C++"]
  rendering_or_execution_model: "C++ scene-graph engine with OpenGL rendering and Python bindings"
  install_command: "pip install panda3d"
  routing_model: null
  deployment_targets: ["linux", "macos", "windows"]
  built_in_capabilities: ["scene_graph", "collision_detection", "audio", "particles"]
  starter_cli: null
---

# Panda3D

## Overview
Panda3D is a free, open-source 3D game engine developed at Carnegie Mellon and maintained by its community. The core is C++ with a Python API: a ShowBase application owns the window, task manager, and scene graph, while Panda nodes, actors, collision solids, lights, and particles compose worlds.

It is used for desktop games, simulations, training software, and visualizations on Windows, macOS, and Linux.

## When to use
- 3D desktop games and simulations written mainly in Python.
- Educational and visualization projects needing a scene graph without a heavy editor.

## When to avoid
- Browser-first games better served by Three.js, Babylon.js, or Phaser.
- Teams expecting a contemporary visual editor and asset marketplace.

## Installation and setup
```bash
pip install panda3d
```

## Configuration and usage
Boot a minimal Panda3D application in Python:

```python
from direct.showbase.ShowBase import ShowBase

class Game(ShowBase):
    def __init__(self):
        super().__init__()
        model = loader.loadModel("models/environment")
        model.reparentTo(render)

Game().run()
```

## Limitations and trade-offs
- Code-first workflow: no modern visual editor, animator, or asset store is bundled.
- Python-level scene manipulation needs care at very large node counts.
- Smaller community and older samples than Unity or Godot ecosystems.

## Security and trust
- Load only trusted models, textures, and Python code; Panda3D runs with local user privileges.
- Keep panda3d and Python patched and validate assets loaded from untrusted sources.
- License claims are evidenced by ev-001 and product claims are evidenced by ev-002.

## Version notes
- Panda3D releases versioned engine builds with Python bindings; pin the pip package and test asset pipelines per upgrade.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Panda3D is distributed under the BSD-3-Clause license in the panda3d/panda3d repository on GitHub. | https://github.com/panda3d/panda3d/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Panda3D documentation covers installation, the ShowBase application, scene graph, collision, lighting, and deployment. | https://docs.panda3d.org/ | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check official Panda3D releases. Current Panda3D platform packaging specifics were not pinned here.
