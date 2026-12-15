---
schema_version: "2.0.0"
id: "tech:excalibur"
record_revision: 2
kind: "library"
name: "Excalibur.js"
aliases: ["Excalibur"]
summary: "Free and open-source TypeScript 2D game engine for the web with scenes, actors, physics, graphics, audio, and input built in."
primary_category: "application-engineering"
subcategory: "game-development"
tags: ["open-source", "typescript", "javascript", "frontend"]
maintainer: {name: "Excalibur contributors", type: "community", url: "https://excaliburjs.com"}
external_ids: {npm_package: "excalibur", purl: "pkg:npm/excalibur", github_repo: "excaliburjs/Excalibur"}
links: {official_site: "https://excaliburjs.com", documentation: "https://excaliburjs.com/docs/", repository: "https://github.com/excaliburjs/Excalibur", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "BSD-2-Clause"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "BSD-2-Clause licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["browser"]
languages: ["TypeScript", "JavaScript"]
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
  latest_stable: "1.0.1"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2014-04-10"
    - major: '1'
      status: current
      released_at: "2026-11-08"
fit:
  use_when:
    - {statement: "You build a 2D browser game in TypeScript and want scenes, actors, physics, and graphics without boilerplate.", evidence_ids: ["ev-002"]}
    - {statement: "You prefer a batteries-included web game engine with extensive API documentation.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need 3D rendering or native console exports as the primary target.", evidence_ids: ["ev-002"]}
    - {statement: "Your project is a Dart/Flutter game (Flame) or a non-game web app.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Excalibur is batteries-included for TypeScript 2D web games, but it is browser-first and not a 3D engine.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:typescript", relation: "works_with", status: "verified", conditions: "Excalibur is built for TypeScript and ships TypeScript definitions.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:pixijs", relation: "alternative_to", status: "conditional", conditions: "PixiJS is a low-level renderer; Excalibur adds scenes, physics, and game structure on top.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:phaser", relation: "alternative_to", status: "conditional", conditions: "Phaser is a mature HTML5 2D framework; Excalibur is a TypeScript-first 2D engine with its own scene/physics model.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["browser_dom_access"]
  trust_notes: "Excalibur runs game code in the browser; treat loaded assets as untrusted and keep the excalibur npm package patched."
evidence:
  - {id: "ev-001", claim: "Excalibur is distributed under the BSD 2-Clause License in the excaliburjs/Excalibur repository on GitHub.", source_url: "https://github.com/excaliburjs/Excalibur/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Excalibur documentation describes the free open-source 2D TypeScript game engine, its design philosophy, and getting started.", source_url: "https://excaliburjs.com/docs/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official excaliburjs/Excalibur release v1.0.1 confirms latest stable version 1.0.1.", source_url: "https://github.com/excaliburjs/Excalibur/releases/tag/v1.0.1", source_tier: "tier1_official_primary", version_scope: "1.0.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official excaliburjs/Excalibur releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/excaliburjs/Excalibur/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official Excalibur releases."
  - "Mobile packaging recommendations per release were not pinned in this revision."
spec:
  package_ecosystem: "npm"
  package_name: "excalibur"
  install_command: "npm install excalibur"
  module_formats: ["esm", "cjs"]
  typescript_types: "bundled"
---

# Excalibur.js

## Overview
Excalibur is a free and open-source 2D game engine written in TypeScript for the web. It is batteries-included: scenes, actors, graphics, physics, audio, input, and camera are provided so developers focus on game logic with minimal boilerplate, compiling to modern JavaScript for browsers and mobile.

## When to use
- 2D TypeScript browser games, jams, and interactive web experiences.
- Teams wanting full engine structure (scenes/physics/audio) in one package.

## When to avoid
- 3D games or editor-driven native console/mobile-first productions.
- Dashboards/sites that need DOM UI frameworks instead.

## Installation and setup
Install Excalibur from npm into a TypeScript bundler project:
```bash
npm install excalibur
```

## Configuration and usage
A minimal Excalibur scene with an actor:
```typescript
import * as ex from "excalibur";

const game = new ex.Engine({ width: 800, height: 600 });
const ball = new ex.Actor({ x: 150, y: 150, radius: 20, color: ex.Color.Red });
ball.body.vel.set(100, 100);
game.add(ball);
game.start();
```

## Limitations and trade-offs
- Browser-first 2D engine; 3D work needs Three.js/Babylon.js or another engine.
- Native mobile/console shipping needs wrappers (Cordova/Electron-style) around the web build.
- Long-running save/state design remains your responsibility.

## Security and trust
- Excalibur runs game code in the browser; treat loaded assets as untrusted and keep the excalibur npm package patched.
- Never inject unsanitized HTML into the game page; load assets from trusted origins.
- License and pricing claims are evidenced by ev-001 (BSD-2-Clause); product claims are evidenced by ev-002.

## Version notes
- Excalibur versions semantically; pin a major and read engine upgrade notes before jumping versions.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Excalibur is distributed under the BSD 2-Clause License in the excaliburjs/Excalibur repository on GitHub. | https://github.com/excaliburjs/Excalibur/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Excalibur documentation describes the free open-source 2D TypeScript game engine, its design philosophy, and getting started. | https://excaliburjs.com/docs/ | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Excalibur releases. Mobile packaging recommendations per release were not pinned in this revision.
