---
schema_version: "2.0.0"
id: "tech:openfl"
record_revision: 2
kind: "framework"
name: "OpenFL"
aliases: ["Open Flash Library"]
summary: "Open-source Haxe library implementing Flash and AIR style display APIs to build 2D games and apps for web, desktop, mobile, and consoles."
primary_category: "application-engineering"
subcategory: "game-development"
tags: ["open-source", "cross-platform", "desktop", "mobile", "frontend"]
maintainer: {name: "OpenFL contributors", type: "community", url: "https://www.openfl.org"}
external_ids: {github_repo: "openfl/openfl"}
links: {official_site: "https://www.openfl.org", documentation: "https://www.openfl.org/documentation/", repository: "https://github.com/openfl/openfl", changelog: "https://github.com/openfl/openfl/blob/develop/CHANGELOG.md", pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "browser", "ios", "android"]
languages: ["Haxe"]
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
  latest_stable: "9.5.2"
  lts: null
  tracked_majors:
    - major: '9'
      status: current
      released_at: "2022-08-30"
fit:
  use_when:
    - {statement: "You write Haxe 2D games or apps and want Flash/AIR-style display APIs across native and HTML5 targets.", evidence_ids: ["ev-002"]}
    - {statement: "You need Lime-based builds and deployment tooling for several platforms from one codebase.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a full game editor or 3D engine rather than a display and rendering library.", evidence_ids: ["ev-002"]}
    - {statement: "Your stack is JavaScript-only TypeScript and does not use the Haxe toolchain.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "OpenFL gives one Haxe codebase many targets, traded against Flash-API habits and Haxe toolchain upkeep.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:unity", relation: "alternative_to", status: "conditional", conditions: "Unity is a general editor-driven game engine; OpenFL is a Haxe library for 2D display objects and cross-platform builds via Lime.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:threejs", relation: "alternative_to", status: "conditional", conditions: "Three.js renders 3D in the browser with JavaScript; OpenFL focuses on 2D Flash-style APIs compiled from Haxe to many targets.", evidence_ids: ["ev-002"]}
  - target_id: "tech:lime"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "OpenFL depends on Lime for its command-line tools and backend support."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_access"]
  trust_notes: "OpenFL compiles Haxe through Lime to native or web targets: build only trusted code, pin haxelib versions for OpenFL and Lime, and keep native SDKs patched."
evidence:
  - {id: "ev-001", claim: "OpenFL is free, open-source software under the MIT License in the openfl/openfl repository on GitHub.", source_url: "https://github.com/openfl/openfl/blob/develop/LICENSE.md", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official OpenFL repository describes an open-source library inspired by Flash and AIR APIs for web, desktop, mobile, and consoles, built with Haxe and Lime.", source_url: "https://github.com/openfl/openfl", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official openfl/openfl release 9.5.2 confirms latest stable version 9.5.2.", source_url: "https://github.com/openfl/openfl/releases/tag/9.5.2", source_tier: "tier1_official_primary", version_scope: "9.5.2", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official openfl/openfl releases page publishes the release history used for tracked majors."
    source_url: "https://github.com/openfl/openfl/releases"
    source_tier: "tier1_official_primary"
    version_scope: "9.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official OpenFL repository README states OpenFL depends on Lime, which provides command-line tools and backend support."
    source_url: "https://github.com/openfl/openfl"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check official OpenFL releases."
  - "Console target support specifics were not pinned in this revision beyond the repository platform list."
spec:
  domain: "game_development"
  primary_languages: ["Haxe"]
  rendering_or_execution_model: "Flash/AIR-style display list library compiled with Haxe and Lime to native, HTML5, and mobile targets"
  install_command: "haxelib install openfl"
  routing_model: null
  deployment_targets: ["linux", "macos", "windows", "browser", "ios", "android"]
  built_in_capabilities: ["display_list", "graphics", "events", "text", "audio", "lime_build_tooling"]
  starter_cli: "openfl test html5"
---

# OpenFL

## Overview
OpenFL is an open-source library for creative expression on the web, desktop, mobile, and consoles, inspired by the classic Flash and AIR APIs. Using Haxe, it lets one codebase build to native C++, Neko, Flash bytecode, or JavaScript, with Lime providing command-line tools and backend support.


## When to use
- You write Haxe 2D games or apps and want Flash/AIR-style display APIs across native and HTML5 targets.
- You need Lime-based builds and deployment tooling for several platforms from one codebase.

## When to avoid
- You need a full game editor or 3D engine rather than a display and rendering library.
- Your stack is JavaScript-only TypeScript and does not use the Haxe toolchain.

## Installation and setup
Install OpenFL with haxelib and test a target with the OpenFL or Lime tools:

```bash
haxelib install openfl
openfl test html5
```

## Configuration and usage
A minimal OpenFL display application in Haxe:

```haxe
import openfl.display.Sprite;
import openfl.text.TextField;
class Main extends Sprite {
    public function new() {
        super();
        var label = new TextField();
        label.text = "Hello OpenFL";
        addChild(label);
    }
}
```

## Limitations and trade-offs
- OpenFL is designed primarily for 2D; custom OpenGL/WebGL-style code is needed for heavy 3D work.
- Each native target adds its own SDK and signing requirements.

## Security and trust
- OpenFL compiles Haxe through Lime to native or web targets: build only trusted code, pin haxelib versions for OpenFL and Lime, and keep native SDKs patched.
- Treat haxelib dependencies and native extensions as code with build-time privileges.
- License claims are evidenced by ev-001 and product claims are evidenced by ev-002.

## Version notes
- OpenFL versions on haxelib and tracks Lime and Haxe releases; pin OpenFL, Lime, and Haxe together.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | OpenFL is free, open-source software under the MIT License in the openfl/openfl repository on GitHub. | https://github.com/openfl/openfl/blob/develop/LICENSE.md | 2026-12-11 |
| `ev-002` | The official OpenFL repository describes an open-source library inspired by Flash and AIR APIs for web, desktop, mobile, and consoles, built with Haxe and Lime. | https://github.com/openfl/openfl | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check official OpenFL releases. Console target support specifics were not pinned in this revision beyond the repository platform list.
