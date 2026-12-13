---
schema_version: "2.0.0"
id: "tech:aframe"
record_revision: 1
kind: "library"
name: "A-Frame"
aliases: ["Aframe", "A-Frame VR"]
summary: "WebXR framework built on Three.js that creates 3D and VR scenes declaratively with HTML entities, reusable components, and primitives."
primary_category: "application-engineering"
subcategory: "game-development"
tags: ["open-source", "javascript", "frontend", "components", "performance"]
maintainer: {name: "A-Frame contributors", type: "community", url: "https://aframe.io"}
external_ids: {npm_package: "aframe", purl: "pkg:npm/aframe", github_repo: "aframevr/aframe"}
links: {official_site: "https://aframe.io", documentation: "https://aframe.io/docs/", repository: "https://github.com/aframevr/aframe", changelog: null, pricing: null, security_advisories: null}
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
languages: ["JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "A-Frame builds on Three.js internals; pin the A-Frame and Three.js versions your build resolves together."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.8.0"
  lts: null
  tracked_majors: [{"major": "1", "status": "current", "released_at": "2019-12-14"}]
fit:
  use_when:
    - {statement: "You build declarative WebXR/VR scenes in HTML with entities and components instead of imperative Three.js scene code.", evidence_ids: ["ev-002"]}
    - {statement: "Your team wants A-Frame primitives, inspectors, and WebVR/WebXR conventions over a raw WebGL renderer.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need full imperative control of the Three.js renderer, shaders, and render loop for a custom engine.", evidence_ids: ["ev-002"]}
    - {statement: "Your page is 2D UI where DOM rendering is simpler than a 3D scene graph.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "A-Frame makes WebXR scenes declarative and portable, traded against abstraction over Three.js and entity overhead at scale.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:threejs", relation: "works_with", status: "verified", conditions: "A-Frame is built on top of Three.js and renders scenes through it.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:babylonjs", relation: "alternative_to", status: "conditional", conditions: "Babylon.js is a full imperative WebGL engine; A-Frame offers declarative HTML entities over Three.js.", evidence_ids: ["ev-002"]}
  - target_id: tech:debug
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["browser_dom_access", "webxr_device_access"]
  trust_notes: "A-Frame code and 3D assets run in the browser: load models only from trusted origins, validate user-supplied asset URLs, and request WebXR permissions only from user gestures."
evidence:
  - {id: "ev-001", claim: "The aframevr/aframe repository distributes A-Frame under the MIT License.", source_url: "https://github.com/aframevr/aframe", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official A-Frame documentation covers entities, components, primitives, scenes, and WebXR built on Three.js.", source_url: "https://aframe.io/docs/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"npm registry confirms aframe latest stable version 1.8.0 (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/aframe","source_tier":"tier2_registry_advisory","version_scope":"1.8.0","observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "Tracked majors (1) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://registry.npmjs.org/aframe", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:debug for tech:aframe: npm registry dependencies of aframe@1.8.0: ^4.3.4 (source: https://registry.npmjs.org/aframe).'
    source_url: https://registry.npmjs.org/aframe
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable A-Frame version was not verified in this revision; check official A-Frame releases."
  - "Exact Three.js version bundled per A-Frame release was not pinned in this revision; check the release you install."
spec:
  package_ecosystem: "npm"
  package_name: "aframe"
  install_command: "npm install aframe"
  module_formats: ["esm"]
  runtime_requirements: "Browser with WebGL; WebXR features require a compatible secure-context device/browser"
  typescript_types: null
---

# A-Frame

## Overview
A-Frame is a WebXR framework built on top of Three.js.
Scenes are declared in HTML as entities with components attached.
Primitives such as `<a-box>` and `<a-sky>` shorten common cases.
Components register reusable behaviours with schema properties.
The inspector edits scenes visually in the browser during development.
Scripts register custom components with `AFRAME.registerComponent`.

## When to use
- Declarative VR/AR scenes for browsers and headsets with WebXR.
- Prototypes and education content authored as HTML entities.
- Three.js projects wanting component reuse instead of scene boilerplate.
- Exhibits and configurators needing inspector-friendly scenes.
- See the fit evidence IDs in the frontmatter for the documented basis.

## When to avoid
- Custom renderers needing direct shader and pipeline control.
- Large imperative game engines with bespoke physics and tooling.
- 2D pages where DOM or SVG rendering suffices.
- Native VR apps requiring platform store distribution pipelines.

## Installation and setup
Install A-Frame from npm, or load a pinned build in a module script:

```bash
npm install aframe
```

## Configuration and usage
Declare a scene with a camera rig and a primitive box:

```html
<script type="module">
  import "aframe";
</script>

<a-scene>
  <a-box position="0 1 -3" rotation="0 45 0" color="#4cc3d9"></a-box>
  <a-sky color="#ececec"></a-sky>
  <a-entity camera look-controls position="0 1.6 0"></a-entity>
</a-scene>
```

Register a reusable component in JavaScript:

```javascript
AFRAME.registerComponent("spin", {
  schema: { speed: { type: "number", default: 1 } },
  tick(time, delta) {
    this.el.object3D.rotation.y += (this.data.speed * delta) / 1000;
  },
});
```

## Limitations and trade-offs
- The entity/component abstraction hides Three.js renderer details.
- Large scenes need draw-call and entity-count budgeting on mobile GPUs.
- Inspector workflows suit prototypes more than production asset pipelines.
- A-Frame releases track Three.js changes, so majors can break internals.

## Security and trust
- A-Frame code and shaders run in the browser or headset browser.
- Load models, textures, and scripts only from trusted origins.
- Validate user-supplied asset URLs before binding them to components.
- License and pricing claims are evidenced by ev-001; product claims by ev-002.

## Version notes
- A-Frame majors pin specific Three.js versions internally.
- Pin the `aframe` package and record its resolved Three.js version.
- Exact latest-stable versions are not pinned where unverified; see Unknowns.
- Test WebXR entry flows per browser after upgrades.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | A-Frame is MIT-licensed in aframevr/aframe. | https://github.com/aframevr/aframe | 2026-12-11 |
| `ev-002` | A-Frame docs cover entities, components, and WebXR over Three.js. | https://aframe.io/docs/ | 2026-12-11 |

**Unknowns:** Exact latest stable A-Frame version was not verified in this revision; check official A-Frame releases. Exact Three.js version bundled per A-Frame release was not pinned in this revision; check the release you install.
