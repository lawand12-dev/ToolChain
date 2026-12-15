---
schema_version: "2.0.0"
id: "tech:playcanvas"
record_revision: 2
kind: "developer_tool"
name: "PlayCanvas"
aliases: ["PlayCanvas Engine", "PlayCanvas Editor"]
summary: "Browser-based 3D game engine and collaborative editor with a WebGL runtime, asset pipeline, and JavaScript or TypeScript scripting for web games."
primary_category: "application-engineering"
subcategory: "game-development"
tags: ["javascript", "typescript", "frontend", "cross-platform"]
maintainer: {name: "PlayCanvas", type: "company", url: "https://playcanvas.com"}
external_ids: {npm_package: "playcanvas", purl: "pkg:npm/playcanvas", github_repo: "playcanvas/engine"}
links: {official_site: "https://playcanvas.com", documentation: "https://developer.playcanvas.com", repository: "https://github.com/playcanvas/engine", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "MIT-licensed open-source engine; hosted editor plans and pricing were not verified in this revision."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Free per month; unlimited public projects and public teammates, free app hosting, and 1GB storage.
    - name: Personal
      price_usd_month: 15
      summary: $15 per month; designed for individuals, unlimited private projects, and 10GB storage.
    - name: Organization
      price_usd_month: 50
      summary: $50 per seat per month; designed for businesses, unlimited private projects, team management, and 50GB storage.
platforms: ["browser", "linux", "macos", "windows"]
languages: ["JavaScript", "TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "The engine and hosted editor follow separate terms and release trains; confirm editor plan terms for commercial publishing."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.24.4"
  lts: null
  tracked_majors:
    - major: '1'
      status: unknown
      released_at: "2020-01-29"
    - major: '2'
      status: current
      released_at: "2024-08-22"
fit:
  use_when:
    - {statement: "You build WebGL games or 3D web apps and want an in-browser editor plus a scriptable runtime engine.", evidence_ids: ["ev-002"]}
    - {statement: "Your team wants collaborative scene editing and instant browser playtesting without local engine installs.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need native console exports or a fully offline desktop editor workflow as the primary pipeline.", evidence_ids: ["ev-002"]}
    - {statement: "You only need a low-level renderer library; raw Three.js gives direct scene-graph control without an editor.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "PlayCanvas pairs an open engine with a hosted collaborative editor, traded against editor account/plan dependence for authoring.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:babylonjs", relation: "alternative_to", status: "conditional", conditions: "Babylon.js is a code-first WebGL engine from Microsoft; PlayCanvas centers a browser editor with an open-source runtime.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:threejs", relation: "alternative_to", status: "conditional", conditions: "Three.js is a low-level renderer library; PlayCanvas adds entities, components, editor, and asset pipeline.", evidence_ids: ["ev-002"]}
  - target_id: "tech:unity"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are game engines for interactive 3D content; PlayCanvas is browser-native and open source while Unity is a commercial editor."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
security:
  execution_model: "mixed"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["network_access_to_playcanvas_editor", "npm_install"]
  trust_notes: "Editor projects and engine code run scripts with account and browser privileges: only open trusted projects, review imported scripts/assets, and pin the playcanvas engine version in builds."
evidence:
  - {id: "ev-001", claim: "The playcanvas/engine repository distributes the PlayCanvas engine runtime under the MIT License.", source_url: "https://github.com/playcanvas/engine", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official PlayCanvas developer documentation covers the engine, editor, entities and components, scripting, and publishing web builds.", source_url: "https://developer.playcanvas.com", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official playcanvas/engine release v2.24.4 confirms latest stable version 2.24.4.", source_url: "https://github.com/playcanvas/engine/releases/tag/v2.24.4", source_tier: "tier1_official_primary", version_scope: "2.24.4", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official playcanvas/engine releases page publishes the PlayCanvas engine release history used for tracked majors."
    source_url: "https://github.com/playcanvas/engine/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Unity site describes Unity as a real-time 3D engine for games and interactive experiences."
    source_url: "https://unity.com/products/unity-engine"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:playcanvas: pricing.tiers (source: https://playcanvas.com/plans).'
    source_url: https://playcanvas.com/plans
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable playcanvas engine version was not verified in this revision; check official PlayCanvas releases."
  - "Hosted editor pricing, seats, and publishing terms were not verified in this revision; check playcanvas.com plans."
spec:
  interface: "browser"
  install_methods: ["npm install playcanvas for the engine runtime", "PlayCanvas web editor account at playcanvas.com/editor"]
  primary_workflows: ["Build scenes from entities and components in the web editor", "Script behaviours in JavaScript or TypeScript", "Playtest and publish WebGL builds from the browser"]
  ci_integration: null
  offline_capable: false
  lsp_or_ide_support: null
---

# PlayCanvas

## Overview
PlayCanvas is a 3D game engine with a collaborative browser editor.
The open-source engine runtime renders WebGL scenes in browsers.
Scenes are built from entities with components such as render, camera, and light.
Behaviours are scripted in JavaScript or TypeScript editor scripts.
Assets are managed in the editor asset registry and published with builds.
The hosted editor is a separate product from the MIT engine runtime.

## When to use
- Browser games and 3D configurators needing an editor-driven workflow.
- Teams wanting instant playtesting on shared links without installs.
- WebGL/XR prototypes that may graduate to the npm engine runtime.
- Collaborative scene authoring across distributed contributors.
- See the fit evidence IDs in the frontmatter for the documented basis.

## When to avoid
- Native console or mobile-store pipelines as the primary target.
- Fully offline authoring where a hosted editor account is unacceptable.
- Raw renderer control better served by direct Three.js code.
- Projects unwilling to check hosted editor plan and publishing terms.

## Installation and setup
Use the web editor without local installs, or add the runtime via npm:

```bash
npm install playcanvas
```

Create projects in the PlayCanvas editor for scene and asset authoring.
Export or bundle the engine when you ship outside the hosted editor.

## Configuration and usage
Create a minimal scene with a camera, light, and box programmatically:

```typescript
import * as pc from "playcanvas";

const app = new pc.Application(document.getElementById("app") as HTMLElement);
app.start();

const camera = new pc.Entity("camera");
camera.addComponent("camera", { clearColor: new pc.Color(0.1, 0.1, 0.1) });
camera.setPosition(0, 1.6, 4);
app.root.addChild(camera);

const box = new pc.Entity("box");
box.addComponent("render", { type: "box" });
box.setPosition(0, 0.8, 0);
app.root.addChild(box);

app.on("update", (dt: number) => {
  box.rotate(0, dt * 30, 0);
});
```

## Limitations and trade-offs
- Authoring depends on the hosted editor account and its plan terms.
- Engine runtime is MIT, but editor publishing terms are separate.
- Large scenes still need draw-call, texture, and mobile GPU budgets.
- Editor-managed assets need an export strategy for long-term custody.

## Security and trust
- Treat editor projects and imported scripts as trusted code.
- Review third-party scripts and assets before opening projects.
- Pin the `playcanvas` engine version in CI builds you control.
- License claims for the engine are evidenced by ev-001; product claims by ev-002.

## Version notes
- Engine and hosted editor release on separate trains.
- Pin npm engine versions; editor features change without a local version.
- Exact latest-stable engine versions are not pinned where unverified; see Unknowns.
- Check PlayCanvas release notes for render-component and API changes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | The PlayCanvas engine runtime is MIT-licensed in playcanvas/engine. | https://github.com/playcanvas/engine | 2026-12-11 |
| `ev-002` | PlayCanvas docs cover editor, engine, scripting, and publishing. | https://developer.playcanvas.com | 2026-12-11 |

**Unknowns:** Exact latest stable playcanvas engine version was not verified in this revision; check official PlayCanvas releases. Hosted editor pricing, seats, and publishing terms were not verified in this revision; check playcanvas.com plans.
