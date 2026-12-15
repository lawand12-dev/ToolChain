---
schema_version: "2.0.0"
id: "tech:heaps"
record_revision: 2
kind: "framework"
name: "Heaps (Haxe game engine)"
aliases: ["Heaps", "Heaps.io"]
summary: "Cross-platform Haxe game engine using OpenGL rendering for fast 2D and 3D games on desktop, mobile, web, and console targets."
primary_category: "application-engineering"
subcategory: "game-development"
tags: ["open-source", "cross-platform", "desktop", "frontend"]
maintainer: {name: "Nicolas Cannasse", type: "individual", url: "https://heaps.io"}
external_ids: {github_repo: "heapsio/heaps"}
links: {official_site: "https://heaps.io", documentation: "https://heaps.io/documentation/", repository: "https://github.com/heapsio/heaps", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "browser", "ios", "android"]
languages: ["Haxe"]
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
  latest_stable: "2.1.1"
  lts: null
  tracked_majors:
    - major: '1'
      status: unknown
      released_at: "2017-09-18"
    - major: '2'
      status: current
      released_at: "2024-01-01"
fit:
  use_when:
    - {statement: "You write Haxe games and want a fast OpenGL engine for 2D or 3D across desktop, web, and mobile.", evidence_ids: ["ev-002"]}
    - {statement: "You want h2d scene objects plus lower-level h3d rendering without an editor-centric workflow.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a visual editor, asset store, and team pipeline rather than a code-first engine.", evidence_ids: ["ev-002"]}
    - {statement: "Your team works only in JavaScript or TypeScript and does not want the Haxe toolchain.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Heaps is fast and portable from Haxe, traded against a small community and hand-built tooling.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:threejs", relation: "alternative_to", status: "conditional", conditions: "Three.js is a JavaScript/WebGL 3D library for the browser; Heaps is a Haxe OpenGL engine targeting desktop, web, and other platforms.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:godot", relation: "alternative_to", status: "conditional", conditions: "Godot bundles a visual editor and scene workflow; Heaps is a code-first Haxe engine with h2d and h3d rendering APIs.", evidence_ids: ["ev-002"]}
  - target_id: "tech:vscode"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Heaps sample projects generate Visual Studio Code project files when compiled with haxe gen.hxml."
    status: "conditional"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_access"]
  trust_notes: "Heaps runs compiled Haxe game code locally or in the browser: build only trusted code and assets, pin haxelib versions, and review native extensions before use."
evidence:
  - {id: "ev-001", claim: "Heaps is distributed under the MIT License in the heapsio/heaps repository on GitHub, copyright Nicolas Cannasse.", source_url: "https://github.com/heapsio/heaps/blob/master/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Heaps documentation describes a cross-platform Haxe game engine with OpenGL rendering, h2d 2D objects, and h3d 3D APIs.", source_url: "https://heaps.io/documentation/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official heapsio/heaps release 2.1.1 publishes version 2.1.1.", source_url: "https://github.com/heapsio/heaps/releases/tag/2.1.1", source_tier: "tier1_official_primary", version_scope: "2.1.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official heapsio/heaps releases page publishes the Heaps release history used for tracked majors."
    source_url: "https://github.com/heapsio/heaps/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Heaps README states project files for Visual Studio Code are generated for the samples."
    source_url: "https://github.com/heapsio/heaps/blob/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check official Heaps releases."
  - "Per-target platform and Haxe version support was not pinned in this revision."
spec:
  domain: "game_development"
  primary_languages: ["Haxe"]
  rendering_or_execution_model: "OpenGL-based engine with h2d 2D scene objects and h3d 3D rendering, compiled from Haxe"
  install_command: "haxelib install heaps"
  routing_model: null
  deployment_targets: ["linux", "macos", "windows", "browser", "ios", "android"]
  built_in_capabilities: ["scene_graph_2d", "rendering_3d", "input", "audio", "particles", "shaders"]
  starter_cli: null
---

# Heaps (Haxe game engine)

## Overview
Heaps is a cross-platform game engine written in Haxe with OpenGL rendering. Its h2d package provides 2D scene objects such as bitmaps, text, tiles, and particles, while h3d provides lower-level 3D rendering, models, lights, and shaders for games targeting desktop, mobile, web, and consoles.


## When to use
- You write Haxe games and want a fast OpenGL engine for 2D or 3D across desktop, web, and mobile.
- You want h2d scene objects plus lower-level h3d rendering without an editor-centric workflow.

## When to avoid
- You need a visual editor, asset store, and team pipeline rather than a code-first engine.
- Your team works only in JavaScript or TypeScript and does not want the Haxe toolchain.

## Installation and setup
Install Heaps with haxelib, then follow the official documentation to scaffold and run an app for your target:

```bash
haxelib install heaps
```

Follow the Heaps documentation for project scaffolding and your chosen target output.

## Configuration and usage
A minimal Heaps application that draws text into an h2d scene:

```haxe
class Main extends hxd.App {
    override function init() {
        var scene = new h2d.Scene();
        scene.setFixedSize(800, 600);
        var text = new h2d.Text(hxd.res.DefaultFont.get(), scene);
        text.text = "Hello Heaps";
    }
    static function main() {
        new Main();
    }
}
```

## Limitations and trade-offs
- Code-first workflow: editors, animation tools, and asset pipelines are separate projects.

## Security and trust
- Heaps runs compiled Haxe game code locally or in the browser: build only trusted code and assets, pin haxelib versions, and review native extensions before use.
- License claims are evidenced by ev-001 and product claims are evidenced by ev-002.

## Version notes
- Heaps versions with Haxe and its rendering targets; pin haxelib versions and test each platform build per upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Heaps is distributed under the MIT License in the heapsio/heaps repository on GitHub, copyright Nicolas Cannasse. | https://github.com/heapsio/heaps/blob/master/LICENSE | 2026-12-11 |
| `ev-002` | Official Heaps documentation describes a cross-platform Haxe game engine with OpenGL rendering, h2d 2D objects, and h3d 3D APIs. | https://heaps.io/documentation/ | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check official Heaps releases. Per-target platform and Haxe version support was not pinned in this revision.
