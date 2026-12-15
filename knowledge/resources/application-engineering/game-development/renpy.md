---
schema_version: "2.0.0"
id: "tech:renpy"
record_revision: 2
kind: "framework"
name: "Ren'Py"
aliases: ["RenPy"]
summary: "Open-source visual novel engine and scripting language for creating narrative games with branching dialogue, choices, and multimedia scenes."
primary_category: "application-engineering"
subcategory: "game-development"
tags: ["open-source", "cross-platform", "python", "frontend"]
maintainer: {name: "Ren'Py Contributors", type: "community", url: "https://www.renpy.org"}
external_ids: {github_repo: "renpy/renpy"}
links: {official_site: "https://www.renpy.org", documentation: "https://www.renpy.org/doc/html/", repository: "https://github.com/renpy/renpy", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "LGPL-2.1-or-later"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "LGPL-licensed open-source engine; distribution terms for games are covered by the Ren'Py licence."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "android"]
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
  latest_stable: "8.6.2.26112614"
  lts: null
  tracked_majors:
    - major: '7'
      status: unknown
      released_at: "2022-06-27"
    - major: '8'
      status: current
      released_at: "2022-06-27"
fit:
  use_when:
    - {statement: "You are building a visual novel or narrative game with branching dialogue, character sprites, backgrounds, music, and choices.", evidence_ids: ["ev-002"]}
    - {statement: "Writers should author story flow in a readable script language while Python extensions handle custom logic.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your game needs free-form 2D/3D gameplay, physics simulation, or real-time action rather than narrative scenes.", evidence_ids: ["ev-002"]}
    - {statement: "You need a general-purpose game engine with editors, asset stores, and console pipelines as the primary target.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Ren'Py is purpose-built for visual novels and iterates story content fast, but it is not a general gameplay engine.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:python", relation: "works_with", status: "conditional", conditions: "Ren'Py is built on Python and its scripts can call Python code for custom logic.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:godot", relation: "alternative_to", status: "conditional", conditions: "Godot is a general-purpose game engine; Ren'Py specializes in visual novels and narrative scripting.", evidence_ids: ["ev-002"]}
  - target_id: "tech:unity"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Ren'Py specializes in visual novels with narrative scripting while Unity is a general-purpose game engine; both create games."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["persistent_storage", "filesystem_access"]
  trust_notes: "Ren'Py games execute bundled Python/script code locally: only run trusted games, review bundled extensions, and keep the SDK patched."
evidence:
  - {id: "ev-001", claim: "Ren'Py is distributed under the GNU Lesser General Public License in the renpy/renpy repository on GitHub.", source_url: "https://github.com/renpy/renpy", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Ren'Py documentation covers the scripting language, scenes and images, dialogue and menus, screens, saves, and building distributions.", source_url: "https://www.renpy.org/doc/html/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official renpy/renpy release 8.6.2.26112614 confirms version 8.6.2.26112614 in this record.", source_url: "https://github.com/renpy/renpy/releases/tag/8.6.2.26112614", source_tier: "tier1_official_primary", version_scope: "8.6.2.26112614", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official renpy/renpy releases page publishes the Ren'Py release history used for tracked majors."
    source_url: "https://github.com/renpy/renpy/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Unity site describes Unity as a real-time 3D engine for games and interactive experiences."
    source_url: "https://unity.com/products/unity-engine"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable Ren'Py version was not verified in this revision; check the official Ren'Py releases."
  - "Web export support and limitations per release were not pinned in this revision."
spec:
  domain: "visual_novel"
  primary_languages: ["Python"]
  rendering_or_execution_model: "Visual novel runtime rendering character sprites, backgrounds, dialogue, menus, and screens from Ren'Py script"
  install_command: "Download the Ren'Py SDK from renpy.org and run the launcher"
  deployment_targets: ["linux", "macos", "windows", "android"]
  built_in_capabilities: ["scripting_language", "dialogue_and_menus", "screens_and_showing_images", "save_system"]
  starter_cli: null
---

# Ren'Py

## Overview
Ren'Py is an open-source visual novel engine and scripting language. Authors write branching stories as readable scripts that show backgrounds and character sprites, advance dialogue, present choices, and play music and transitions, with Python available for custom logic.

## When to use
- Visual novels, dating sims, narrative adventures, and interactive fiction with multimedia scenes.
- Writing-led teams that want fast iteration on dialogue and branching structure.

## When to avoid
- Action, platformer, simulation, or 3D games needing general gameplay systems.
- Browser-first games where a web engine/framework is the required target.

## Installation and setup
Download the Ren'Py SDK from renpy.org, run the launcher, and create a new project; no package-manager install is required. Launch a project from the command line with the SDK's Ren'Py executable:

```bash
/path/to/renpy/renpy.sh my-visual-novel lint
/path/to/renpy/renpy.sh my-visual-novel
```

## Configuration and usage
A minimal branching script in `game/script.rpy`:

```renpy
label start:
    scene bg room
    show eileen happy
    e "Hello, and welcome to Ren'Py."
    menu:
        "Ask about the engine":
            e "It is built for visual novels like this one."
        "Just play":
            e "Then let the story begin."
    return
```

## Limitations and trade-offs
- Purpose-built for narrative presentation; free-form gameplay needs another engine.
- Asset pipelines, animation, and engine tooling differ from general-purpose engines.
- Platform exports and store requirements vary per target and must be tested.

## Security and trust
- Ren'Py games execute bundled Python/script code locally: only run trusted games, review bundled extensions, and keep the SDK patched.
- Review third-party packages and assets before bundling them into a distributed game.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Ren'Py releases update the script runtime and distribution tooling together; pin an SDK version per project and run lint before builds.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Ren'Py is distributed under the GNU Lesser General Public License in the renpy/renpy repository on GitHub. | https://github.com/renpy/renpy | 2026-12-11 |
| `ev-002` | Official Ren'Py documentation covers the scripting language, scenes and images, dialogue and menus, screens, saves, and building distributions. | https://www.renpy.org/doc/html/ | 2026-12-11 |

**Unknowns:** Exact latest stable Ren'Py version was not verified in this revision; check the official Ren'Py releases. Web export support and limitations per release were not pinned in this revision.
