---
schema_version: "2.0.0"
id: "tech:monogame"
record_revision: 2
kind: "framework"
name: "MonoGame"
aliases: []
summary: "Open-source .NET game framework for building 2D and 3D games with C# on desktop, mobile, and consoles using the XNA-inspired API."
primary_category: "application-engineering"
subcategory: "game-development"
tags: ["open-source", "cross-platform", "desktop", "mobile", "frontend"]
maintainer: {name: "MonoGame contributors", type: "community", url: "https://www.monogame.net"}
external_ids: {github_repo: "MonoGame/MonoGame", purl: "pkg:nuget/MonoGame.Framework"}
links: {official_site: "https://www.monogame.net", documentation: "https://docs.monogame.net", repository: "https://github.com/MonoGame/MonoGame", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source framework."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "android", "ios"]
languages: ["C#"]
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
  latest_stable: "3.8.6.1"
  lts: null
  tracked_majors:
    - major: '3'
      status: current
      released_at: null
fit:
  use_when:
    - {statement: "You are writing a C# 2D or 3D game for desktop and mobile and want an XNA-inspired code-first framework.", evidence_ids: ["ev-002"]}
    - {statement: "You prefer explicit game-loop, content-pipeline, and SpriteBatch control over an editor-driven engine.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your team needs a visual editor, asset store, and console pipelines out of the box such as Unity provides.", evidence_ids: ["ev-002"]}
    - {statement: "Your primary target is browser/WebGPU deployment rather than native .NET builds.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "MonoGame is lightweight and programmer-friendly, but editors, tooling, and polish are assembled by you.", evidence_ids: ["ev-002"]}
    - {statement: "Console and mobile store pipelines require platform SDK work beyond the framework core.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:unity", relation: "alternative_to", status: "conditional", conditions: "Unity is an editor-driven multi-platform engine; MonoGame is a code-first C# framework without a bundled editor.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:godot", relation: "alternative_to", status: "conditional", conditions: "Godot bundles an editor and GDScript/C# support; MonoGame is a lower-level C# framework you build tooling around.", evidence_ids: ["ev-002"]}
  - target_id: "tech:dotnet-runtime"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "MonoGame games target .NET and are written in C#."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_access"]
  trust_notes: "MonoGame content pipelines process assets at build time; keep .NET SDK and NuGet packages patched and run only trusted content."
evidence:
  - {id: "ev-001", claim: "MonoGame is distributed under the MIT License in the MonoGame/MonoGame repository on GitHub.", source_url: "https://github.com/MonoGame/MonoGame/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official MonoGame documentation describes templates, the game loop, content pipeline, graphics, input, and platform targets.", source_url: "https://docs.monogame.net", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official MonoGame/MonoGame release v3.8.6.1 confirms latest stable version 3.8.6.1.", source_url: "https://github.com/MonoGame/MonoGame/releases/tag/v3.8.6.1", source_tier: "tier1_official_primary", version_scope: "3.8.6.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official MonoGame/MonoGame releases page publishes the versioned release history used for tracked majors."
    source_url: "https://github.com/MonoGame/MonoGame/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official MonoGame README describes MonoGame as a simple and powerful .NET framework for creating games using the C# programming language."
    source_url: "https://raw.githubusercontent.com/MonoGame/MonoGame/develop/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official MonoGame releases."
  - "Current console platform support and SDK requirements were not pinned in this revision."
spec:
  domain: "game_development"
  primary_languages: ["C#"]
  rendering_or_execution_model: "XNA-inspired game loop with SpriteBatch and GraphicsDevice"
  install_command: "dotnet new install MonoGame.Templates"
  routing_model: null
  deployment_targets: ["windows", "macos", "linux", "android", "ios", "consoles"]
  built_in_capabilities: ["spritebatch", "content_pipeline", "input", "audio", "3d_graphics"]
  starter_cli: "dotnet new mgdesktopgl"
---

# MonoGame

## Overview
MonoGame is an open-source .NET game framework implementing the XNA-inspired API in C#. Games subclass a game class with load, update, and draw phases, build assets through the MonoGame content pipeline, and ship native builds to desktop, mobile, and console platforms.

## When to use
- C# code-first 2D and 3D games where explicit control of the loop and content pipeline matters more than an editor.
- Developers continuing XNA-era designs on modern .NET runtime targets.

## When to avoid
- Teams that need Unity-scale editor tooling, asset stores, and turnkey console pipelines.
- Web-first games where browser engines deploy more naturally.

## Installation and setup
```bash
dotnet new install MonoGame.Templates
dotnet new mgdesktopgl -o MyGame
```

## Configuration and usage
```csharp
using Microsoft.Xna.Framework;
using Microsoft.Xna.Framework.Graphics;
public class Game1 : Game {
    private SpriteBatch _spriteBatch;
    public Game1() { _ = new GraphicsDeviceManager(this); }
    protected override void Draw(GameTime gameTime)
    {
        GraphicsDevice.Clear(Color.CornflowerBlue);
        _spriteBatch.Begin(); _spriteBatch.End();
        base.Draw(gameTime);
    }
}
```

## Limitations and trade-offs
- No bundled visual editor or scene tooling; you build or buy the workflow around the framework.
- Content pipeline and platform packaging are powerful but demand build discipline.
- The ecosystem is smaller than Unity's, especially for console certification paths.

## Security and trust
- Keep the .NET SDK, MonoGame packages, and content referenced from trusted sources patched and vetted.
- Native games run with full user privileges; audit mods and downloaded content packs.
- License claims are evidenced by ev-001 and product claims by ev-002.

## Version notes
- MonoGame versions semantically on the 3.8.x line; read upgrade notes for pipeline and .NET changes. Exact patches are not pinned here; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | MonoGame is distributed under the MIT License in the MonoGame/MonoGame repository on GitHub. | https://github.com/MonoGame/MonoGame/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official MonoGame documentation describes templates, the game loop, content pipeline, graphics, input, and platform targets. | https://docs.monogame.net | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official MonoGame releases. Current console platform support and SDK requirements were not pinned in this revision.
