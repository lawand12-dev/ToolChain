---
schema_version: "2.0.0"
id: "tech:construct3"
record_revision: 2
kind: "developer_tool"
name: "Construct 3"
aliases: []
summary: "Browser-based visual HTML5 game editor with event-sheet logic, built-in editing and debugging, and export to web, desktop, and mobile platforms."
primary_category: "application-engineering"
subcategory: "game-development"
tags: ["editor", "frontend", "cross-platform", "mobile", "desktop"]
maintainer: {name: "Scirra", type: "company", url: "https://www.construct.net"}
links: {official_site: "https://www.construct.net/en", documentation: "https://www.construct.net/en/make-games/manuals/construct-3", repository: null, changelog: null, pricing: null, security_advisories: null}
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "paid"
  summary: "Construct 3 is sold under Scirra subscription/licence plans; current prices, tiers, and export rights were not verified in this record."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Free Plan
      price_usd_month: 0
      summary: Free forever; limits include 500 players, 2 login providers, 10 MB storage, and 10 achievements.
    - name: Pro Plan
      price_usd_month: 19.9
      summary: $19.90+ USD/month (plus VAT); includes 50K players, 3 API keys, 50 GB storage, and 100,000 monthly translation characters. Additional capacity is charged monthly.
    - name: Business Plan
      price_usd_month: 99
      summary: $99+ USD/month (plus VAT); includes 500K players, 10 API keys, 500 GB storage, and 500,000 monthly translation characters. Additional capacity is charged monthly.
platforms: ["browser", "windows", "macos"]
languages: ["JavaScript"]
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
  latest_stable: "r506.4"
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "Creating 2D HTML5 games with visual event sheets in the browser, without writing a traditional code-first engine project.", evidence_ids: ["ev-002"]}
    - {statement: "Prototyping, game jams, and education where layouts, sprites, and behaviors are assembled visually and exported to web/mobile.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Large code-first 3D/console productions that need native C++ engines, deep Git workflows, and custom runtime code.", evidence_ids: ["ev-002"]}
    - {statement: "Teams unwilling to build the game logic model around Construct event sheets and its export/licence terms.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Construct 3 makes 2D games fast without coding, traded against proprietary editor lock-in and event-sheet scaling limits.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:godot", relation: "alternative_to", status: "conditional", conditions: "Godot is an open-source code-first 2D/3D engine with scenes and scripting; Construct 3 is a proprietary browser visual editor centered on event sheets.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:unity", relation: "alternative_to", status: "conditional", conditions: "Unity is a code-first multiplatform engine/editor; Construct 3 targets no-code HTML5 2D games built visually in the browser.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:phaser", relation: "alternative_to", status: "conditional", conditions: "Construct 3 and Phaser both target 2D browser games; Construct 3 uses a visual editor while Phaser is a code framework.", evidence_ids: ["ev-002"]}
security:
  execution_model: "mixed"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["browser_storage", "filesystem_access"]
  trust_notes: "Construct 3 projects and exported games run with browser/local privileges: keep the editor/export runtime updated, review third-party addons, and back up .c3p projects."
evidence:
  - {id: "ev-001", claim: "Construct.net presents Construct 3 as Scirra's visual HTML5 game editor; it is a proprietary commercial product, so no SPDX identifier is claimed in this record.", source_url: "https://www.construct.net/en", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Construct 3 manuals cover layouts, event sheets, behaviors, debugging, publishing, and exporting games.", source_url: "https://www.construct.net/en/make-games/manuals/construct-3", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version r506.4 confirmed via Official Construct 3 stable releases page lists 'Stable r506.4' at the top, ahead of r506.3/r506.2/r506 and the r495 line. (accessed 2026-12-12).", "source_url": "https://www.construct.net/en/make-games/releases/stable", "source_tier": "tier1_official_primary", "version_scope": "r506.4", "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official Construct page presents purchasing options for Construct 3 game development software."
    source_url: "https://www.construct.net/en/make-games/buy-construct"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:construct3: pricing.tiers (source: https://www.construct.net/en/game-services/pricing).'
    source_url: https://www.construct.net/en/game-services/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable editor release was not verified in this revision; check official Construct releases."
  - "Construct 3 subscription pricing, tiers, and export rights per plan were not verified here."
spec:
  interface: "browser"
  install_methods: ["browser", "desktop_download"]
  primary_workflows: ["visual_game_development", "event_sheet_logic", "html5_export"]
  config_files: []
  ci_integration: false
  offline_capable: null
  lsp_or_ide_support: null
---

# Construct 3

## Overview
Construct 3 is Scirra's browser-based visual game editor for 2D HTML5 games. Developers assemble layouts, sprites, and behaviors, then write logic as event sheets (conditions and actions) instead of traditional source code, preview in the browser, and export to web, desktop, and mobile targets.

## When to use
- No-code/low-code 2D games and rapid prototypes.
- Educators and jam teams building playable web games visually.

## When to avoid
- 3D, console, or deeply code-first engine productions.
- Large teams requiring conventional source control and CI for game logic.

## Installation and setup
Open Construct 3 in the browser from Construct.net (desktop apps are also offered by Scirra):
```bash
# Create/sign in to a Construct account at https://www.construct.net/en and open Construct 3 in your browser.
```

## Configuration and usage
Model logic as an event sheet (illustrative conditions/actions):

```text
System: On start  ->  Create object "Player" at (100, 100)
Keyboard: Left arrow pressed  ->  Player: Move left 8 pixels
Sprite: On collision with "Coin"  ->  Add 1 to score; Destroy Coin
```

## Limitations and trade-offs
- Proprietary editor/project format creates lock-in versus open engines.
- Event-sheet logic scales differently from code; large systems need disciplined sheet organization.
- Export/platform rights depend on Scirra plan terms you must verify.

## Security and trust
- Review third-party Construct addons before installing them into projects.
- Back up exported and source .c3p projects; exported games run in browsers/devices.
- License status is unknown in SPDX terms (see ev-001); product claims are evidenced by ev-002.

## Version notes
- Construct 3 is continuously updated by Scirra with editor releases; pin exported runtime behavior per shipped game.
- Exact release numbers are not pinned where unverified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Construct.net presents Construct 3 as Scirra's visual HTML5 game editor; it is a proprietary commercial product, so no SPDX identifier is claimed in this record. | https://www.construct.net/en | 2026-12-11 |
| `ev-002` | Official Construct 3 manuals cover layouts, event sheets, behaviors, debugging, publishing, and exporting games. | https://www.construct.net/en/make-games/manuals/construct-3 | 2026-12-11 |

**Unknowns:** Exact latest stable editor release was not verified in this revision; check official Construct releases. Construct 3 subscription pricing, tiers, and export rights per plan were not verified here.
