---
schema_version: "2.0.0"
id: "tech:unreal"
record_revision: 1
kind: "developer_tool"
name: "Unreal Engine"
aliases: ["Unreal Engine 5"]
summary: "Proprietary high-fidelity 3D game engine with a visual editor, Blueprint visual scripting, and a C++ gameplay framework for PC, console, mobile, and VR."
primary_category: "application-engineering"
subcategory: "game-development"
tags: ["cross-platform", "desktop", "mobile"]
maintainer: {name: "Epic Games", type: "company", url: "https://www.unrealengine.com"}
links: {official_site: "https://www.unrealengine.com", documentation: "https://dev.epicgames.com/documentation/en-us/unreal-engine", repository: null, changelog: null, pricing: null, security_advisories: null}
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "paid"
  summary: "Proprietary engine under Epic licence terms with royalty and subscription components for commercial releases; current terms were not verified in this record."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Grátis
      price_usd_month: null
      summary: Grátis; no fixed monthly price. For game developers (royalties apply from US$1 million in product gross revenue), linear products, educators, and educational institutions.
    - name: Baseado em royalties
      price_usd_month: null
      summary: 'Usage-based royalty: 5% of lifetime gross revenue directly attributable to the UE product above US$1 million; Epic Games Store sales are royalty-free. No seat purchase required.'
    - name: Baseado em assentos
      price_usd_month: null
      summary: US$1,850 annually per seat; no fixed monthly price shown. Applies to qualifying commercial use with revenue over US$10 million in the last 12 months; Epic Pro Support is an additional purchase for licensees with at least 10 seats.
platforms: ["linux", "macos", "windows", "ios", "android"]
languages: ["C++", "Blueprint"]
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: '5.7'
  lts: null
  tracked_majors: []
fit:
  use_when:
    - {statement: "You build high-fidelity 3D games, simulations, or arch-viz and need a powerful renderer and editor.", evidence_ids: ["ev-002"]}
    - {statement: "You want Blueprint visual scripting for designers plus a C++ gameplay framework for programmers.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a lightweight 2D engine or a fully open-source engine with no royalty obligations.", evidence_ids: ["ev-002"]}
    - {statement: "Your team cannot absorb the engine's compile times, binary size, or licence accounting.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Unreal delivers cinematic rendering and tooling, at the cost of heavier builds and proprietary licence terms.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:godot", relation: "alternative_to", status: "conditional", conditions: "Godot is free and open-source; Unreal Engine is proprietary and oriented to high-end 3D production.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:cpp", relation: "works_with", status: "verified", conditions: "Unreal Engine gameplay code is written in modern C++ and compiled into modules or plugins.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Unreal projects compile and run native C++ and Blueprint-linked code: only open trusted projects and review plugin source before building."
evidence:
  - {id: "ev-001", claim: "Epic Games describes Unreal Engine on its official site under proprietary licence terms; no single SPDX licence expression applies.", source_url: "https://www.unrealengine.com", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Unreal Engine documentation covers the editor, Blueprints, C++ gameplay framework, rendering, and platform deployment.", source_url: "https://dev.epicgames.com/documentation/en-us/unreal-engine", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:unreal: license.spdx (source: https://cdn2.unrealengine.com/unreal-engine-end-user-license-agreement-17-1-8a6db2bd5d2e.pdf).'
    source_url: https://cdn2.unrealengine.com/unreal-engine-end-user-license-agreement-17-1-8a6db2bd5d2e.pdf
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:unreal: versions.latest_stable (source: https://www.unrealengine.com/news/unreal-engine-5-7-is-now-available).'
    source_url: https://www.unrealengine.com/news/unreal-engine-5-7-is-now-available
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:unreal: pricing.tiers (source: https://www.unrealengine.com/license?lang=pt-BR).'
    source_url: https://www.unrealengine.com/license?lang=pt-BR
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable engine version was not verified in this revision; check the Epic Games Launcher or official Unreal releases."
  - "Exact current royalty, subscription, and seat terms for your revenue band were not verified in this revision."
spec:
  interface: "gui"
  install_methods: ["Epic Games Launcher from store.epicgames.com", "Source build via Git or Perforce for licence holders with a GitHub account linked to Epic"]
  primary_workflows: ["Author levels and assets in the Unreal Editor", "Script logic with Blueprints and C++ classes", "Package builds for PC, console, mobile, and VR platforms"]
  config_files: ["Config/DefaultEngine.ini", "Project/YourGame.uproject"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: true
---

# Unreal Engine

## Overview
Unreal Engine is Epic Games' proprietary 3D game engine. Projects use the Unreal Editor, Blueprint visual scripting, and a C++ Actor/Component gameplay framework, and they package to desktop, console, mobile, and VR targets with a high-end renderer.

## When to use
- High-fidelity 3D games, film/arch-viz, and simulations.
- Mixed designer/programmer teams using Blueprints plus C++.

## When to avoid
- Small 2D games that need a lightweight runtime and fast iteration.
- Projects requiring a fully open-source engine.

## Installation and setup
Install the Epic Games Launcher, then install Unreal Engine from its Unreal Engine tab:

```bash
# Download the Epic Games Launcher from https://store.epicgames.com/download
# In the Launcher, open the Unreal Engine tab and install the engine version for your project.
```

## Configuration and usage
A minimal C++ actor that logs on begin-play:

```cpp
#include "GameFramework/Actor.h"
#include "Engine/Engine.h"

void AActor::BeginPlay()
{
    Super::BeginPlay();
    UE_LOG(LogTemp, Warning, TEXT("Actor ready"));
}
```

## Limitations and trade-offs
- Royalty or subscription terms apply to commercial releases, so finance must track the current Epic terms.
- C++ module builds and shader compilation are slower and heavier than lightweight engines.
- Source access for licence holders still requires Epic/GitHub account linking.

## Security and trust
- Unreal projects compile and run native C++ and Blueprint-linked code: only open trusted projects and review plugin source before building.
- Only open trusted .uproject files: plugins and editor modules run native code on your machine.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Unreal Engine releases new major/minor lines yearly in recent practice; pin an engine version per project and read upgrade notes before migrating.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Epic Games describes Unreal Engine on its official site under proprietary licence terms; no single SPDX licence expression applies. | https://www.unrealengine.com | 2026-12-11 |
| `ev-002` | Official Unreal Engine documentation covers the editor, Blueprints, C++ gameplay framework, rendering, and platform deployment. | https://dev.epicgames.com/documentation/en-us/unreal-engine | 2026-12-11 |

**Unknowns:** Exact latest stable engine version was not verified in this revision; check the Epic Games Launcher or official Unreal releases. Exact current royalty, subscription, and seat terms for your revenue band were not verified in this revision.
