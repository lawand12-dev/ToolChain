---
schema_version: "2.0.0"
id: "tech:babylonjs"
record_revision: 2
kind: "library"
name: "Babylon.js"
aliases: ["BabylonJS"]
summary: "Open-source 3D engine and rendering framework for the web with a scene graph, physics, GUI, Inspector, and WebGL and WebGPU support."
primary_category: "application-engineering"
subcategory: "game-development"
tags: ["open-source", "javascript", "typescript", "frontend"]
maintainer: {name: "Babylon.js contributors", type: "community", url: "https://www.babylonjs.com"}
external_ids: {context7_id: "/BabylonJS/Babylon.js", npm_package: "@babylonjs/core", purl: "pkg:npm/%40babylonjs/core", github_repo: "BabylonJS/Babylon.js"}
links: {official_site: "https://www.babylonjs.com", documentation: "https://doc.babylonjs.com/", repository: "https://github.com/BabylonJS/Babylon.js", changelog: "https://github.com/BabylonJS/Babylon.js/releases", pricing: null, security_advisories: null}
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0-licensed open-source project."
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
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "9.40.0"
  tracked_majors: [{"major": "9", "status": "current", "released_at": "2026-03-26"}]
  lts: null
fit:
  use_when:
    - {statement: "You build 3D browser games or viewers and want an engine-style scene, camera, physics, and Inspector tooling.", evidence_ids: ["ev-002"]}
    - {statement: "You prefer the @babylonjs/core npm packages with TypeScript-first APIs over a bare renderer.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You only need a minimal WebGL renderer and want the smallest possible API surface (Three.js territory).", evidence_ids: ["ev-002"]}
    - {statement: "Your target is native rendering without a browser runtime.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Babylon.js bundles more engine features than Three.js, but its larger surface and GUI/Inspector assumptions suit full 3D apps.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:vite", relation: "works_with", status: "conditional", conditions: "Vite serves and bundles Babylon.js applications during development and production builds.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:typescript", relation: "works_with", status: "verified", conditions: "Babylon.js core packages ship TypeScript definitions for scenes, meshes, and the engine.", evidence_ids: ["ev-002"]}
  - target_id: "tech:threejs"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are JavaScript/TypeScript 3D engines for the web; Babylon.js bundles a broader engine and tooling stack while three.js is renderer-focused."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["browser_dom_access"]
  trust_notes: "Babylon.js runs in the browser: load scene and texture assets only from trusted origins and keep Babylon packages patched."
evidence:
  - {id: "ev-001", claim: "Babylon.js is distributed under the Apache License 2.0 in the BabylonJS/Babylon.js repository on GitHub.", source_url: "https://github.com/BabylonJS/Babylon.js/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Babylon.js documentation covers the engine, scene graph, cameras, lights, meshes, physics, GUI, and the Inspector.", source_url: "https://doc.babylonjs.com/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official BabylonJS/Babylon.js release 9.40.0 confirms latest stable version 9.40.0 released 2026-12-14.", source_url: https://github.com/BabylonJS/Babylon.js/releases/tag/9.40.0, source_tier: "tier1_official_primary", version_scope: "9.40.0", observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official BabylonJS/Babylon.js releases list 9.40.0 as the latest stable release and publish the 9.x release history.", source_url: https://github.com/BabylonJS/Babylon.js/releases, source_tier: "tier1_official_primary", version_scope: "9.x", observed_at: "2026-12-15"}
  - {id: "ev-005", claim: "Official BabylonJS/Babylon.js releases publish versioned tags and release notes for the 9.x line.", source_url: https://github.com/BabylonJS/Babylon.js/releases, source_tier: "tier1_official_primary", version_scope: "9.x", observed_at: "2026-12-15"}
  - id: "ev-006"
    claim: "Official three.js manual describes three.js as a JavaScript 3D library for WebGL rendering."
    source_url: https://threejs.org/manual/
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-15"
unknowns:
  - "WebGPU native module maturity per release was not pinned in this revision."
spec:
  package_ecosystem: "npm"
  package_name: "@babylonjs/core"
  install_command: "npm install @babylonjs/core"
  module_formats: ["esm"]
---

# Babylon.js

## Overview
Babylon.js is a web 3D engine framework: an Engine drives a Scene of meshes, cameras, and lights, with built-in materials, physics engines, GUI controls, asset loaders, and a runtime Inspector for debugging scenes in the browser.

## When to use
- 3D browser games, digital twins, and configurators needing engine features.
- Teams wanting a scene Inspector and physics/GUI without assembling many libraries.

## When to avoid
- Minimal WebGL demos where a smaller renderer API is enough.
- Native desktop/mobile rendering without a web runtime.

## Installation and setup
Install the core Babylon.js packages from npm:

```bash
npm install @babylonjs/core
```

## Configuration and usage
A minimal scene with a camera, light, and box:

```typescript
import { Engine, Scene, FreeCamera, HemisphericLight, MeshBuilder, Vector3 } from "@babylonjs/core";

const canvas = document.getElementById("renderCanvas") as HTMLCanvasElement;
const engine = new Engine(canvas, true);
const scene = new Scene(engine);

const camera = new FreeCamera("camera", new Vector3(0, 5, -10), scene);
camera.setTarget(Vector3.Zero());

new HemisphericLight("light", new Vector3(0, 1, 0), scene);
MeshBuilder.CreateBox("box", { size: 2 }, scene);

engine.runRenderLoop(() => scene.render());
```

## Limitations and trade-offs
- The full engine surface is larger than a minimal renderer; tree-shaking and lazy imports matter for page weight.
- Physics and GUI are separate Babylon packages with their own versioning.
- Scene assets (.babylon, glTF) still need a loading and compression pipeline.

## Security and trust
- Babylon.js runs in the browser: load scene and texture assets only from trusted origins and keep Babylon packages patched.
- Fetch models and textures only from trusted origins; asset parsers should never receive untrusted files blindly.
- Remove or gate the Inspector in production builds where scene data is sensitive.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Babylon.js releases major lines regularly with breaking API changes; pin matching @babylonjs/* package versions together.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Babylon.js is distributed under the Apache License 2.0 in the BabylonJS/Babylon.js repository on GitHub. | https://github.com/BabylonJS/Babylon.js/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Babylon.js documentation covers the engine, scene graph, cameras, lights, meshes, physics, GUI, and the Inspector. | https://doc.babylonjs.com/ | 2026-12-11 |
