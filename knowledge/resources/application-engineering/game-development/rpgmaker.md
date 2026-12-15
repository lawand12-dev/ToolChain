---
schema_version: "2.0.0"
id: "tech:rpgmaker"
record_revision: 2
kind: "developer_tool"
name: "RPG Maker"
aliases: ["RPG Maker MZ"]
summary: "Commercial game development tool and runtime for creating 2D role-playing games with a visual editor, event scripting, and exported playable builds."
primary_category: "application-engineering"
subcategory: "game-development"
tags: ["desktop"]
maintainer: {name: "Gotcha Games", type: "company", url: "https://www.rpgmakerweb.com"}
links: {official_site: "https://www.rpgmakerweb.com", documentation: "https://www.rpgmakerweb.com/support", repository: null, changelog: null, pricing: null, security_advisories: null}
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "paid"
  summary: "Commercial licences are sold per RPG Maker version; confirm exact edition and runtime terms before distribution."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Usage
      price_usd_month: null
      summary: 'One-time product licenses: RPG Maker MZ and MV $79.99 each, VX Ace $69.99, VX $59.99; sale pricing varies by promotion.'
platforms: ["windows", "macos", "linux"]
languages: ["JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "This record covers the RPG Maker series generally; editor features and export formats vary by version."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: 1.9.1
  lts: null
  tracked_majors: [{"major": "1", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You create 2D RPGs in a visual editor with maps, events, dialogue, and database-driven systems.", evidence_ids: ["ev-002"]}
    - {statement: "Your team wants RPG Maker playtesting and export workflows without building an engine.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You code a custom 3D engine or need low-level renderer control.", evidence_ids: ["ev-002"]}
    - {statement: "Your game must ship from a code-first repository pipeline.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "RPG Maker accelerates 2D RPG production visually, traded against proprietary tooling and series-specific runtimes.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:godot", relation: "alternative_to", status: "conditional", conditions: "Godot is an open-source code-first engine; RPG Maker is a proprietary visual 2D RPG creator.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:unity", relation: "alternative_to", status: "conditional", conditions: "Unity builds games across genres in C#; RPG Maker focuses on database-driven 2D RPGs.", evidence_ids: ["ev-002"]}
  - target_id: "tech:unreal"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are game engines with visual editors; RPG Maker focuses on database-driven 2D RPGs while Unreal targets high-end 3D games in C++."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_access"]
  trust_notes: "RPG Maker projects are local tool files: treat downloaded plugins and assets as trusted code, and confirm commercial runtime terms before selling exports."
evidence:
  - {id: "ev-001", claim: "RPG Maker is commercial proprietary software; exact licence terms per version were not pinned in this revision.", source_url: "https://www.rpgmakerweb.com", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official RPG Maker site presents RPG Maker tools for creating 2D RPG games with visual editing and exports.", source_url: "https://www.rpgmakerweb.com/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official RPG Maker site presents RPG Maker as commercial proprietary software for creating 2D RPGs."
    source_url: "https://www.rpgmakerweb.com/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official RPG Maker MZ product page presents RPG Maker MZ as the current RPG Maker editor in the series."
    source_url: "https://www.rpgmakerweb.com/products/rpg-maker-mz"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:rpgmaker: pricing.tiers (source: https://www.rpgmakerweb.com/products).'
    source_url: https://www.rpgmakerweb.com/products
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact current RPG Maker version features were not pinned; this record covers the series generally."
  - "Exact commercial edition and runtime distribution terms were not pinned in this revision."
spec:
  interface: "gui"
  install_methods: ["Download the installer from the official RPG Maker storefront", "Install through Steam"]
  primary_workflows: ["Build maps in the visual editor", "Create events and dialogue with optional JavaScript plugins", "Playtest and export games for target platforms"]
  offline_capable: true
  ci_integration: false
  lsp_or_ide_support: false
---
# RPG Maker

## Overview
RPG Maker is a series of game creation tools for 2D RPGs.
A visual editor builds maps, characters, and events.
Databases define items, skills, enemies, and troop behaviour.
Event commands script dialogue, choices, and battles.
Exports produce playable builds per supported platform.
Plugins extend behaviour, commonly with JavaScript.

For evaluation, compare RPG Maker against the fit, licence, and platform conditions recorded in the frontmatter.
Recorded platforms are ["windows", "macos", "linux"], with languages ["JavaScript"].
The decision usually turns on fit and operating cost rather than feature lists alone.

## When to use
- 2D RPG prototypes and full games built visually.
- Dialogue-heavy adventures driven by events and databases.
- Solo developers wanting playtest/export tooling included.
- Teams prototyping RPG systems before custom engines.
- See the fit evidence IDs in the frontmatter for the documented basis.

- Recorded licence position: spdx: null (see the licence evidence in the frontmatter).
- Platform fit: ["windows", "macos", "linux"] environments matching the languages listed above.

## When to avoid
- 3D or action-engine games needing custom rendering.
- Code-first teams requiring CI-driven builds.
- Commercial releases before confirming runtime licence terms.
- Games needing engines with large middleware ecosystems.

- Environments outside the recorded platforms need a different record or companion tooling.
- Teams that cannot accept the unknowns listed at the end of this record should verify them first.

## Installation and setup
Install RPG Maker from the official storefront or Steam,
accepting the licence for the exact version you buy:

```bash
# Install RPG Maker MZ (or your licensed version)
# from the official RPG Maker storefront or Steam.
```

Pin the exact version you deploy and record it with your lockfile or deployment manifest.
Verify downloads or packages come from the official source linked in the frontmatter.
Test the pinned build in staging before promoting it to production.
- Record the installation source and version in your project documentation.
- Keep a clean-environment reinstall in your release checklist.

## Configuration and usage
Author logic as events rather than engine code:

```text
Event: Innkeeper
  Show Text: Welcome to the inn. Stay for 100G?
  Choice: Yes / No
  Conditional Branch: Yes
    Common Event: Inn Rest
```
Playtest in the editor before exporting a build.
Review plugin code as trusted JavaScript.

- Keep secrets and credentials out of examples copied into production configuration.
- Re-test the pinned version after framework or runtime upgrades.
- Document the local setup so a second operator can reproduce the build.
Keep this example aligned with the pinned major documented in Version notes.

## Limitations and trade-offs
- Features and exports vary across RPG Maker versions.
- Commercial terms apply per version and edition.
- The runtime model constrains non-RPG genres.
- Plugin quality varies outside official channels.

- Exact current RPG Maker version features were not pinned; this record covers the series generally.
- Exact commercial edition and runtime distribution terms were not pinned in this revision.

## Security and trust
- RPG Maker editor projects are local files and trusted code.
- Review third-party plugins before enabling them in a project.
- Confirm commercial terms before distributing exported games.
- Licence claims are evidenced by ev-001; product claims by ev-002.

- Review the evidence links in the frontmatter before trusting licence or pricing claims.
- Re-check upstream advisories for the pinned version before each release.
- Treat the unknowns below as open checks, not as confirmed negatives.

## Version notes
- Pin the RPG Maker version used to author shipped games.
- Migrating projects between series versions is a project task.
- Exact current versions are not pinned where unverified; see Unknowns.
- Test exports per platform after tool updates.

- Review this record before the 180-day verification interval elapses.
- Major migrations should be rehearsed on a copy of real configuration first.
- Exact latest-stable versions are intentionally not invented where unverified.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | RPG Maker is proprietary commercial software; terms not pinned here. | https://www.rpgmakerweb.com | 2026-12-11 |
| `ev-002` | RPG Maker creates 2D RPGs with a visual editor and exports. | https://www.rpgmakerweb.com/ | 2026-12-11 |

**Unknowns:** Exact current RPG Maker version features were not pinned; this record covers the series generally.
Exact commercial edition and runtime distribution terms were not pinned in this revision.
