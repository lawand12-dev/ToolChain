---
schema_version: "2.0.0"
id: "tech:cocos"
record_revision: 2
kind: "framework"
name: "Cocos Creator"
aliases: ["Cocos Creator 3.x"]
summary: "Cross-platform game engine and editor for 2D/3D games and interactive content on mobile, desktop, web, and mini-game platforms using TypeScript."
primary_category: "application-engineering"
subcategory: "game-development"
tags: ["open-source", "typescript", "javascript", "cross-platform", "mobile", "desktop", "webassembly"]
maintainer: {name: "Cocos", type: "company", url: "https://www.cocos.com"}
external_ids: {github_repo: "cocos/cocos-engine"}
links: {official_site: "https://www.cocos.com", documentation: "https://docs.cocos.com/creator/manual/en", repository: "https://github.com/cocos/cocos-engine", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Cocos engine is MIT-licensed; Creator editor distribution terms are set by Cocos."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["macos", "windows", "ios", "android", "browser"]
languages: ["TypeScript", "JavaScript", "C++"]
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
  latest_stable: "3.8.8"
  lts: null
  tracked_majors:
    - major: '3'
      status: current
      released_at: "2025-03-27"
fit:
  use_when:
    - {statement: "You are building a 2D or 3D game or interactive content app for mobile, web, desktop, or mini-game platforms.", evidence_ids: ["ev-002"]}
    - {statement: "You want a visual editor and scene system with TypeScript scripting in one engine.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You prefer a code-only framework without an editor, such as libGDX or MonoGame.", evidence_ids: ["ev-002"]}
    - {statement: "You cannot accept Cocos editor distribution terms for your commercial release.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Cocos Creator bundles editor, engine, and multi-platform builds, but editor terms differ from the MIT engine source.", evidence_ids: ["ev-002"]}
    - {statement: "Its ecosystem is centred on Cocos services and mini-game platforms, unlike Unity's broader market.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:unity", relation: "alternative_to", status: "conditional", conditions: "Unity is a general-purpose editor-driven engine; Cocos Creator targets mobile/web/mini-game content with TypeScript scripting.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:godot", relation: "alternative_to", status: "conditional", conditions: "Godot is fully open-source with its editor; Cocos Creator pairs an MIT engine with Cocos-distributed editor tooling.", evidence_ids: ["ev-002"]}
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Cocos Creator scenes are scripted in TypeScript components attached to nodes."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_access"]
  trust_notes: "Review Cocos Creator editor licence terms for shipping, keep engine/editor versions patched, and vet asset-store content."
evidence:
  - {id: "ev-001", claim: "The Cocos engine is distributed under the MIT License in the cocos/cocos-engine repository on GitHub.", source_url: "https://github.com/cocos/cocos-engine/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Cocos Creator documentation describes the editor, scenes, components, TypeScript scripting, and publishing targets.", source_url: "https://docs.cocos.com/creator/manual/en", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official cocos/cocos-engine release 3.8.8 confirms latest stable version 3.8.8.", source_url: "https://github.com/cocos/cocos-engine/releases/tag/3.8.8", source_tier: "tier1_official_primary", version_scope: "3.8.8", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official cocos/cocos-engine releases page publishes the release history used for tracked majors."
    source_url: "https://github.com/cocos/cocos-engine/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Cocos Creator manual describes TypeScript scripting for scenes and components."
    source_url: "https://docs.cocos.com/creator/manual/en"
    source_tier: "tier1_official_primary"
    version_scope: "current"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable Creator/engine version was not verified in this revision; check the official Cocos releases."
  - "Creator editor licensing and revenue terms per release were not pinned in this revision."
spec:
  domain: "game_engine"
  primary_languages: ["TypeScript", "JavaScript"]
  rendering_or_execution_model: "Component scene-graph runtime rendered on WebGL/native backends"
  install_command: "Download Cocos Creator from https://www.cocos.com/en/creator-download"
  routing_model: null
  deployment_targets: ["ios", "android", "windows", "macos", "browser", "mini_games"]
  built_in_capabilities: ["visual_editor", "scene_graph", "component_system", "typescript_scripting", "asset_pipeline"]
---

# Cocos Creator

## Overview
Cocos Creator is a cross-platform game engine and editor for 2D and 3D games and interactive content. Scenes are built from nodes and components in the visual editor, gameplay is scripted in TypeScript or JavaScript, and builds target mobile, desktop, web, and mini-game platforms.

## When to use
- Mobile, web, and mini-game titles that want a visual editor plus TypeScript scripting.
- Teams building interactive content where one scene/component workflow ships to many platforms.

## When to avoid
- Code-only framework projects that do not want an editor or Cocos distribution terms.
- Console-first productions whose pipelines are centred on Unity or Unreal tooling.

## Installation and setup
Download Cocos Creator from the official Cocos site and create a project in the Creator hub:

```text
https://www.cocos.com/en/creator-download
```

Use the version recommended by the official manual for your target platforms.

## Configuration and usage
Attach a TypeScript component to a node and update it each frame:

```typescript
import { _decorator, Component } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('Spinner')
export class Spinner extends Component {
    @property speed = 90;
    update(deltaTime: number) { this.node.angle += this.speed * deltaTime; }
}
```

## Limitations and trade-offs
- The engine source is MIT-licensed, but Creator editor distribution terms must be reviewed separately.
- Mini-game and platform SDKs add per-target packaging and policy work.
- The third-party ecosystem is smaller and more Cocos-centric than Unity's.

## Security and trust
- Confirm editor licence terms before commercial shipping; do not assume engine MIT terms cover the editor binary.
- Vet asset-store packages and native extensions before importing them into projects.
- Keep Creator and engine patched; license claims are evidenced by ev-001 and product claims by ev-002.

## Version notes
- Cocos Creator versions in 3.x lines with engine releases tracked in cocos/cocos-engine.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | The Cocos engine is distributed under the MIT License in the cocos/cocos-engine repository on GitHub. | https://github.com/cocos/cocos-engine/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Cocos Creator documentation describes the editor, scenes, components, TypeScript scripting, and publishing targets. | https://docs.cocos.com/creator/manual/en | 2026-12-11 |

**Unknowns:** Exact latest stable Creator/engine version was not verified in this revision; check the official Cocos releases. Creator editor licensing and revenue terms per release were not pinned in this revision.
