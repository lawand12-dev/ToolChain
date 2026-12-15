---
schema_version: "2.0.0"
id: "tech:gbstudio"
record_revision: 3
kind: "developer_tool"
name: "GB Studio"
aliases: []
summary: "Open-source visual game development tool for creating retro Game Boy and Game Boy Color games with scenes, actors, dialogue, and exported ROM builds."
primary_category: "application-engineering"
subcategory: "game-development"
tags: ["open-source", "desktop", "cross-platform"]
maintainer: {name: "GB Studio contributors", type: "community", url: "https://www.gbstudio.io"}
external_ids: {github_repo: "chrismaltby/gbstudio"}
links: {official_site: "https://www.gbstudio.io", documentation: "https://github.com/chrismaltby/gb-studio/blob/HEAD/README.md", repository: "https://github.com/chrismaltby/gb-studio", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source desktop tool."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "GB Studio exports Game Boy ROMs; pin the editor version used to build shipped ROMs."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: 4.3.3
  lts: null
  tracked_majors: [{"major": "4", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You create retro Game Boy or Game Boy Color games in a visual editor with scenes, actors, and dialogue.", evidence_ids: ["ev-002"]}
    - {statement: "Your project targets exported ROM builds rather than modern web or mobile engines.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You build modern 3D or high-resolution games; a general engine fits better.", evidence_ids: ["ev-002"]}
    - {statement: "Your game targets web deployment instead of Game Boy ROMs.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "GB Studio specialises in retro Game Boy production visually, traded against narrow platform and resolution targets.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:godot", relation: "alternative_to", status: "conditional", conditions: "Godot is a general-purpose open-source engine; GB Studio focuses solely on Game Boy style games.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:defold", relation: "alternative_to", status: "conditional", conditions: "Defold is a general 2D/3D engine; GB Studio exports retro Game Boy ROMs from a visual editor.", evidence_ids: ["ev-002"]}
  - target_id: "tech:unity"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Unity is a general-purpose commercial 3D engine, while GB Studio is a visual editor focused on retro Game Boy ROM exports."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-004"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_access"]
  trust_notes: "GB Studio projects are local files: review imported scripts and assets as trusted content, and keep exported ROM builds reproducible by pinning the editor version."
evidence:
  - {id: "ev-001", claim: "The chrismaltby/gbstudio repository distributes GB Studio under the MIT License.", source_url: "https://github.com/chrismaltby/gbstudio", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official GB Studio site presents GB Studio for creating Game Boy games with a visual editor and ROM exports.", source_url: "https://www.gbstudio.io/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official chrismaltby/gb-studio release v4.3.3 confirms GB Studio latest stable version 4.3.3."
    source_url: "https://github.com/chrismaltby/gb-studio/releases/tag/v4.3.3"
    source_tier: "tier1_official_primary"
    version_scope: "4.3.3"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official Unity site describes Unity as a real-time 3D engine for games and interactive experiences."
    source_url: "https://unity.com/products/unity-engine"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable GB Studio version was not pinned in this revision; check official GB Studio releases."
  - "Exact export targets per GB Studio version were not pinned in this revision."
spec:
  interface: "gui"
  install_methods: ["Download desktop builds from GB Studio releases", "Install from itch.io"]
  primary_workflows: ["Create scenes and actors visually", "Author dialogue and events for retro scenarios", "Export Game Boy ROM builds"]
  offline_capable: true
  ci_integration: false
  lsp_or_ide_support: false
---
# GB Studio

## Overview
GB Studio is a visual tool for retro handheld games.
Scenes, actors, and backgrounds are placed in the editor.
Dialogue and events script interaction without engine code.
Exports target Game Boy and Game Boy Color style ROMs.
Sprite and music assets follow retro hardware limits.
The editor is a desktop application.

For evaluation, compare GB Studio against the fit, licence, and platform conditions recorded in the frontmatter.
Recorded platforms are ["linux", "macos", "windows"], with languages ["TypeScript", "JavaScript"].
The decision usually turns on fit and operating cost rather than feature lists alone.

## When to use
- Game Boy and Game Boy Color style hobby games.
- Visual scene and dialogue authoring for retro constraints.
- Jam games needing exported ROMs quickly.
- Teams prototyping 8-bit adventures without a full engine.
- See the fit evidence IDs in the frontmatter for the documented basis.

- Recorded licence position: spdx: "MIT" (see the licence evidence in the frontmatter).
- Platform fit: ["linux", "macos", "windows"] environments matching the languages listed above.

## When to avoid
- Modern 3D, HD 2D, or web-first games.
- Games needing general engine physics or networking.
- Projects that cannot accept retro hardware limits.
- CI-heavy pipelines requiring headless engine builds.

- Environments outside the recorded platforms need a different record or companion tooling.
- Teams that cannot accept the unknowns listed at the end of this record should verify them first.

## Installation and setup
Install GB Studio for your operating system
from its official releases:

```bash
# Download the GB Studio desktop build for your OS
# from gbstudio.io releases, then launch the editor.
```

Pin the exact version you deploy and record it with your lockfile or deployment manifest.
Verify downloads or packages come from the official source linked in the frontmatter.
Test the pinned build in staging before promoting it to production.
- Record the installation source and version in your project documentation.
- Keep a clean-environment reinstall in your release checklist.

## Configuration and usage
Author a scene as placed actors and events:

```text
Scene: Village
  Background: village.png
  Actor: Elder at (8, 5)
  On Interact -> Dialogue:
    "Welcome to the village."
```
Preview the scene in the editor playtest view.
Export a ROM only from the pinned editor version.

- Keep secrets and credentials out of examples copied into production configuration.
- Re-test the pinned version after framework or runtime upgrades.
- Document the local setup so a second operator can reproduce the build.
Keep this example aligned with the pinned major documented in Version notes.

## Limitations and trade-offs
- Retro resolution and hardware limits are intentional.
- Targets are Game Boy family ROMs, not modern stores.
- Visual authoring limits complex custom systems.
- Editor version changes can affect exported ROMs.

- Exact latest stable GB Studio version was not pinned in this revision; check official GB Studio releases.
- Exact export targets per GB Studio version were not pinned in this revision.

## Security and trust
- GB Studio projects run as trusted local editor files.
- Review imported scripts and assets before sharing projects.
- Pin the editor version that builds shipped ROMs.
- License claims are evidenced by ev-001; product claims by ev-002.

- Review the evidence links in the frontmatter before trusting licence or pricing claims.
- Re-check upstream advisories for the pinned version before each release.
- Treat the unknowns below as open checks, not as confirmed negatives.

## Version notes
- Pin the GB Studio editor version per project.
- Check export-target changes between editor releases.
- Exact latest versions are not pinned where unverified; see Unknowns.
- Keep ROM builds reproducible from project backups.

- Review this record before the 180-day verification interval elapses.
- Major migrations should be rehearsed on a copy of real configuration first.
- Exact latest-stable versions are intentionally not invented where unverified.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | GB Studio is MIT-licensed in chrismaltby/gbstudio. | https://github.com/chrismaltby/gbstudio | 2026-12-11 |
| `ev-002` | GB Studio creates Game Boy games with visual editing and ROM exports. | https://www.gbstudio.io/ | 2026-12-11 |

**Unknowns:** Exact latest stable GB Studio version was not pinned in this revision; check official GB Studio releases.
Exact export targets per GB Studio version were not pinned in this revision.
