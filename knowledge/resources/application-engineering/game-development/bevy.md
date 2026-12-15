---
schema_version: "2.0.0"
id: "tech:bevy"
record_revision: 2
kind: "framework"
name: "Bevy"
aliases: ["Bevy Engine"]
summary: "Open-source Rust game engine built on an Entity Component System architecture with schedules, plugins, and 2D and 3D rendering for desktop and web."
primary_category: "application-engineering"
subcategory: "game-development"
tags: ["open-source", "rust", "cross-platform", "desktop", "webassembly", "memory-safe"]
maintainer: {name: "Bevy contributors", type: "community", url: "https://bevyengine.org"}
external_ids: {context7_id: "/bevyengine/bevy", crates_crate: "bevy", purl: "pkg:cargo/bevy", github_repo: "bevyengine/bevy"}
links: {official_site: "https://bevyengine.org", documentation: "https://docs.rs/bevy", repository: "https://github.com/bevyengine/bevy", changelog: "https://github.com/bevyengine/bevy/releases", pricing: null, security_advisories: null}
license:
  spdx: "MIT OR Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Dual MIT or Apache-2.0 licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "browser"]
languages: ["Rust"]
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
  latest_stable: "0.20.1"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2020-01-18"
fit:
  use_when:
    - {statement: "You build games in Rust and want an ECS-first engine with schedules, systems, and plugins.", evidence_ids: ["ev-002"]}
    - {statement: "You prefer data-oriented design and compile-time safety over scene-graph scripting.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a mature visual editor and asset marketplace on day one.", evidence_ids: ["ev-002"]}
    - {statement: "Your team is not ready to learn Rust borrow checking and ECS system ordering.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Bevy's ECS architecture scales well, but tooling and editor maturity trail established engines.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:rust", relation: "requires", status: "verified", conditions: "Bevy is a Rust framework built with Cargo; building games needs a Rust toolchain.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:godot", relation: "alternative_to", status: "conditional", conditions: "Godot offers a built-in editor and GDScript; Bevy is code-first Rust ECS with a smaller editor surface.", evidence_ids: ["ev-002"]}
  - target_id: "tech:threejs"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are open-source 3D engines; Bevy targets native Rust with an ECS-first design while three.js targets browser JavaScript rendering."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "crates.io"
  openssf_scorecard: null
  permissions_required: ["native_compiler_toolchain"]
  trust_notes: "Bevy games compile Rust code locally: audit unsafe blocks and third-party crates, and keep dependencies patched."
evidence:
  - {id: "ev-001", claim: "Bevy is distributed under dual MIT or Apache-2.0 licences in the bevyengine/bevy repository on GitHub.", source_url: "https://github.com/bevyengine/bevy/blob/HEAD/LICENSE-MIT", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Bevy documentation on docs.rs describes the App, plugins, ECS schedules, systems, and rendering crates of the Bevy engine.", source_url: "https://docs.rs/bevy", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official bevyengine/bevy release v0.20.1 confirms latest stable version 0.20.1 published 2026-10-28.", source_url: https://github.com/bevyengine/bevy/releases/tag/v0.20.1, source_tier: "tier1_official_primary", version_scope: "0.20.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official bevyengine/bevy releases publish the 0.x release history used for tracked majors."
    source_url: https://github.com/bevyengine/bevy/releases
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official three.js manual describes three.js as a JavaScript 3D library for WebGL rendering."
    source_url: https://threejs.org/manual/
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-15"
unknowns:
  - "Editor/tooling maturity per release was not pinned in this revision."
spec:
  domain: "game_engine"
  primary_languages: ["Rust"]
  rendering_or_execution_model: "ECS schedule-driven runtime: systems run in schedules on entities/components, with pluggable 2D/3D render plugins"
  install_command: "cargo add bevy"
  deployment_targets: ["linux", "macos", "windows", "browser"]
  built_in_capabilities: ["entity_component_system", "schedules", "2d_rendering", "3d_rendering", "asset_server", "input"]
  starter_cli: null
---

# Bevy

## Overview
Bevy is a Rust game engine built around an Entity Component System (ECS). You compose an App from plugins and schedules of systems that query entities and components; built-in plugins provide windowing, 2D/3D rendering, assets, audio, and input.

## When to use
- Rust-native games and simulations designed around ECS and data-oriented systems.
- Prototypes and tools that benefit from Rust compile-time safety.

## When to avoid
- Projects depending on a mature GUI editor and asset store.
- Teams without Rust experience who need script-first iteration.

## Installation and setup
Add Bevy to a Cargo project:

```bash
cargo new my_game && cd my_game
cargo add bevy
```

## Configuration and usage
A minimal Bevy app with the default plugin set:

```rust
use bevy::prelude::*;

fn main() {
    App::new()
        .add_plugins(DefaultPlugins)
        .run();
}
```

## Limitations and trade-offs
- Bevy's editor and scene tooling are younger than Godot's or Unity's built-ins.
- ECS schedules and system ordering require deliberate architecture from the start.
- Web (wasm) builds need additional packaging care for asset loading.

## Security and trust
- Bevy games compile Rust code locally: audit unsafe blocks and third-party crates, and keep dependencies patched.
- Audit unsafe code in dependencies and keep crates.io packages patched.
- Treat downloaded assets the same as any untrusted input in build pipelines.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Bevy moves fast: minor releases often carry breaking API changes and migration guides; pin a minor version per project.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Bevy is distributed under dual MIT or Apache-2.0 licences in the bevyengine/bevy repository on GitHub. | https://github.com/bevyengine/bevy/blob/HEAD/LICENSE-MIT | 2026-12-11 |
| `ev-002` | Official Bevy documentation on docs.rs describes the App, plugins, ECS schedules, systems, and rendering crates of the Bevy engine. | https://docs.rs/bevy | 2026-12-11 |

**Unknowns:** Editor/tooling maturity per release was not pinned in this revision.
