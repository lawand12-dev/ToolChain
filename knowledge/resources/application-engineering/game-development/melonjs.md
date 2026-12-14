---
schema_version: "2.0.0"
id: "tech:melonjs"
record_revision: 1
kind: "framework"
name: "MelonJS"
aliases: ["melonJS"]
summary: "HTML5 game framework for browser games with entities, sprites, tilemaps, physics, audio, and scene management, built as maintenance-era vanilla JavaScript."
primary_category: "application-engineering"
subcategory: "game-development"
tags: ["open-source", "javascript", "frontend", "cross-platform"]
maintainer: {name: "MelonJS contributors", type: "community", url: "https://github.com/melonjs/melonJS"}
external_ids: {npm_package: "melonjs", purl: "pkg:npm/melonjs", github_repo: "melonjs/melonJS"}
links: {official_site: "https://melonjs.org", documentation: null, repository: "https://github.com/melonjs/melonJS", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source HTML5 game framework."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["browser"]
languages: ["JavaScript", "TypeScript"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "MelonJS is recorded in maintenance-era state for this revision; verify current release activity before starting new long-lived game projects."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "20.19.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2014-05-29'
    - major: '1'
      status: eol
      released_at: '2014-05-29'
      snapshot_path: "knowledge/versions/tech-melonjs/1.md"
      migration_url: "https://api.github.com/repos/melonjs/melonJS/releases?per_page=100&page=1"
    - major: '2'
      status: eol
      released_at: '2014-11-18'
      snapshot_path: "knowledge/versions/tech-melonjs/2.md"
      migration_url: "https://api.github.com/repos/melonjs/melonJS/releases?per_page=100&page=1"
    - major: '3'
      status: eol
      released_at: '2015-11-03'
      snapshot_path: "knowledge/versions/tech-melonjs/3.md"
      migration_url: "https://api.github.com/repos/melonjs/melonJS/releases?per_page=100&page=1"
    - major: '4'
      status: eol
      released_at: '2016-11-29'
      snapshot_path: "knowledge/versions/tech-melonjs/4.md"
      migration_url: "https://registry.npmjs.org/melonjs"
    - major: '5'
      status: eol
      released_at: '2017-12-01'
      snapshot_path: "knowledge/versions/tech-melonjs/5.md"
      migration_url: "https://api.github.com/repos/melonjs/melonJS/releases?per_page=100&page=1"
    - major: '6'
      status: eol
      released_at: '2018-08-13'
      snapshot_path: "knowledge/versions/tech-melonjs/6.md"
      migration_url: "https://api.github.com/repos/melonjs/melonJS/releases?per_page=100&page=1"
    - major: '7'
      status: eol
      released_at: '2019-03-26'
      snapshot_path: "knowledge/versions/tech-melonjs/7.md"
      migration_url: "https://registry.npmjs.org/melonjs"
    - major: '8'
      status: eol
      released_at: '2020-08-12'
      snapshot_path: "knowledge/versions/tech-melonjs/8.md"
      migration_url: "https://registry.npmjs.org/melonjs"
    - major: '9'
      status: eol
      released_at: '2021-09-24'
      snapshot_path: "knowledge/versions/tech-melonjs/9.md"
      migration_url: "https://registry.npmjs.org/melonjs"
    - major: '10'
      status: eol
      released_at: '2021-10-25'
      snapshot_path: "knowledge/versions/tech-melonjs/10.md"
      migration_url: "https://registry.npmjs.org/melonjs"
    - major: '11'
      status: eol
      released_at: '2022-06-23'
      snapshot_path: "knowledge/versions/tech-melonjs/11.md"
      migration_url: "https://registry.npmjs.org/melonjs"
    - major: '12'
      status: eol
      released_at: '2022-06-27'
      snapshot_path: "knowledge/versions/tech-melonjs/12.md"
      migration_url: "https://registry.npmjs.org/melonjs"
    - major: '13'
      status: eol
      released_at: '2022-07-18'
      snapshot_path: "knowledge/versions/tech-melonjs/13.md"
      migration_url: "https://registry.npmjs.org/melonjs"
    - major: '14'
      status: eol
      released_at: '2022-10-11'
      snapshot_path: "knowledge/versions/tech-melonjs/14.md"
      migration_url: "https://registry.npmjs.org/melonjs"
    - major: '15'
      status: eol
      released_at: '2023-03-18'
      snapshot_path: "knowledge/versions/tech-melonjs/15.md"
      migration_url: "https://registry.npmjs.org/melonjs"
    - major: '16'
      status: unknown
      released_at: '2024-02-03'
    - major: '17'
      status: unknown
      released_at: '2024-03-05'
    - major: '18'
      status: unknown
      released_at: '2026-03-10'
    - major: '19'
      status: unknown
      released_at: '2026-04-14'
    - major: '20'
      status: current
      released_at: '2026-08-21'
fit:
  use_when:
    - {statement: "You are building a 2D browser game in vanilla JavaScript/TypeScript and want entities, tilemaps, physics, and WebAudio in one framework.", evidence_ids: ["ev-002"]}
    - {statement: "Your prototype needs a lightweight HTML5 engine without a heavy editor or toolchain lock-in.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need 3D rendering depth, a visual editor pipeline, or a large current plugin ecosystem.", evidence_ids: ["ev-002"]}
    - {statement: "You require a framework with confirmed rapid ongoing releases for a multi-year production title.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "MelonJS is lightweight and dependency-free, traded against maintenance-era maturity and a smaller modern ecosystem.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:phaser", relation: "alternative_to", status: "conditional", conditions: "Phaser is a widely used HTML5 game framework; MelonJS is a lighter vanilla-JS alternative in maintenance-era state.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:pixijs", relation: "alternative_to", status: "conditional", conditions: "PixiJS is a WebGL renderer library; MelonJS additionally provides entities, physics, audio, and scene management.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["browser_storage"]
  trust_notes: "MelonJS runs in the browser: keep saves free of secrets, audit npm dependencies and game plugins, and pin the melonjs package version."
evidence:
  - {id: "ev-001", claim: "MelonJS is distributed under the MIT License in the melonjs/melonJS repository on GitHub.", source_url: "https://github.com/melonjs/melonJS", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official MelonJS material describes an open-source HTML5 game engine with sprite and entity systems, tilemaps, physics, WebGL and Canvas rendering, and WebAudio support.", source_url: "https://melonjs.org/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"npm registry confirms melonjs latest stable version 20.19.0 (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/melonjs","source_tier":"tier2_registry_advisory","version_scope":"20.19.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:melonjs: versions.tracked_majors (source: https://github.com/melonjs/melonJS/releases).'
    source_url: https://github.com/melonjs/melonJS/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/melonjs). npm time: major 4 last published 2017-06-15; major 7 first published 2019-03-26; zero publishes since || npm time: major 7 last publish…'
    source_url: https://registry.npmjs.org/melonjs
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://api.github.com/repos/melonjs/melonJS/releases?per_page=100&page=1). github releases melonjs/melonJS: major 0 last tag 0.9.11 published 2014-05-29; major 3 first tag…'
    source_url: https://api.github.com/repos/melonjs/melonJS/releases?per_page=100&page=1
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable melonjs patch version was not verified in this revision; check official MelonJS releases."
  - "Current release cadence was not pinned beyond the maintenance-era status recorded for this revision."
spec:
  domain: "html5_game_development"
  primary_languages: ["JavaScript", "TypeScript"]
  rendering_or_execution_model: "Browser game loop with Canvas, WebGL, or WebGPU rendering, entities, tilemaps, physics, and WebAudio"
  install_command: "npm install melonjs"
  routing_model: null
  deployment_targets: ["browser"]
  built_in_capabilities: ["entities", "sprites", "tilemaps", "physics", "audio", "scene_management", "input"]
  starter_cli: null
---

# MelonJS

## Overview
MelonJS is an HTML5 game framework for browser games.
It provides entities, sprites, cameras, and scene management.
Tilemap support works with Tiled workflows for level design.
Built-in physics, particles, tweens, and audio cover common game needs.
Rendering targets Canvas, WebGL, and newer GPU backends depending on version.

## When to use
- 2D browser games written in vanilla JavaScript or TypeScript.
- Prototypes wanting entities, tilemaps, and physics without an editor.
- Small games where a dependency-free engine keeps bundles lean.
- See the fit evidence IDs in the frontmatter for the documented basis.

## When to avoid
- 3D titles needing deep scene graphs, shaders, or editor tooling.
- Long-lived production games requiring proven rapid release cadence.
- Teams standardised on Phaser, PixiJS, or a native engine pipeline.
- Console or native store targets without a web wrapper plan.

## Installation and setup
Install MelonJS from npm:

```bash
npm install melonjs
```

## Configuration and usage
Boot a minimal game with a stage and scene:

```javascript
import * as me from "melonjs";

// Register a playable state, then switch to it once assets are loaded.
// Adapt boot calls to the template shipped with your pinned version.
me.state.set(me.state.PLAY, GameScreen);
me.loader.preload(assets, () => me.state.change(me.state.PLAY));
```

Register your scenes, preload atlases, and start the state machine from generated patterns.

## Limitations and trade-offs
- Maintenance-era maturity; verify activity before multi-year adoption.
- Ecosystem, examples, and hiring familiarity trail larger engines.
- Editor and asset pipelines are thinner than Unity or Phaser tooling.
- Large 3D ambitions exceed the framework's centre of gravity.

## Security and trust
- MelonJS executes in the browser with no server privileges by itself.
- Keep save data and local storage free of credentials and secrets.
- Pin `melonjs` and audit any community plugins before shipping.
- License claims are evidenced by ev-001; product claims by ev-002.

## Version notes
- MelonJS versions semantically across major engine generations.
- Renderer backends and APIs shift between majors; pin versions tightly.
- Exact latest-stable versions are not pinned where unverified; see Unknowns.
- Check migration notes before upgrading rendering pipelines.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | MelonJS is MIT-licensed in melonjs/melonJS. | https://github.com/melonjs/melonJS | 2026-12-11 |
| `ev-002` | MelonJS is an HTML5 game engine with entities, tilemaps, and physics. | https://melonjs.org/ | 2026-12-11 |

**Unknowns:** Exact latest stable melonjs patch version was not verified in this revision; check official MelonJS releases. Current release cadence was not pinned beyond the maintenance-era status recorded for this revision.
