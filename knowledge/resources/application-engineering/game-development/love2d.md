---
schema_version: "2.0.0"
id: "tech:love2d"
record_revision: 2
kind: "framework"
name: "LÖVE"
aliases: ["LOVE", "LÖVE 2D"]
summary: "Free 2D game framework for Lua providing graphics, physics, audio, input, and window management for desktop games and experiments."
primary_category: "application-engineering"
subcategory: "game-development"
tags: ["open-source", "desktop", "cross-platform", "frontend"]
maintainer: {name: "LÖVE contributors", type: "community", url: "https://love2d.org"}
external_ids: {github_repo: "love2d/love"}
links: {official_site: "https://love2d.org", documentation: "https://love2d.org/wiki/Main_Page", repository: "https://github.com/love2d/love", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "Zlib"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "zlib-licensed open-source framework."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["Lua"]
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
  latest_stable: "11.5"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2020-01-12"
    - major: '11'
      status: current
      released_at: "2020-01-12"
fit:
  use_when:
    - {statement: "You are making a 2D desktop game or interactive experiment in Lua and want graphics, physics, audio, and input bundled.", evidence_ids: ["ev-002"]}
    - {statement: "You prefer small code-first games distributed as a .love archive or standalone executable.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need 3D rendering, a visual editor, or mobile/console export as the primary pipeline.", evidence_ids: ["ev-002"]}
    - {statement: "Your game must run in the browser without a plugin or native wrapper.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "LÖVE is tiny and joyful for 2D code-first games, but tooling and libraries are community-scale.", evidence_ids: ["ev-002"]}
    - {statement: "Lua's ecosystem and LÖVE's desktop focus limit hiring pools and platform reach versus Unity/Godot.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:phaser", relation: "alternative_to", status: "conditional", conditions: "Phaser builds 2D browser games in JavaScript; LÖVE builds 2D desktop games in Lua.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:godot", relation: "alternative_to", status: "conditional", conditions: "Godot is an editor-driven 2D/3D engine; LÖVE is a code-first Lua 2D framework without an editor.", evidence_ids: ["ev-002"]}
  - target_id: "tech:lua"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "LÖVE games are written in Lua per the official site."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_access"]
  trust_notes: "LÖVE games are Lua code archives; only run trusted .love files and keep the framework patched."
evidence:
  - {id: "ev-001", claim: "LÖVE is distributed under the zlib license in the love2d/love repository on GitHub.", source_url: "https://github.com/love2d/love/blob/HEAD/license.txt", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official LÖVE wiki documentation describes love.load, love.update, love.draw, graphics, physics, audio, and input APIs.", source_url: "https://love2d.org/wiki/Main_Page", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official love2d/love release 11.5 confirms latest stable version 11.5.", source_url: "https://github.com/love2d/love/releases/tag/11.5", source_tier: "tier1_official_primary", version_scope: "11.5", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official love2d/love releases page publishes the 11.x release history used for tracked majors."
    source_url: "https://github.com/love2d/love/releases"
    source_tier: "tier1_official_primary"
    version_scope: "11.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official LÖVE site says LÖVE is a framework you can use to make 2D games in Lua."
    source_url: "https://love2d.org/"
    source_tier: "tier1_official_primary"
    version_scope: "11.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official LÖVE releases."
  - "Mobile and web port efforts and their maintenance status were not pinned in this revision."
spec:
  domain: "game_development"
  primary_languages: ["Lua"]
  rendering_or_execution_model: "2D game loop (love.load/update/draw) with OpenGL rendering"
  install_command: "Install LÖVE from love2d.org or your OS package manager (e.g. brew install love)"
  routing_model: null
  deployment_targets: ["linux", "macos", "windows"]
  built_in_capabilities: ["2d_graphics", "box2d_physics", "audio", "input", "windowing"]
---

# LÖVE

## Overview
LÖVE is a free 2D game framework for Lua. Games define callbacks for loading, updating, and drawing, and LÖVE supplies window management, OpenGL-backed 2D graphics, Box2D physics, audio, image and font assets, and keyboard, mouse, and gamepad input.

## When to use
- Small 2D desktop games, game-jam entries, and interactive experiments written in Lua.
- Developers who prefer a tiny code-first framework over an editor-driven engine.

## When to avoid
- 3D games, editor-heavy production pipelines, or console/mobile-first releases.
- Browser-native games that must deploy as plain web pages.

## Installation and setup
Install LÖVE from love2d.org or your OS package manager, for example:

```bash
brew install love
```

## Configuration and usage
A minimal LÖVE game in `main.lua` (run its folder with `love`):

```lua
local player = { x = 100, y = 100, speed = 120 }
function love.load() love.window.setTitle("Hello LÖVE") end
function love.update(dt)
    if love.keyboard.isDown("right") then player.x = player.x + player.speed * dt end
end
function love.draw() love.graphics.rectangle("fill", player.x, player.y, 40, 40) end
```

## Limitations and trade-offs
- Desktop-first scope: mobile and web support rely on community ports with varying maturity.
- No bundled editor, animation tooling, or level pipeline beyond community libraries.
- Lua performance is fine for 2D, but very large simulations need profiling discipline.

## Security and trust
- Treat `.love` archives as executable programs; only run files from trusted authors.
- Keep the LÖVE runtime patched, especially when distributing games to players.
- License claims are evidenced by ev-001 and product claims by ev-002.

## Version notes
- LÖVE versions in major.minor lines (for example 11.x); API breaks land in major releases.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | LÖVE is distributed under the zlib license in the love2d/love repository on GitHub. | https://github.com/love2d/love/blob/HEAD/license.txt | 2026-12-11 |
| `ev-002` | Official LÖVE wiki documentation describes love.load, love.update, love.draw, graphics, physics, audio, and input APIs. | https://love2d.org/wiki/Main_Page | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official LÖVE releases. Mobile and web port efforts and their maintenance status were not pinned in this revision.
