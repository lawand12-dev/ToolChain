---
schema_version: "2.0.0"
id: "tech:godot"
record_revision: 2
kind: "framework"
name: "Godot Engine"
aliases: ["Godot"]
summary: "Free open-source game engine with a built-in editor and GDScript/C#/C++ support for creating 2D and 3D games exported to desktop, mobile, and web."
primary_category: "application-engineering"
subcategory: "desktop-frameworks"
tags: ["open-source", "cross-platform", "desktop", "mobile", "webassembly"]
maintainer: {name: "Godot contributors", type: "community", url: "https://godotengine.org"}
external_ids: {github_repo: "godotengine/godot", context7_id: "/godotengine/godot"}
links: {official_site: "https://godotengine.org", documentation: "https://docs.godotengine.org/en/stable/getting_started/introduction_to_godot.html", repository: "https://github.com/godotengine/godot", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source engine."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "ios", "android"]
languages: ["GDScript", "C++", "C#"]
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
  latest_stable: "4.8-stable"
  lts: null
  tracked_majors: [{"major": "4", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You build 2D/3D games and want a complete editor, scene system, and export pipeline in one free engine.", evidence_ids: ["ev-002"]}
    - {statement: "You prefer GDScript or C# with a node/scene architecture and no per-seat fees.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need the largest asset-store/middleware ecosystem or console vendor integrations of commercial engines.", evidence_ids: ["ev-002"]}
    - {statement: "Your project is a desktop productivity app, not a game/interactive experience.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Godot is fully free with source available, but its ecosystem and platform-certification tooling trail commercial engines.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:cpp", relation: "works_with", status: "verified", conditions: "Godot engine core is C++; games can extend it via C++ modules/GDExtension.", evidence_ids: ["ev-002"]}
  - target_id: "tech:blender"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Godot imports 3D scenes authored in Blender."
    status: "verified"
    evidence_ids: ["ev-004"]
  - target_id: "tech:unity"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are game engines; Godot is open source with GDScript while Unity ships a commercial editor and C# runtime."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Godot projects run native code from scenes/scripts: only open trusted projects, audit addons, and keep exported builds patched."
evidence:
  - {id: "ev-001", claim: "Godot Engine is distributed under the MIT License in the godotengine/godot repository on GitHub.", source_url: "https://github.com/godotengine/godot/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Godot documentation introduces the editor, scenes/nodes, GDScript, and exporting projects.", source_url: "https://docs.godotengine.org/en/stable/getting_started/introduction_to_godot.html", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official godotengine/godot release 4.8-stable confirms latest stable version 4.8-stable published 2026-12-10.", source_url: "https://github.com/godotengine/godot/releases/tag/4.8-stable", source_tier: "tier1_official_primary", version_scope: "4.8", observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official Godot documentation describes importing 3D scenes authored in Blender.", source_url: "https://docs.godotengine.org/en/stable/tutorials/assets_pipeline/importing_3d_scenes/index.html", source_tier: "tier1_official_primary", version_scope: "4.x", observed_at: "2026-12-15"}
  - {id: "ev-005", claim: "Official Unity site describes Unity as a real-time 3D engine for games and interactive experiences.", source_url: "https://unity.com/products/unity-engine", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
unknowns:
  - "Exact export-template/platform support per release was not pinned in this revision."
spec:
  domain: "game_engine"
  primary_languages: ["GDScript", "C++", "C#"]
  rendering_or_execution_model: "Node/scene graph runtime with built-in 2D/3D renderer and editor; exported builds per platform"
  install_command: "brew install --cask godot"
  routing_model: "scene_tree"
  deployment_targets: ["linux", "macos", "windows", "ios", "android", "web"]
  built_in_capabilities: ["scene_system", "gdscript", "animation", "physics", "export_templates"]
  starter_cli: "godot"
---

# Godot Engine

## Overview
Godot Engine is a free, open-source, cross-platform game engine with a built-in editor. Projects are built from scenes and nodes scripted in GDScript (or via C#/C++), and exported to desktop, mobile, web (WebAssembly), and console targets where supported.

## When to use
- 2D/3D games and interactive apps with a complete free engine.
- Teams wanting editor + runtime + export in one MIT-licensed tool.

## When to avoid
- Non-game desktop productivity apps.
- Projects depending on commercial-engine asset ecosystems.

## Installation and setup
Install the Godot editor (macOS/Homebrew example; or download the editor build for your OS):

```bash
brew install --cask godot
```

## Configuration and usage
GDScript on a node:

```gdscript
extends Node

func _ready() -> void:
	print("Hello from Godot")
```

## Limitations and trade-offs
- Godot is fully free with source available, but its ecosystem and platform-certification tooling trail commercial engines.
- Console export and certification paths are more limited than commercial engines.
- Large-codebase tooling and asset ecosystem are smaller.

## Security and trust
- Godot projects run native code from scenes/scripts: only open trusted projects, audit addons, and keep exported builds patched.
- Only open trusted Godot projects (scripts run with your privileges) and audit third-party addons.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Godot releases stable minors with patch updates; follow migration notes between majors.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Godot Engine is distributed under the MIT License in the godotengine/godot repository on GitHub. | https://github.com/godotengine/godot/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Godot documentation introduces the editor, scenes/nodes, GDScript, and exporting projects. | https://docs.godotengine.org/en/stable/getting_started/introduction_to_godot.html | 2026-12-11 |

**Unknowns:** Exact export-template/platform support per release was not pinned in this revision.
