---
schema_version: "2.0.0"
id: "tech:haxeflixel"
record_revision: 2
kind: "framework"
name: "HaxeFlixel"
aliases: ["Flixel"]
summary: "Free cross-platform 2D game engine powered by Haxe and OpenFL, providing sprites, tilemaps, physics helpers, audio, and particle effects."
primary_category: "application-engineering"
subcategory: "game-development"
tags: ["open-source", "cross-platform", "desktop", "mobile"]
maintainer: {name: "HaxeFlixel contributors", type: "community", url: "https://haxeflixel.com"}
external_ids: {github_repo: "HaxeFlixel/flixel"}
links: {official_site: "https://haxeflixel.com", documentation: "https://haxeflixel.com/documentation/getting-started/", repository: "https://github.com/HaxeFlixel/flixel", changelog: "https://github.com/HaxeFlixel/flixel/blob/dev/CHANGELOG.md", pricing: null, security_advisories: null}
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
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: 6.0.0
  lts: null
  tracked_majors: [{"major": "6", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You build a 2D game in Haxe and want one codebase targeting desktop, mobile, and HTML5.", evidence_ids: ["ev-002"]}
    - {statement: "You need sprites, tilemaps, arcade physics helpers, sound, and particles without writing an engine.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need 3D rendering as the primary engine feature rather than 2D gameplay.", evidence_ids: ["ev-002"]}
    - {statement: "You prefer a visual editor and asset marketplace over a code-first Haxe workflow.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "HaxeFlixel reuses Flash-era 2D concepts across modern targets, traded against a smaller Haxe community.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:phaser", relation: "alternative_to", status: "conditional", conditions: "Phaser is a JavaScript/TypeScript 2D browser game framework; HaxeFlixel is a Haxe 2D engine targeting native and HTML5 platforms.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:godot", relation: "alternative_to", status: "conditional", conditions: "Godot is a general game engine with a visual editor; HaxeFlixel is a code-first 2D engine built on Haxe and OpenFL.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:unity", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "HaxeFlixel and Unity are both game engines; HaxeFlixel is a code-first 2D Haxe engine while Unity ships a visual editor.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_access"]
  trust_notes: "HaxeFlixel compiles Haxe to native or web targets: build only trusted Haxe code and assets, pin haxelib versions, and keep OpenFL and Lime patched."
evidence:
  - {id: "ev-001", claim: "HaxeFlixel is distributed under the MIT License in the HaxeFlixel/flixel repository on GitHub.", source_url: "https://github.com/HaxeFlixel/flixel/blob/dev/LICENSE.md", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official HaxeFlixel repository describes a free, cross-platform 2D game engine powered by Haxe and OpenFL with getting-started documentation.", source_url: "https://github.com/HaxeFlixel/flixel", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official HaxeFlixel/flixel release 6.0.0 publishes HaxeFlixel 6.0.0."
    source_url: "https://github.com/HaxeFlixel/flixel/releases/tag/6.0.0"
    source_tier: "tier1_official_primary"
    version_scope: "6.0.0"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check official HaxeFlixel releases."
  - "Current supported Haxe and OpenFL version ranges were not pinned in this revision."
spec:
  domain: "game_development"
  primary_languages: ["Haxe"]
  rendering_or_execution_model: "2D game engine on OpenFL/Lime compiling Haxe to native, HTML5, and mobile targets"
  install_command: "haxelib install flixel"
  routing_model: null
  deployment_targets: ["linux", "macos", "windows", "browser", "ios", "android"]
  built_in_capabilities: ["sprites", "tilemaps", "physics_helpers", "audio", "particles", "camera"]
  starter_cli: "lime test <target>"
---

# HaxeFlixel

## Overview
HaxeFlixel is a free, cross-platform 2D game engine powered by Haxe and OpenFL. It began as a Haxe port of the ActionScript 3 Flixel library and now provides sprites, tilemaps, a state and camera system, physics helpers, sound, and particle effects for desktop, mobile, and HTML5 games.

Game code is Haxe: you extend FlxState classes, add game objects, and override update and draw behaviour through the engine.

## When to use
- You build a 2D game in Haxe and want one codebase targeting desktop, mobile, and HTML5.
- You need sprites, tilemaps, arcade physics helpers, sound, and particles without writing an engine.

## When to avoid
- You need 3D rendering as the primary engine feature rather than 2D gameplay.
- You prefer a visual editor and asset marketplace over a code-first Haxe workflow.

## Installation and setup
Install the engine with haxelib, then build for a target with Lime:

```bash
haxelib install flixel
lime test html5
```

## Configuration and usage
A minimal HaxeFlixel state:

```haxe
package;
import flixel.FlxState;
import flixel.text.FlxText;
class PlayState extends FlxState {
    override public function create():Void {
        super.create();
        add(new FlxText(0, 0, 0, "Hello HaxeFlixel"));
    }
}
```

## Limitations and trade-offs
- Haxe and OpenFL expertise is the entry cost; documentation depth varies by subsystem.
- Visual tooling is code-first, unlike editor-driven engines.

## Security and trust
- HaxeFlixel compiles Haxe to native or web targets: build only trusted Haxe code and assets, pin haxelib versions, and keep OpenFL and Lime patched.
- Treat downloaded demos, extensions, and assets as untrusted code and review them before running.
- License claims are evidenced by ev-001 and product claims are evidenced by ev-002.

## Version notes
- HaxeFlixel versions semantically and tracks OpenFL, Lime, and Haxe releases; pin haxelib versions together.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | HaxeFlixel is distributed under the MIT License in the HaxeFlixel/flixel repository on GitHub. | https://github.com/HaxeFlixel/flixel/blob/dev/LICENSE.md | 2026-12-11 |
| `ev-002` | The official HaxeFlixel repository describes a free, cross-platform 2D game engine powered by Haxe and OpenFL with getting-started documentation. | https://github.com/HaxeFlixel/flixel | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check official HaxeFlixel releases. Current supported Haxe and OpenFL version ranges were not pinned in this revision.
