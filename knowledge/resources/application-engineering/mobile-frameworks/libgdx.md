---
schema_version: "2.0.0"
id: "tech:libgdx"
record_revision: 2
kind: "framework"
name: "libGDX"
aliases: ["libGDX framework"]
summary: "Java game-development framework for 2D/3D games on desktop, mobile, and web using OpenGL with scene, asset, input, and audio management."
primary_category: "application-engineering"
subcategory: "mobile-frameworks"
tags: ["open-source", "java", "cross-platform", "mobile", "desktop", "frontend"]
maintainer: {name: "libGDX contributors", type: "community", url: "https://libgdx.com"}
external_ids: {github_repo: "libgdx/libgdx", purl: "pkg:maven/com.badlogicgames.gdx/gdx"}
links: {official_site: "https://libgdx.com", documentation: "https://libgdx.com/dev", repository: "https://github.com/libgdx/libgdx", changelog: "https://github.com/libgdx/libgdx/releases", pricing: null, security_advisories: null}
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0-licensed open-source framework."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "android", "ios", "browser"]
languages: ["Java"]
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
  latest_stable: "1.14.2"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2013-11-03"
    - major: '1'
      status: current
      released_at: "2014-04-20"
fit:
  use_when:
    - {statement: "You are writing a Java 2D or 3D game for Android and desktop and want one OpenGL codebase with native backends.", evidence_ids: ["ev-002"]}
    - {statement: "You prefer code-first game development with Scene2D, asset management, and Box2D integration over a visual editor.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your team wants a visual editor, store-ready console pipelines, and non-code tooling such as Unity or Godot provides.", evidence_ids: ["ev-002"]}
    - {statement: "Your primary target is modern HTML5/WebGPU deployment rather than desktop and mobile native builds.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "libGDX gives low-level control and small native builds, but you assemble tooling, level editing, and packaging yourself.", evidence_ids: ["ev-002"]}
    - {statement: "Per-platform backends and Gradle setup demand Java-ecosystem build discipline.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:java", relation: "requires", status: "verified", conditions: "libGDX games are written in Java and built with Gradle/JVM tooling.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:unity", relation: "alternative_to", status: "conditional", conditions: "Unity is an editor-driven C# engine; libGDX is a code-first Java framework without a built-in editor.", evidence_ids: ["ev-002"]}
  - target_id: "tech:gradle"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "libGDX README describes setting up libGDX through Gradle so the build tool handles the framework."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_access"]
  trust_notes: "Load assets only from trusted sources and keep Gradle dependencies patched; native backends run with full app permissions."
evidence:
  - {id: "ev-001", claim: "libGDX is distributed under the Apache-2.0 License in the libgdx/libgdx repository on GitHub.", source_url: "https://github.com/libgdx/libgdx", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official libGDX documentation describes setup, Scene2D, assets, input, audio, and platform backends.", source_url: "https://libgdx.com/dev", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official libgdx/libgdx release 1.14.2 confirms latest stable version 1.14.2.", source_url: "https://github.com/libgdx/libgdx/releases/tag/1.14.2", source_tier: "tier1_official_primary", version_scope: "1.14.2", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official libgdx/libgdx releases page publishes the versioned release history used for tracked majors."
    source_url: "https://github.com/libgdx/libgdx/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official libGDX README states that thanks to Gradle you can easily set up libGDX without downloading the framework itself, with a build tool handling the framework."
    source_url: "https://github.com/libgdx/libgdx"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable gdx version was not verified in this revision; check the official libGDX releases."
  - "Current HTML5 backend status and browser support windows were not pinned in this revision."
spec:
  domain: "game_development"
  primary_languages: ["Java"]
  rendering_or_execution_model: "OpenGL-backed game loop with Scene2D and asset management"
  install_command: "Add com.badlogicgames.gdx:gdx to your Gradle build (see the libGDX setup guide)"
  routing_model: null
  deployment_targets: ["desktop", "android", "ios", "html5"]
  built_in_capabilities: ["scene2d", "asset_manager", "input", "audio", "box2d_integration"]
---

# libGDX

## Overview
libGDX is a Java game-development framework for 2D and 3D games. One OpenGL-based codebase runs on desktop, Android, iOS, and web backends, with Scene2D UI, an asset manager, input and audio systems, and optional Box2D physics.

## When to use
- Java code-first games targeting Android and desktop with one rendering and logic codebase.
- Teams comfortable building their own tooling around a low-level framework rather than an editor.

## When to avoid
- Projects that need a visual editor, console certification pipelines, or artist workflows from Unity/Godot.
- Web-first HTML5 games where a browser-native engine such as Phaser fits better.

## Installation and setup
Add the libGDX dependency to your Gradle build and generate platform projects with the libGDX setup tooling:

```gradle
dependencies { implementation "com.badlogicgames.gdx:gdx:1.12.1" }
```

## Configuration and usage
Extend the application adapter for the game loop:

```java
import com.badlogic.gdx.ApplicationAdapter;
import com.badlogic.gdx.graphics.Texture;
import com.badlogic.gdx.graphics.g2d.SpriteBatch;

public class Game extends ApplicationAdapter {
    private SpriteBatch batch;
    private Texture image;
    @Override public void create() { batch = new SpriteBatch(); image = new Texture("badlogic.jpg"); }
    @Override public void render() { batch.begin(); batch.draw(image, 0, 0); batch.end(); }
}
```

## Limitations and trade-offs
- No built-in visual editor: level editing, animation tooling, and packaging are DIY.
- Native backends per platform multiply build, signing, and testing work.
- The 3D story is capable but less batteries-included than dedicated 3D engines.

## Security and trust
- Pin Gradle dependency versions and keep native libraries updated.
- Treat downloaded mods and assets as untrusted data, never as code.
- License claims are evidenced by ev-001 and product claims by ev-002.

## Version notes
- libGDX versions like 1.12.x semantically; read CHANGES before upgrading backends.
- Exact latest-stable versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | libGDX is distributed under the Apache-2.0 License in the libgdx/libgdx repository on GitHub. | https://github.com/libgdx/libgdx | 2026-12-11 |
| `ev-002` | Official libGDX documentation describes setup, Scene2D, assets, input, audio, and platform backends. | https://libgdx.com/dev | 2026-12-11 |

**Unknowns:** Exact latest stable gdx version was not verified in this revision; check the official libGDX releases. Current HTML5 backend status and browser support windows were not pinned in this revision.
