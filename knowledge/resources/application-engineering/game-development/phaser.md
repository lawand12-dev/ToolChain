---
schema_version: "2.0.0"
id: "tech:phaser"
record_revision: 1
kind: "library"
name: "Phaser"
aliases: []
summary: "Open-source HTML5 game framework for building 2D browser games with scenes, sprites, physics, input, audio, and WebGL or Canvas rendering."
primary_category: "application-engineering"
subcategory: "game-development"
tags: ["open-source", "javascript", "typescript", "frontend"]
maintainer: {name: "Phaser Studio", type: "company", url: "https://phaser.io"}
external_ids: {context7_id: "/phaserjs/phaser", npm_package: "phaser", purl: "pkg:npm/phaser", github_repo: "phaserjs/phaser"}
links: {official_site: "https://phaser.io", documentation: "https://phaser.io/oss/docs", repository: "https://github.com/phaserjs/phaser", changelog: "https://github.com/phaserjs/phaser/releases", pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["browser"]
languages: ["JavaScript", "TypeScript"]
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
  latest_stable: "4.3.0"
  tracked_majors: [{"major": "4", "status": "current", "released_at": "2026-04-10"}]
  lts: null
fit:
  use_when:
    - {statement: "You build a 2D browser game and want scenes, sprite handling, physics, and input in one framework.", evidence_ids: ["ev-002"]}
    - {statement: "You prefer writing game logic in TypeScript or JavaScript running in the browser without a native export.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need 3D rendering or a native desktop/console build as the primary target.", evidence_ids: ["ev-002"]}
    - {statement: "Your project is a non-game web app where a UI framework fits better.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Phaser is batteries-included for 2D web games, but it is browser-first and not a general 3D engine.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:vite", relation: "works_with", status: "conditional", conditions: "Vite serves and bundles Phaser applications with HMR during development.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:typescript", relation: "works_with", status: "verified", conditions: "Phaser ships TypeScript definitions used by TypeScript game code.", evidence_ids: ["ev-002"]}
  - target_id: tech:eventemitter3
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["browser_dom_access"]
  trust_notes: "Phaser runs game code in the browser: treat loaded assets and any HTML injection points as untrusted input and keep the npm package patched."
evidence:
  - {id: "ev-001", claim: "Phaser is distributed under the MIT License in the phaserjs/phaser repository on GitHub.", source_url: "https://github.com/phaserjs/phaser/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Phaser documentation introduces installation, scenes, game objects, physics, and the Phaser 3 API for HTML5 games.", source_url: "https://phaser.io/oss/docs", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim": "Official phaserjs/phaser package.json at tag v4.3.0 declares \"name\": \"phaser\", \"version\": \"4.3.0\" (no Latest marker captured; latest-stable not asserted).","source_url": "https://github.com/phaserjs/phaser/blob/v4.3.0/package.json","source_tier":"tier1_official_primary","version_scope":"4.3.0","observed_at": "2026-12-13"}
  - {"id": "ev-004", "claim": "Official Phaser GitHub release v4.0.0 published 2026-04-10 confirms tracked major 4 released_at 2026-04-10.", "source_url": "https://github.com/phaserjs/phaser/releases/tag/v4.0.0", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-13"}
  - {"id": "ev-005", "claim": "Official Phaser GitHub release v4.0.0 published 2026-04-10 confirms tracked major 4 released_at 2026-04-10.", "source_url": "https://github.com/phaserjs/phaser/releases/tag/v4.0.0", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-13"}
  - id: ev-006
    claim: "phaser@4.3.0 (official phaserjs/phaser package.json at tag v4.3.0) depends on eventemitter3 ^5.0.4."
    source_url: https://github.com/phaserjs/phaser/blob/v4.3.0/package.json
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official Phaser releases."
  - "Phaser 4 availability and API changes per release were not pinned in this revision."
spec:
  package_ecosystem: "npm"
  package_name: "phaser"
  install_command: "npm install phaser"
  module_formats: ["esm", "cjs"]
---

# Phaser

## Overview
Phaser is a fast, free, open-source HTML5 game framework focused on 2D browser games. A Phaser.Game boots scenes that create Game Objects such as sprites and text, with built-in arcade/matter physics, input, sound, cameras, and WebGL or Canvas renderers.

## When to use
- 2D browser games, game jams, educational games, and interactive HTML5 experiences.
- Teams already working in JavaScript or TypeScript who want a game loop and scene system.

## When to avoid
- 3D games, native console/mobile-first titles, or heavy editor-driven workflows.
- Content sites or dashboards that need DOM/UI frameworks instead.

## Installation and setup
Install Phaser from npm into a Vite or bundler project:

```bash
npm install phaser
```

## Configuration and usage
A minimal Phaser scene booted from TypeScript:

```typescript
import Phaser from "phaser";

class HelloScene extends Phaser.Scene {
  preload() { this.load.image("logo", "assets/phaser.png"); }
  create() { this.add.image(400, 300, "logo"); }
}

new Phaser.Game({ type: Phaser.AUTO, width: 800, height: 600, parent: "game", scene: HelloScene });
```

## Limitations and trade-offs
- Phaser targets 2D browser games; 3D work needs a different library such as Three.js or Babylon.js.
- Browser performance depends on texture atlases and avoiding per-frame allocations.
- Long-running game state needs your own save/serialization design.

## Security and trust
- Phaser runs game code in the browser: treat loaded assets and any HTML injection points as untrusted input and keep the npm package patched.
- Never inject unsanitized HTML into the game page; load images and audio from trusted origins.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Phaser versions major lines with breaking API changes between majors; pin a major and read the upgrade guide before jumping versions.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Phaser is distributed under the MIT License in the phaserjs/phaser repository on GitHub. | https://github.com/phaserjs/phaser/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Phaser documentation introduces installation, scenes, game objects, physics, and the Phaser 3 API for HTML5 games. | https://phaser.io/oss/docs | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Phaser releases. Phaser 4 availability and API changes per release were not pinned in this revision.
