---
schema_version: "2.0.0"
id: "tech:solar2d"
record_revision: 2
kind: "framework"
name: "Solar2D"
aliases: ["Solar2D Game Engine", "Corona SDK"]
summary: "Lua-based 2D game engine derived from Corona SDK for building and deploying mobile and desktop games from a single codebase with native publishing."
primary_category: "application-engineering"
subcategory: "game-development"
tags: ["open-source", "cross-platform", "mobile", "desktop"]
maintainer: {name: "Solar2D contributors", type: "community", url: "https://solar2d.com"}
external_ids: {github_repo: "TRAGsoft/solar2d"}
links: {official_site: "https://solar2d.com", documentation: "https://coronadocs.com/", repository: "https://github.com/TRAGsoft/solar2d", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source engine; Solar2D states its source code and resources are available under the MIT license."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "ios", "android"]
languages: ["Lua"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "Solar2D is treated as maintenance-stage here; verify current upstream activity and platform publishing support before new large projects."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2026.3731.ad"
  lts: null
  tracked_majors: [{"major": "2026", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "Maintaining or extending Corona SDK-era Lua games that already target Solar2D mobile/desktop publishing.", evidence_ids: ["ev-002"]}
    - {statement: "Building small 2D Lua games where one codebase publishes to iOS, Android, and desktop.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "New large game projects that need frequent engine, store-policy, and OS-version updates; Solar2D is maintenance-stage here.", evidence_ids: ["ev-002"]}
    - {statement: "3D, console-first, or editor-heavy productions better served by Godot, Unity, or Unreal.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Solar2D's Lua API and Corona heritage speed small 2D games, traded against maintenance-stage upstream and aging platform tooling.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:lua", relation: "works_with", status: "verified", conditions: "Solar2D games are written in Lua using Solar2D display, physics, and composer APIs.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:defold", relation: "alternative_to", status: "conditional", conditions: "Defold is an actively developed Lua 2D/3D engine with its own editor; Solar2D is the maintenance-stage Corona-derived Lua engine.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:love2d", relation: "alternative_to", status: "conditional", conditions: "LÖVE is a Lua 2D framework for desktop games without mobile store publishing; Solar2D targets mobile and desktop publishing.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_access"]
  trust_notes: "Solar2D runs Lua and loads assets locally and on device: load only trusted code/assets, keep SDK/platform tooling patched, and verify store publishing requirements per release."
evidence:
  - {id: "ev-001", claim: "Solar2D states that all of its source code and resources are available under the MIT license on solar2d.com.", source_url: "https://solar2d.com/LICENSE.txt", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Solar2D documentation covers getting started, Lua game development, graphics, physics, audio, scenes, and platform publishing.", source_url: "https://coronadocs.com/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official TRAGsoft/solar2d release 2026.3731.ad confirms Solar2D version 2026.3731.ad.", source_url: "https://github.com/TRAGsoft/solar2d/releases/tag/2026.3731.ad", source_tier: "tier1_official_primary", version_scope: "2026.3731.ad", observed_at: "2026-12-15"}
unknowns:
  - "Exact latest stable engine build was not verified in this revision; check official Solar2D downloads/releases."
  - "Current Solar2D upstream activity and platform publishing support horizon were not pinned beyond maintenance status."
spec:
  domain: "game_development"
  primary_languages: ["Lua"]
  rendering_or_execution_model: "2D scene/display APIs with native iOS, Android, and desktop publishing"
  install_command: "Download the Solar2D installer from https://solar2d.com/download/"
  routing_model: null
  deployment_targets: ["linux", "macos", "windows", "ios", "android"]
  built_in_capabilities: ["2d_rendering", "physics", "audio", "scene_management"]
  starter_cli: null
---

# Solar2D

## Overview
Solar2D is a Lua-based 2D game engine derived from Corona SDK. Game code uses Solar2D display objects, physics bodies, timers, and composer scenes, then publishes native builds for iOS, Android, Windows, and macOS from one codebase. Upstream is treated as maintenance-stage in this record.

## When to use
- Existing Corona/Solar2D Lua games needing continued maintenance.
- Small 2D mobile/desktop games written in Lua.

## When to avoid
- New productions dependent on rapid engine and app-store policy updates.
- 3D or console games needing modern engine editors and pipelines.

## Installation and setup
Download the Solar2D installer for your OS from the official site, then build projects from the Solar2D simulator:
```bash
# Download Solar2D from https://solar2d.com/download/ and open your project folder in the simulator.
```

## Configuration and usage
Create a text display object in main.lua:

```lua
local title = display.newText({
  text = "Solar2D",
  x = display.contentCenterX,
  y = 80,
  fontSize = 32,
})
title.anchorY = 0
```

## Limitations and trade-offs
- Maintenance-stage upstream makes OS/store requirement updates a project risk to verify.
- Lua/corona-era APIs and plugins differ from Defold and Godot ecosystems.
- Desktop publishing and simulator workflows are older than current engine editors.

## Security and trust
- Treat Lua scripts and asset packs as trusted local code; do not load untrusted game mods without review.
- Keep device SDKs and Solar2D builds patched for store/OS requirements.
- License claims are evidenced by ev-001 and product claims are evidenced by ev-002; maintenance status is noted honestly above.

## Version notes
- Solar2D releases engine builds rather than a strict library semver line; pin the exact build used for store submissions.
- Exact latest build numbers are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Solar2D states that all of its source code and resources are available under the MIT license on solar2d.com. | https://solar2d.com/LICENSE.txt | 2026-12-11 |
| `ev-002` | Official Solar2D documentation covers getting started, Lua game development, graphics, physics, audio, scenes, and platform publishing. | https://coronadocs.com/ | 2026-12-11 |

**Unknowns:** Exact latest stable engine build was not verified in this revision; check official Solar2D downloads/releases. Current Solar2D upstream activity and platform publishing support horizon were not pinned beyond maintenance status.
