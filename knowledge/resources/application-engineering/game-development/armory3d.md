---
schema_version: "2.0.0"
id: "tech:armory3d"
record_revision: 2
kind: "developer_tool"
name: "Armory3D"
aliases: []
summary: "Open-source 3D game engine that builds games from Blender scenes, exporting to Krom, HTML5, native desktop, and mobile targets with an immediate Blender-first workflow."
primary_category: "application-engineering"
subcategory: "game-development"
tags: ["open-source", "desktop", "cross-platform"]
maintainer: {name: "Armory3D contributors", type: "community", url: "https://armory3d.org"}
external_ids: {github_repo: "armory3d/armory"}
links: {official_site: "https://armory3d.org", documentation: "https://armory3d.org/manual/", repository: "https://github.com/armory3d/armory", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source engine in the armory3d/armory repository."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["Haxe"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "Armory3D is in maintenance: the legacy repository was split out and releases are infrequent, so check activity before committing a project."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "26.11"
  lts: null
  tracked_majors:
    - major: '18'
      status: eol
      released_at: '2018-02-26'
    - major: '19'
      status: eol
      released_at: '2019-08-07'
      snapshot_path: "knowledge/versions/tech-armory3d/19.md"
      migration_url: "https://api.github.com/repos/armory3d/armory/releases?per_page=100&page=1"
    - major: '20'
      status: eol
      released_at: '2020-01-03'
      snapshot_path: "knowledge/versions/tech-armory3d/20.md"
      migration_url: "https://api.github.com/repos/armory3d/armory/releases?per_page=100&page=1"
    - major: '21'
      status: eol
      released_at: '2021-10-04'
      snapshot_path: "knowledge/versions/tech-armory3d/21.md"
      migration_url: "https://api.github.com/repos/armory3d/armory/releases?per_page=100&page=1"
    - major: '23'
      status: eol
      released_at: '2023-08-14'
      snapshot_path: "knowledge/versions/tech-armory3d/23.md"
      migration_url: "https://api.github.com/repos/armory3d/armory/releases?per_page=100&page=1"
    - major: '26'
      status: current
      released_at: '2026-09-03'
fit:
  use_when:
    - {statement: "You author scenes in Blender and want Armory exports to Krom, HTML5, or native targets.", evidence_ids: ["ev-002"]}
    - {statement: "You maintain an existing Armory project built around Blender scenes.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You are starting a large commercial game; Unity/Godot ecosystems are deeper.", evidence_ids: ["ev-002"]}
    - {statement: "You need frequent engine releases; Armory upstream is in maintenance.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Armory3D keeps work inside Blender with tiny exports, traded against a maintenance-mode engine and smaller tooling.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:unity", relation: "alternative_to", status: "conditional", conditions: "Unity is a full commercial engine and editor; Armory3D builds games from Blender scenes.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:godot", relation: "alternative_to", status: "conditional", conditions: "Godot ships its own editor and node system; Armory3D reuses Blender as the editor.", evidence_ids: ["ev-002"]}
  - target_id: "tech:blender"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Armory3D builds games from Blender scenes per the official engine page."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["persistent_storage"]
  trust_notes: "Armory3D builds run locally from Blender scenes: treat .blend files and imported assets as trusted content, and pin SDK and Blender versions together."
evidence:
  - {id: "ev-001", claim: "The armory3d/armory repository distributes Armory3D under the MIT License.", source_url: "https://github.com/armory3d/armory", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official Armory3D site presents an open-source 3D engine focused on portability and Blender integration.", source_url: "https://armory3d.org/engine/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official armory3d/armory release 26.11 confirms latest stable version 26.11.", source_url: "https://github.com/armory3d/armory/releases/tag/26.11", source_tier: "tier1_official_primary", version_scope: "26.11", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official armory3d/armory releases page publishes versioned Armory releases used for tracked majors."
    source_url: "https://github.com/armory3d/armory/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official armory3d/armory releases page lists versioned Armory releases."
    source_url: "https://github.com/armory3d/armory/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Armory3D engine page presents Armory as an open-source 3D game engine to create games in Blender."
    source_url: "https://armory3d.org/engine/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable Armory3D version was not verified in this revision; check official Armory3D releases."
  - "Exact latest stable Armory3D SDK release was not verified in this revision; check armory3d.org downloads."
spec:
  interface: "gui"
  install_methods: ["Download the Armory3D SDK zip from armory3d.org", "Install the Armory Blender addon from the SDK"]
  primary_workflows: ["Author scenes and logic in Blender", "Build Krom, HTML5, and native targets", "Iterate with immediate playback"]
  config_files: ["*.blend scenes", "Armory addon preferences"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---
# Armory3D
## Overview
Armory3D is a 3D game engine built around Blender.
Scenes, materials, and logic live in `.blend` files.
The addon exports to Krom, HTML5, and native targets.
Game logic uses nodes and Haxe scripting.
Upstream is in maintenance with infrequent releases.
## When to use
- You author scenes in Blender and want Armory exports to Krom, HTML5, or native targets.
- You maintain an existing Armory project built around Blender scenes.
- See the fit evidence IDs in the frontmatter for the documented basis.
## When to avoid
- You are starting a large commercial game; Unity/Godot ecosystems are deeper.
- You need frequent engine releases; Armory upstream is in maintenance.
## Installation and setup
Download the SDK, then enable the addon inside Blender:
```bash
unzip armory3d-sdk.zip -d ~/armory3d
# Blender: Edit > Preferences > Add-ons > Install armory.py from the SDK
```
## Configuration and usage
In Blender, set the render engine to Armory and press play:
```text
Render Engine: Armory3D
Scene > Armory > Build & Play (Krom)
Export targets: Windows / Linux / macOS / HTML5 / Android
```
Your Blender scene becomes the playable game definition.
## Limitations and trade-offs
- Maintenance-mode upstream; check releases before committing.
- Blender version compatibility gates the addon.
- No dedicated game editor beyond Blender.
- Asset pipeline depth trails Unity and Godot.
## Security and trust
- Armory3D builds run locally from Blender scenes: treat .blend files and imported assets as trusted content, and pin SDK and Blender versions together.
- License and pricing claims are evidenced by ev-001; product claims by ev-002.
## Version notes
- Pin the Armory SDK with a supported Blender version.
- Re-test exports per target after Blender upgrades.
- Exact latest-stable versions are not pinned where unverified; see Unknowns.
## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | The armory3d/armory repository distributes Armory3D under the MIT License. | https://github.com/armory3d/armory | 2026-12-11 |
| `ev-002` | The official Armory3D site presents an open-source 3D engine focused on portability and Blender integration. | https://armory3d.org/engine/ | 2026-12-11 |
**Unknowns:** Exact latest stable Armory3D version was not verified in this revision; check official Armory3D releases. Exact latest stable Armory3D SDK release was not verified in this revision; check armory3d.org downloads.
