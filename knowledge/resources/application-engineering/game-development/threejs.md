---
schema_version: "2.0.0"
id: "tech:threejs"
record_revision: 2
kind: "library"
name: "Three.js"
aliases: []
summary: "Open-source JavaScript 3D library for WebGL rendering with a scene graph, cameras, lights, materials, geometry, and loaders for browser graphics and games."
primary_category: "application-engineering"
subcategory: "game-development"
tags: ["open-source", "javascript", "typescript", "frontend", "performance"]
maintainer: {name: "Three.js contributors", type: "community", url: "https://threejs.org"}
external_ids: {npm_package: "three", purl: "pkg:npm/three", github_repo: "mrdoob/three", context7_id: "/mrdoob/three.js"}
links: {official_site: "https://threejs.org", documentation: "https://threejs.org/manual/", repository: "https://github.com/mrdoob/three", changelog: null, pricing: null, security_advisories: null}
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
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.187.0"
  tracked_majors: [{"major": "0", "status": "current", "released_at": "2013-01-15"}]
  lts: null
fit:
  use_when:
    - {statement: "You build 3D browser experiences, product viewers, data visualizations, or WebGL games.", evidence_ids: ["ev-002"]}
    - {statement: "You want direct control over the scene graph, renderer, materials, and shaders.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need an editor-driven game engine with built-in gameplay, physics, and export pipelines.", evidence_ids: ["ev-002"]}
    - {statement: "Your page must render 2D UI where DOM or a 2D renderer is simpler.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Three.js gives low-level 3D control in the browser, leaving engine concerns such as physics and tooling to other libraries.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:vite", relation: "works_with", status: "conditional", conditions: "Vite serves and bundles Three.js applications with HMR and static asset handling.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:typescript", relation: "works_with", status: "verified", conditions: "Three.js npm packages expose TypeScript types used by TypeScript render code.", evidence_ids: ["ev-002"]}
  - target_id: "tech:babylonjs"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are JavaScript/TypeScript 3D engines for the web; three.js is renderer-focused while Babylon.js bundles a broader engine and tooling stack."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["browser_dom_access"]
  trust_notes: "Three.js code and shaders run in the browser: load models and textures only from trusted origins and validate user-supplied asset URLs."
evidence:
  - {id: "ev-001", claim: "Three.js is distributed under the MIT License in the mrdoob/three repository on GitHub.", source_url: "https://github.com/mrdoob/three/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Three.js documentation and manual cover scenes, cameras, lights, geometry, materials, loaders, and the WebGL renderer.", source_url: "https://threejs.org/manual/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official mrdoob/three.js release r187 confirms latest stable release r187 (npm 0.187.0) published 2026-10-30.", source_url: https://github.com/mrdoob/three.js/releases/tag/r187, source_tier: "tier1_official_primary", version_scope: "0.187.0", observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official mrdoob/three.js releases list r187 as the latest stable release and publish the r-series release history.", source_url: https://github.com/mrdoob/three.js/releases, source_tier: "tier1_official_primary", version_scope: "0.x", observed_at: "2026-12-15"}
  - {id: "ev-005", claim: "Official mrdoob/three.js releases publish versioned r-series tags and release notes.", source_url: https://github.com/mrdoob/three.js/releases, source_tier: "tier1_official_primary", version_scope: "0.x", observed_at: "2026-12-15"}
  - id: "ev-006"
    claim: "Official Babylon.js documentation describes Babylon.js as an open-source web rendering engine."
    source_url: https://doc.babylonjs.com/
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-15"
unknowns:
  - "WebGPU renderer maturity per release was not pinned in this revision."
spec:
  package_ecosystem: "npm"
  package_name: "three"
  install_command: "npm install three"
  module_formats: ["esm"]
---

# Three.js

## Overview
Three.js is a JavaScript 3D library built on WebGL. You construct a scene graph of meshes with geometry and materials, position cameras and lights, load assets with loaders, and render with WebGLRenderer in a requestAnimationFrame loop.

## When to use
- Browser 3D product viewers, configurators, and data visualization.
- WebGL games and creative experiences needing shader-level control.

## When to avoid
- Projects needing a full game editor, physics engine, and platform exports out of the box.
- Simple 2D pages where DOM or SVG rendering suffices.

## Installation and setup
Install Three.js from npm (add @types/three for TypeScript projects if your setup requires it):

```bash
npm install three
```

## Configuration and usage
A minimal spinning-cube scene:

```typescript
import * as THREE from "three";

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, 800 / 600, 0.1, 1000);
camera.position.z = 5;
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(800, 600);
document.body.appendChild(renderer.domElement);
const cube = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({ color: 0x00ff00 }));
scene.add(cube);
renderer.setAnimationLoop(() => {
  cube.rotation.x += 0.01;
  cube.rotation.y += 0.01;
  renderer.render(scene, camera);
});
```

## Limitations and trade-offs
- Three.js is a renderer library, not a game engine: gameplay, physics, and animation systems are separate.
- Without an editor, scene authoring and asset pipelines are code-driven.
- Large scenes need draw-call, texture, and geometry budgeting for mobile GPUs.

## Security and trust
- Three.js code and shaders run in the browser: load models and textures only from trusted origins and validate user-supplied asset URLs.
- Keep three patched through npm and avoid eval or inline shader string injection from user input.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Three.js releases frequently with deprecations between minors; pin a version and check the migration notes (for example WebGLRenderer color/output changes).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Three.js is distributed under the MIT License in the mrdoob/three repository on GitHub. | https://github.com/mrdoob/three/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Three.js documentation and manual cover scenes, cameras, lights, geometry, materials, loaders, and the WebGL renderer. | https://threejs.org/manual/ | 2026-12-11 |
