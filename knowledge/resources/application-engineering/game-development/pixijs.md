---
schema_version: "2.0.0"
id: "tech:pixijs"
record_revision: 1
kind: "library"
name: "PixiJS"
aliases: ["Pixi.js"]
summary: "Open-source 2D WebGL and WebGPU rendering library for fast sprite and graphics rendering in browser games and interactive applications."
primary_category: "application-engineering"
subcategory: "game-development"
tags: ["open-source", "javascript", "typescript", "frontend", "performance"]
maintainer: {name: "PixiJS contributors", type: "community", url: "https://pixijs.com"}
external_ids: {context7_id: "/pixijs/pixijs", npm_package: "pixi.js", purl: "pkg:npm/pixi.js", github_repo: "pixijs/pixijs"}
links: {official_site: "https://pixijs.com", documentation: "https://pixijs.com/8.x/guides", repository: "https://github.com/pixijs/pixijs", changelog: "https://github.com/pixijs/pixijs/releases", pricing: null, security_advisories: null}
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
  latest_stable: "8.23.0"
  tracked_majors: [{"major": "8", "status": "current", "released_at": "2024-03-05"}]
  lts: null
fit:
  use_when:
    - {statement: "You need a fast 2D WebGL/WebGPU renderer for sprites, particles, and graphics inside a browser app or game.", evidence_ids: ["ev-002"]}
    - {statement: "You want rendering primitives without a full game framework's scene, physics, and input systems.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You want a complete game engine with editor, physics, and asset pipeline included.", evidence_ids: ["ev-002"]}
    - {statement: "Your targets are native apps where a game engine's export pipeline matters more.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "PixiJS renders 2D scenes extremely fast but leaves game architecture, physics, and tooling to your code.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:vite", relation: "works_with", status: "conditional", conditions: "Vite serves and bundles PixiJS applications with hot module replacement.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:typescript", relation: "works_with", status: "verified", conditions: "PixiJS ships TypeScript definitions for its renderer and display APIs.", evidence_ids: ["ev-002"]}
  - target_id: tech:colord
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:eventemitter3
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["browser_dom_access"]
  trust_notes: "PixiJS executes in the browser: load only trusted textures and scripts, and validate any user-supplied URLs before using them as assets."
evidence:
  - {id: "ev-001", claim: "PixiJS is distributed under the MIT License in the pixijs/pixijs repository on GitHub.", source_url: "https://github.com/pixijs/pixijs/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official PixiJS guides cover the Application, renderer, display objects, assets, and WebGL/WebGPU rendering for 2D scenes.", source_url: "https://pixijs.com/8.x/guides", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"npm registry confirms pixi.js latest stable version 8.23.0 (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/pixi.js","source_tier":"tier2_registry_advisory","version_scope":"8.23.0","observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "Tracked majors (8) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://registry.npmjs.org/pixi.js", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-005", "claim": "Tracked majors (8) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://registry.npmjs.org/pixi.js", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:colord for tech:pixijs: npm registry dependencies of pixi.js@8.23.0: ^2.11.0 (source: https://registry.npmjs.org/pixi.js).'
    source_url: https://registry.npmjs.org/pixi.js
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:eventemitter3 for tech:pixijs: npm registry dependencies of pixi.js@8.23.0: ^5.0.1 (source: https://registry.npmjs.org/pixi.js).'
    source_url: https://registry.npmjs.org/pixi.js
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official PixiJS releases."
  - "WebGPU support maturity per major version was not pinned in this revision."
spec:
  package_ecosystem: "npm"
  package_name: "pixi.js"
  install_command: "npm install pixi.js"
  module_formats: ["esm", "cjs"]
---

# PixiJS

## Overview
PixiJS is a 2D rendering library that draws sprites, graphics, text, and meshes with WebGL/WebGPU (with Canvas fallback patterns) in the browser. An Application owns a stage (scene graph) rendered each frame; it intentionally omits game-loop architecture, physics, and editors.

## When to use
- Browser games and interactive visuals needing high sprite/particle counts.
- Custom renderers embedded in product UIs, ads, or data visualizations.

## When to avoid
- Projects wanting a batteries-included engine instead of a renderer.
- Server-side or native-only rendering targets.

## Installation and setup
Install PixiJS from npm:

```bash
npm install pixi.js
```

## Configuration and usage
Boot an Application and draw a rectangle (PixiJS v8 API):

```typescript
import { Application, Graphics } from "pixi.js";

const app = new Application();
await app.init({ background: 0x1099bb, resizeTo: window });
document.body.appendChild(app.canvas);

const rect = new Graphics().rect(50, 50, 100, 100).fill(0xff0000);
app.stage.addChild(rect);
```

## Limitations and trade-offs
- PixiJS is a renderer, not an engine: scenes, physics, audio, and state machines are yours to build.
- GPU texture memory needs deliberate asset management for large games.
- Major versions change initialization APIs (for example the async init in v8).

## Security and trust
- PixiJS executes in the browser: load only trusted textures and scripts, and validate any user-supplied URLs before using them as assets.
- Treat texture and font URLs as untrusted until validated; prefer same-origin or allowlisted asset hosts.
- Keep pixi.js patched and avoid loading executable scripts with render assets.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- PixiJS 8 moved setup to the async Application.init pattern; pin a major and follow the migration guide when upgrading renders.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | PixiJS is distributed under the MIT License in the pixijs/pixijs repository on GitHub. | https://github.com/pixijs/pixijs/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official PixiJS guides cover the Application, renderer, display objects, assets, and WebGL/WebGPU rendering for 2D scenes. | https://pixijs.com/8.x/guides | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official PixiJS releases. WebGPU support maturity per major version was not pinned in this revision.
