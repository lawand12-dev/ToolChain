---
schema_version: "2.0.0"
id: "tech:stride"
record_revision: 2
kind: "developer_tool"
name: "Stride"
aliases: []
summary: "Open-source C# game engine with a cross-platform editor, scene system, and support for Windows, Linux, macOS, mobile, and virtual-reality targets built with .NET."
primary_category: "application-engineering"
subcategory: "game-development"
tags: ["open-source", "desktop", "cross-platform"]
maintainer: {name: "Stride contributors", type: "community", url: "https://www.stride3d.net"}
external_ids: {github_repo: "Stride3D/Stride"}
links: {official_site: "https://www.stride3d.net", documentation: "https://doc.stride3d.net/", repository: "https://github.com/Stride3D/Stride", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source engine in the Stride3D/Stride repository."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["windows", "linux", "macos", "android", "ios"]
languages: ["C#"]
software_status:
  state: "active"
  replaced_by: null
  note: "Stride is the maintained successor line to Xenko; pin editor and runtime versions together."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "4.4.3"
  lts: null
  tracked_majors: [{"major": "4", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "Your team writes C#/.NET and wants an open-source cross-platform game engine.", evidence_ids: ["ev-002"]}
    - {statement: "You want Stride scenes and scripts without Unity licence constraints.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need Unity's asset store and hiring pool at commercial scale.", evidence_ids: ["ev-002"]}
    - {statement: "Your team is standardized on GDScript or C++ engines.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Stride gives a .NET-native open-source engine, traded against a smaller ecosystem than Unity or Godot.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:unity", relation: "alternative_to", status: "conditional", conditions: "Unity is the larger commercial C# engine; Stride is the open-source .NET alternative.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:godot", relation: "alternative_to", status: "conditional", conditions: "Godot offers its own editor and scripting languages; Stride centres on C# and .NET.", evidence_ids: ["ev-002"]}
  - target_id: "tech:unreal"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Stride and Unreal Engine are both game engines; Stride is an open-source C# engine while Unreal is a commercial C++ engine."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: "NuGet"
  openssf_scorecard: null
  permissions_required: ["persistent_storage"]
  trust_notes: "Stride projects are local .NET code and scenes: review imported assets, keep signing keys out of source control, and pin NuGet/engine versions."
evidence:
  - {id: "ev-001", claim: "The Stride3D/Stride repository distributes Stride under the MIT License.", source_url: "https://github.com/Stride3D/Stride", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Stride documentation covers the editor, scenes, C# scripting, and deployment targets.", source_url: "https://doc.stride3d.net/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 4.4.3 confirmed via GitHub releases/latest redirects to tag releases/4.4.3 in official Stride3D/Stride repo. (accessed 2026-12-12).", "source_url": "https://github.com/Stride3D/Stride/releases/tag/releases/4.4.3", "source_tier": "tier1_official_primary", "version_scope": "4.4.3", "observed_at": "2026-12-12"}
unknowns:
  - "Exact latest stable Stride version was not verified in this revision; check official Stride releases."
  - "Exact latest stable Stride version was not verified in this revision; check the Stride releases."
spec:
  interface: "gui"
  install_methods: ["Install Stride via the Stride Launcher from stride3d.net", "Reference Stride NuGet packages in a .NET project"]
  primary_workflows: ["Create scenes and prefabs in the Stride Editor", "Script gameplay in C#", "Build desktop, mobile, and VR targets"]
  config_files: ["*.sdproj", "GameSettings asset"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: true
---
# Stride
## Overview
Stride is an open-source C# game engine for .NET.
The editor builds scenes, prefabs, and materials visually.
Gameplay is scripted in C# with scene components.
Targets include desktop, mobile, console, and VR platforms.
It is the successor line to Xenko.
## When to use
- Your team writes C#/.NET and wants an open-source cross-platform game engine.
- You want Stride scenes and scripts without Unity licence constraints.
- See the fit evidence IDs in the frontmatter for the documented basis.
## When to avoid
- You need Unity's asset store and hiring pool at commercial scale.
- Your team is standardized on GDScript or C++ engines.
## Installation and setup
Install Stride through the Stride Launcher, or reference its NuGet packages:
```bash
dotnet add package Stride.Engine
```
## Configuration and usage
A gameplay script component in C#:
```csharp
using Stride.Core;
using Stride.Engine;
public class Spinner : SyncScript
{
    public override void Update() { Entity.Transform.Rotation.Y += 0.01f; }
}
```
Attach the script to an entity in the editor scene.
## Limitations and trade-offs
- Ecosystem, tutorials, and asset store trail Unity.
- Editor and runtime versions must be pinned together.
- Platform targets need per-platform SDK setup.
- Imported assets become trusted project content.
## Security and trust
- Stride projects are local .NET code and scenes: review imported assets, keep signing keys out of source control, and pin NuGet/engine versions.
- License and pricing claims are evidenced by ev-001; product claims by ev-002.
## Version notes
- Pin the editor, engine NuGet packages, and .NET SDK together.
- Test builds per target after engine upgrades.
- Exact latest-stable versions are not pinned where unverified; see Unknowns.
## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | The Stride3D/Stride repository distributes Stride under the MIT License. | https://github.com/Stride3D/Stride | 2026-12-11 |
| `ev-002` | Official Stride documentation covers the editor, scenes, C# scripting, and deployment targets. | https://doc.stride3d.net/ | 2026-12-11 |
**Unknowns:** Exact latest stable Stride version was not verified in this revision; check official Stride releases. Exact latest stable Stride version was not verified in this revision; check the Stride releases.
