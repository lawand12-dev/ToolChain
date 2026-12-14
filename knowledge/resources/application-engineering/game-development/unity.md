---
schema_version: "2.0.0"
id: "tech:unity"
record_revision: 1
kind: "developer_tool"
name: "Unity"
aliases: ["Unity Engine"]
summary: "Proprietary cross-platform game engine and editor for building 2D and 3D games with C# scripting, the Unity Editor, and PC, mobile, console, and web builds."
primary_category: "application-engineering"
subcategory: "game-development"
tags: ["cross-platform", "desktop", "mobile"]
maintainer: {name: "Unity", type: "company", url: "https://unity.com"}
links: {official_site: "https://unity.com", documentation: "https://docs.unity.com", repository: null, changelog: null, pricing: null, security_advisories: null}
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Proprietary engine with a free Personal tier and paid Pro and Enterprise licences; current revenue and seat terms were not verified in this record."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Personal
      price_usd_month: 0
      summary: Free; for hobbyists and small indie teams, gaming and entertainment applications only. Includes a 1,000 monthly credit allowance for Unity AI tools.
    - name: Pro
      price_usd_month: 210
      summary: $210 per month; billing basis is monthly, with no per-seat basis stated. Includes a 2,000 monthly credit allowance for Unity AI tools; required for businesses with over $200K in funding or annual revenue.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing; requires sales. Includes a 3,000 monthly credit allowance for Unity AI tools; required for businesses with more than $25M in annual revenue.
    - name: Unity Industry
      price_usd_month: null
      summary: Custom pricing; contact sales. Required for qualifying industry applications when company total finances exceed $1,000,000 USD.
platforms: ["linux", "macos", "windows", "ios", "android", "browser"]
languages: ["C#", "C++"]
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "6.3"
  lts: null
  tracked_majors: []
fit:
  use_when:
    - {statement: "You build 2D or 3D games and want a mature editor, asset pipeline, and multi-platform build targets in one engine.", evidence_ids: ["ev-002"]}
    - {statement: "You prefer C# gameplay scripting with MonoBehaviour components and a large asset-store ecosystem.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You require a fully open-source, royalty-free engine you can audit and modify end to end.", evidence_ids: ["ev-002"]}
    - {statement: "Your project is a desktop or web productivity app rather than a game or interactive 3D experience.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Unity's editor and build pipeline are polished, but licence fees and revenue thresholds can become a recurring cost.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:godot", relation: "alternative_to", status: "conditional", conditions: "Godot is a free open-source engine; Unity is proprietary with a larger commercial asset ecosystem.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Unity projects and packages run C# and native plugins with editor privileges: only open trusted projects and audit third-party assets."
evidence:
  - {id: "ev-001", claim: "Unity describes its engine and editor on the official Unity site under proprietary licence terms; no single SPDX licence expression applies.", source_url: "https://unity.com", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Unity documentation covers the Editor, MonoBehaviour scripting in C#, scenes, and building projects for target platforms.", source_url: "https://docs.unity.com", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 6.3 confirmed via Official Unity 6 support page: Unity 6.3 LTS is the current LTS release (supported until Dec 2027). See caveats in version-research.md. (accessed 2026-12-12).", "source_url": "https://unity.com/releases/unity-6/support", "source_tier": "tier1_official_primary", "version_scope": "6.3", "observed_at": "2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:unity: license.spdx (source: https://unity.com).'
    source_url: https://unity.com
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:unity: pricing.tiers (source: https://unity.com/products).'
    source_url: https://unity.com/products
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable editor version was not verified in this revision; check Unity Hub or the official Unity releases."
  - "Exact current Personal, Pro, and Enterprise licence thresholds and prices were not verified in this revision."
spec:
  interface: "gui"
  install_methods: ["Unity Hub installer downloaded from unity.com", "Editor version installed through Unity Hub"]
  primary_workflows: ["Create 2D and 3D projects in the Unity Editor", "Script gameplay with C# MonoBehaviour components", "Build and deploy to PC, mobile, console, and web targets"]
  config_files: ["ProjectSettings/ProjectSettings.asset", "Packages/manifest.json"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: true
---

# Unity

## Overview
Unity is a proprietary cross-platform game engine centred on the Unity Editor. Games are assembled from scenes, GameObjects, and MonoBehaviour components scripted in C#, then built for desktop, mobile, console, and web targets through the platform build pipeline.

## When to use
- 2D and 3D games needing one editor and many build targets.
- Teams valuing the Unity Asset Store, tutorials, and hiring pool.

## When to avoid
- Projects that must stay fully open-source or avoid per-seat and revenue-based licensing.
- Non-game productivity applications with no scene or rendering needs.

## Installation and setup
Install Unity Hub from unity.com, then install an editor version inside Unity Hub (macOS/Homebrew example):

```bash
brew install --cask unity-hub
# Open Unity Hub, sign in, and install a current LTS/supported editor version.
```

## Configuration and usage
A minimal C# gameplay component:

```csharp
using UnityEngine;

public class Spinner : MonoBehaviour
{
    void Update()
    {
        transform.Rotate(0f, 90f * Time.deltaTime, 0f);
    }
}
```

## Limitations and trade-offs
- Licence costs scale with revenue and seats, so budgeting must track Unity's current terms.
- Large projects accumulate package and asset dependencies that need version pinning and review.
- Editor upgrades can break custom tools and native plugins.

## Security and trust
- Unity projects and packages run C# and native plugins with editor privileges: only open trusted projects and audit third-party assets.
- Only open trusted Unity projects: scripts and editor extensions execute with your user privileges.
- Pin packages in Packages/manifest.json and audit third-party Asset Store code before importing it.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Unity ships LTS editor lines plus newer tech-stream releases; pin an editor version per project and test upgrades on a branch.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Unity describes its engine and editor on the official Unity site under proprietary licence terms; no single SPDX licence expression applies. | https://unity.com | 2026-12-11 |
| `ev-002` | Official Unity documentation covers the Editor, MonoBehaviour scripting in C#, scenes, and building projects for target platforms. | https://docs.unity.com | 2026-12-11 |

**Unknowns:** Exact latest stable editor version was not verified in this revision; check Unity Hub or the official Unity releases. Exact current Personal, Pro, and Enterprise licence thresholds and prices were not verified in this revision.
