---
schema_version: "2.0.0"
id: "tech:cryengine"
record_revision: 2
kind: "developer_tool"
name: "CryEngine"
aliases: ["CRYENGINE"]
summary: "C++ 3D game engine and Sandbox editor from Crytek providing real-time rendering, level design, physics, animation, and multiplatform game deployment."
primary_category: "application-engineering"
subcategory: "game-development"
tags: ["desktop", "cross-platform", "source-available", "components"]
maintainer: {name: "Crytek", type: "company", url: "https://www.cryengine.com"}
links: {official_site: "https://www.cryengine.com", documentation: "https://docs.cryengine.com/", repository: null, changelog: null, pricing: null, security_advisories: null}
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "CRYENGINE source is available under the CRYENGINE license agreement from Crytek; exact current commercial/revenue terms were not verified in this record."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Usage
      price_usd_month: null
      summary: Use CRYENGINE for free; 5% royalty applies when you ship your project, with your first $5K annual revenue per project royalty-free.
platforms: ["windows", "linux", "macos"]
languages: ["C++"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "CRYENGINE is treated as maintenance-stage here; verify current Crytek release, licensing, and platform support before committing new large projects."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: '5.6'
  lts: null
  tracked_majors: [{"major": "5", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "Maintaining existing CRYENGINE titles or building C++ 3D games around Sandbox level/gameplay entity workflows.", evidence_ids: ["ev-002"]}
    - {statement: "Large outdoor/single-player worlds where Crytek's renderer and editor pipeline already fit the team.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "New projects that need a clearly active engine roadmap, current console/platform support, and predictable licensing; CRYENGINE is maintenance-stage here.", evidence_ids: ["ev-002"]}
    - {statement: "Teams expecting Unity/Unreal asset-store ecosystems and hiring depth.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "CRYENGINE offers a mature C++ renderer/editor, traded against maintenance-stage status, source licence terms, and a smaller ecosystem.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:unity", relation: "alternative_to", status: "conditional", conditions: "Unity is an actively developed C# multiplatform engine/editor with a large asset ecosystem; CRYENGINE is a Crytek C++ engine treated as maintenance-stage here.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:unreal", relation: "alternative_to", status: "conditional", conditions: "Unreal Engine is an actively developed C++ engine with broad platform support; CRYENGINE centers on Crytek's Sandbox pipeline under its own licence.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:godot", relation: "alternative_to", status: "conditional", conditions: "CRYENGINE and Godot are both 3D game engines; CRYENGINE is Crytek's C++ engine while Godot is open source.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_access", "network_socket"]
  trust_notes: "CRYENGINE editor and built games are native code under Crytek source terms: audit engine/plugin code, satisfy the CRYENGINE license, and keep builds/toolchains patched."
evidence:
  - {id: "ev-001", claim: "CRYENGINE is presented by Crytek at cryengine.com as its source-available 3D engine under the CRYENGINE license agreement, so no SPDX identifier is claimed in this record.", source_url: "https://www.cryengine.com", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official CRYENGINE documentation covers installation, Sandbox, entities/components, rendering, physics, animation, and building games.", source_url: "https://docs.cryengine.com/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official pricing page states: Use CRYENGINE for free; 5% royalty applies when you ship a project, with first $5K annual revenue per project royalty-free, per official Crytek homepage. (accessed 2026-12-12).", "source_url": "https://www.cryengine.com/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official CRYENGINE site presents CRYENGINE licensing and royalty terms for shipping games."
    source_url: "https://www.cryengine.com"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:cryengine: pricing.tiers (source: https://www.cryengine.com/).'
    source_url: https://www.cryengine.com/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable engine release was not verified in this revision; check official CRYENGINE releases."
  - "Current CRYENGINE licensing/revenue terms and platform support horizon were not pinned beyond maintenance status."
spec:
  interface: "gui"
  install_methods: ["crytek_launcher_download"]
  primary_workflows: ["3d_game_development", "level_design", "real_time_rendering"]
  config_files: []
  ci_integration: null
  offline_capable: true
  lsp_or_ide_support: true
---

# CryEngine

## Overview
CRYENGINE is Crytek's C++ 3D game engine and Sandbox editor. Teams build levels and gameplay entities/components in Sandbox, extend systems in C++, and ship PC/console games with Crytek rendering, physics, and animation systems. This record treats CRYENGINE as maintenance-stage and source-available under Crytek terms rather than OSI open source.

## When to use
- Existing CRYENGINE games and C++ teams committed to Sandbox.
- 3D worlds already built around Crytek entity workflows.

## When to avoid
- New engines bets requiring active roadmap and broad current platform support.
- Teams that cannot accept CRYENGINE license terms or smaller ecosystem hiring.

## Installation and setup
Get CRYENGINE from the Crytek Launcher or build the published source, then open Sandbox:
```bash
# Download CRYENGINE via the Crytek Launcher from https://www.cryengine.com/.
```

## Configuration and usage
Typical project flow in Sandbox/engine terms:

```text
# 1. Create/open a level in Sandbox and place terrain, entities, and lighting.
# 2. Implement C++ gameplay components for the chosen entities.
# 3. Build the game target and test the exported executable per platform.
```

## Limitations and trade-offs
- Maintenance-stage status raises roadmap, platform, and hiring risk for new projects.
- Source-available Crytek terms are not an OSI licence; legal review is required.
- Ecosystem, tutorials, and plugins are smaller than Unity/Unreal.

## Security and trust
- Read the CRYENGINE license agreement from Crytek before redistributing builds.
- Audit native plugins/engine modifications like first-party code and patch toolchains.
- License status is unknown in SPDX terms (see ev-001); product claims are evidenced by ev-002; maintenance status is noted honestly above.

## Version notes
- CRYENGINE releases engine versions through Crytek channels; pin an engine build and archive its installer/source for shipped titles.
- Exact latest-stable build numbers are not pinned where unverified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | CRYENGINE is presented by Crytek at cryengine.com as its source-available 3D engine under the CRYENGINE license agreement, so no SPDX identifier is claimed in this record. | https://www.cryengine.com | 2026-12-11 |
| `ev-002` | Official CRYENGINE documentation covers installation, Sandbox, entities/components, rendering, physics, animation, and building games. | https://docs.cryengine.com/ | 2026-12-11 |

**Unknowns:** Exact latest stable engine release was not verified in this revision; check official CRYENGINE releases. Current CRYENGINE licensing/revenue terms and platform support horizon were not pinned beyond maintenance status.
