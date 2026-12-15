---
schema_version: "2.0.0"
id: "tech:blender"
record_revision: 2
kind: "developer_tool"
name: "Blender"
aliases: ["Blender 3D"]
summary: "Open-source 3D content-creation suite for modelling, animation, rendering, simulation, and video editing, widely used to author game assets."
primary_category: "application-engineering"
subcategory: "game-development"
tags: ["open-source", "desktop", "cross-platform", "gpl"]
maintainer: {name: "Blender Foundation", type: "foundation", url: "https://www.blender.org"}
external_ids: {github_repo: "blender/blender"}
links: {official_site: "https://www.blender.org", documentation: "https://docs.blender.org/", repository: "https://github.com/blender/blender", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "GPL-3.0-only"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "GPL-3.0-only open-source software."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["C++", "Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Blender add-ons and exported assets carry their own licences; GPL applies to Blender itself."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "5.3.1"
  lts: null
  tracked_majors:
    - major: "5"
      status: current
      released_at: null
fit:
  use_when:
    - {statement: "You author 3D game assets, animation, or cinematics in a full content-creation suite.", evidence_ids: ["ev-002"]}
    - {statement: "Your pipeline needs Blender modelling, rigging, simulation, and glTF/FBX export to engines.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a code-first game engine runtime; Blender is a content tool, not a game engine.", evidence_ids: ["ev-002"]}
    - {statement: "Your assets carry licence terms you have not reviewed for commercial distribution.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Blender covers the whole 3D creation pipeline openly, traded against GUI-tool workflows rather than code builds.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:unity", relation: "works_with", status: "conditional", conditions: "Blender-authored meshes and animation commonly export to Unity via FBX or glTF.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:godot", relation: "works_with", status: "conditional", conditions: "Blender meshes and scenes commonly export to Godot via glTF.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:python", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "Blender exposes a Python API (bpy) for scripting and automation inside Blender.", status: "verified", evidence_ids: ["ev-004"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_access"]
  trust_notes: "Blender runs locally with project files and add-ons as trusted code: review add-ons and scripts, pin versions for asset pipelines, and check asset licences separately."
evidence:
  - {id: "ev-001", claim: "Blender is distributed under GPL-3.0-only terms by the Blender Foundation.", source_url: "https://www.blender.org/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official Blender manual covers modelling, animation, rendering, and scripting workflows in Blender.", source_url: "https://docs.blender.org/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 5.3.1 confirmed via Official Blender download CDN index for the newest series directory Blender5.3/ lists blender-5.3.1 artifacts (2026-12-08) as the newest patch in the highest series. (accessed 2026-12-12).", "source_url": "https://download.blender.org/release/Blender5.3/", "source_tier": "tier1_official_primary", "version_scope": "5.3.1", "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official Blender Python API documentation provides the bpy Python API for Blender scripting and automation.", source_url: "https://docs.blender.org/api/current/", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
unknowns:
  - "Exact latest stable Blender version was not pinned in this revision; check blender.org releases."
  - "Exact add-on licences for pipeline tools were not pinned; check each add-on."
spec:
  interface: "gui"
  install_methods: ["Download installers from blender.org", "Install through Steam or a platform package manager", "Run headless via the blender CLI in pipelines"]
  primary_workflows: ["Model and UV-map assets", "Animate, rig, and simulate scenes", "Render images and video and export assets for engines"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---
# Blender

## Overview
Blender is a 3D content-creation suite.
It models, rigs, animates, simulates, and renders in one tool.
Python scripting and add-ons extend the editor.
A background CLI mode supports pipeline rendering.
Game pipelines export meshes and animation to engines.
The Blender Foundation stewards the project.

For evaluation, compare Blender against the fit, licence, and platform conditions recorded in the frontmatter.
Recorded platforms are ["linux", "macos", "windows"], with languages ["C++", "Python"].
The decision usually turns on fit and operating cost rather than feature lists alone.

## When to use
- Modelling and texturing assets for games and film.
- Rigging and animation authored visually in the editor.
- Simulations such as cloth, fluids, and particles.
- Batch rendering or export steps in content pipelines.
- See the fit evidence IDs in the frontmatter for the documented basis.

- Recorded licence position: spdx: "GPL-3.0-only" (see the licence evidence in the frontmatter).
- Platform fit: ["linux", "macos", "windows"] environments matching the languages listed above.

## When to avoid
- Runtime game shipping; Blender does not embed an engine.
- Teams needing purely code-defined procedural assets.
- Assets whose licences you have not cleared commercially.
- Web deployment expecting Blender to render in browsers.

- Environments outside the recorded platforms need a different record or companion tooling.
- Teams that cannot accept the unknowns listed at the end of this record should verify them first.

## Installation and setup
Install Blender from blender.org, Steam,
or your platform package manager:

```bash
# Install Blender from blender.org or your package manager
blender --version
```

Pin the exact version you deploy and record it with your lockfile or deployment manifest.
Verify downloads or packages come from the official source linked in the frontmatter.
Test the pinned build in staging before promoting it to production.
- Record the installation source and version in your project documentation.
- Keep a clean-environment reinstall in your release checklist.

## Configuration and usage
Render a frame headlessly from a saved scene:

```bash
blender --background scene.blend \
  --render-output //frames/ --render-frame 1
```
Export meshes with glTF for modern engine pipelines.
Pin Blender versions on render machines for reproducibility.

- Keep secrets and credentials out of examples copied into production configuration.
- Re-test the pinned version after framework or runtime upgrades.
- Document the local setup so a second operator can reproduce the build.
Keep this example aligned with the pinned major documented in Version notes.

## Limitations and trade-offs
- Blender is an authoring tool, not a runtime engine.
- Add-on and asset licences differ from Blender GPL terms.
- Large scenes need render hardware and storage planning.
- GUI workflows resist purely code-driven review.

- Exact latest stable Blender version was not pinned in this revision; check blender.org releases.
- Exact add-on licences for pipeline tools were not pinned; check each add-on.

## Security and trust
- Blender loads local project files, scripts, and add-ons as trusted code.
- Review third-party add-ons before enabling them.
- Keep render-farm credentials out of .blend files.
- License claims are evidenced by ev-001; product claims by ev-002.

- Review the evidence links in the frontmatter before trusting licence or pricing claims.
- Re-check upstream advisories for the pinned version before each release.
- Treat the unknowns below as open checks, not as confirmed negatives.

## Version notes
- Blender releases add API changes for Python add-ons.
- Pin Blender versions across artist and render machines.
- Exact latest versions are not pinned where unverified; see Unknowns.
- Test engine exporters after each Blender upgrade.

- Review this record before the 180-day verification interval elapses.
- Major migrations should be rehearsed on a copy of real configuration first.
- Exact latest-stable versions are intentionally not invented where unverified.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Blender is GPL-3.0-only software from the Blender Foundation. | https://www.blender.org/ | 2026-12-11 |
| `ev-002` | Blender docs cover modelling, animation, rendering, and scripting. | https://docs.blender.org/ | 2026-12-11 |

**Unknowns:** Exact latest stable Blender version was not pinned in this revision; check blender.org releases.
Exact add-on licences for pipeline tools were not pinned; check each add-on.
