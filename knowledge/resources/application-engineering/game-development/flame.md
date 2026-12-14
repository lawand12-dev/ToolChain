---
schema_version: "2.0.0"
id: "tech:flame"
record_revision: 1
kind: "library"
name: "Flame (game engine)"
aliases: ["Flame"]
summary: "Flutter-based 2D game engine written in Dart providing a game loop, components, sprites, effects, and input for mobile, desktop, and web."
primary_category: "application-engineering"
subcategory: "game-development"
tags: ["open-source", "dart", "mobile", "frontend"]
maintainer: {name: "Flame Engine contributors", type: "community", url: "https://flame-engine.org"}
external_ids: {github_repo: "flame-engine/flame"}
links: {official_site: "https://flame-engine.org", documentation: "https://docs.flame-engine.org/", repository: "https://github.com/flame-engine/flame", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["browser", "ios", "android", "linux", "macos", "windows"]
languages: ["Dart"]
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
  latest_stable: 1.38.2
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2017-12-22"
    - major: '1'
      status: current
      released_at: "2021-12-11"
fit:
  use_when:
    - {statement: "You build 2D games in Dart/Flutter and want a component game loop with sprites, collision, and effects.", evidence_ids: ["ev-002"]}
    - {statement: "You reuse Flutter widgets and tooling while shipping games to mobile, desktop, and web.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your game is 3D, or your team works in Unreal/Unity/TypeScript engines instead of Dart/Flutter.", evidence_ids: ["ev-002"]}
    - {statement: "You need a general app framework rather than a game engine layer inside Flutter.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Flame fits Flutter/Dart teams perfectly, but it is a 2D engine: 3D or editor-heavy workflows need another engine.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:flutter", relation: "requires", status: "verified", conditions: "Flame is a Flutter-based game engine package built on Flutter widgets and rendering.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:dart", relation: "requires", status: "verified", conditions: "Flame is written in Dart and added to Flutter projects as a Dart package.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:threejs", relation: "alternative_to", status: "conditional", conditions: "Three.js targets WebGL 3D in TypeScript; Flame targets 2D Flutter games in Dart.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "Pub"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Flame runs game code/assets inside the Flutter app; load only trusted assets and keep flame/flutter packages patched."
evidence:
  - {id: "ev-001", claim: "Flame is distributed under the MIT License in the flame-engine/flame repository on GitHub.", source_url: "https://github.com/flame-engine/flame/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Flame documentation covers creating a game, the game loop, components, sprites, input, and effects in Dart/Flutter.", source_url: "https://docs.flame-engine.org/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:flame: versions.tracked_majors (source: https://github.com/flame-engine/flame/releases).'
    source_url: https://github.com/flame-engine/flame/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:flame: versions.latest_stable (source: https://pub.dev/packages/flame).'
    source_url: https://pub.dev/packages/flame
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official Flame releases."
  - "Compatibility pinning between Flame majors and Flutter versions was not verified in this revision."
spec:
  package_ecosystem: "pub"
  package_name: "flame"
  install_command: "flutter pub add flame"
  module_formats: ["dart"]
  typescript_types: "none"
---

# Flame (game engine)

## Overview
Flame is a Flutter-based 2D game engine written in Dart. It provides a game loop, component system, sprite and animation handling, collision detection, particles/effects, camera, and input on top of Flutter rendering for mobile, desktop, and web games.

## When to use
- 2D Flutter/Dart games: arcade, puzzle, platformer, and casual titles.
- Teams already shipping Flutter apps who want game capabilities in the same stack.

## When to avoid
- 3D games or projects standardised on Unity/Unreal/web engines.
- Non-game Flutter apps where plain widgets suffice.

## Installation and setup
Add Flame to a Flutter project with pub:
```bash
flutter create my_game
cd my_game
flutter pub add flame
```

## Configuration and usage
Boot a minimal Flame game inside a Flutter widget:
```dart
import "package:flame/game.dart";
import "package:flame/components.dart";
import "package:flutter/widgets.dart";

class HelloGame extends FlameGame {
  @override
  Future<void> onLoad() async {
    add(TextComponent(text: "Hello Flame", position: Vector2(100, 100)));
  }
}

void main() => runApp(GameWidget(game: HelloGame()));
```

## Limitations and trade-offs
- 2D-only focus; 3D rendering requires a different engine.
- Flame majors track Flutter/Dart changes; upgrade both together.
- Performance depends on component counts and asset preloading discipline.

## Security and trust
- Flame runs game code/assets inside the Flutter app; load only trusted assets and keep flame/flutter packages patched.
- Bundle only trusted assets; Flame has no built-in marketplace or remote-code channel to trust blindly.
- License claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Flame versions semantically and tracks Flutter; pin Flame and Flutter versions together in pubspec.lock.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Flame is distributed under the MIT License in the flame-engine/flame repository on GitHub. | https://github.com/flame-engine/flame/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Flame documentation covers creating a game, the game loop, components, sprites, input, and effects in Dart/Flutter. | https://docs.flame-engine.org/ | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Flame releases. Compatibility pinning between Flame majors and Flutter versions was not verified in this revision.
