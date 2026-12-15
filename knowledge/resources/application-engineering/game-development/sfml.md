---
schema_version: "2.0.0"
id: "tech:sfml"
record_revision: 2
kind: "library"
name: "SFML"
aliases: []
summary: "C++ multimedia library providing windowing, OpenGL graphics, audio, networking, and input modules for games and interactive applications."
primary_category: "application-engineering"
subcategory: "game-development"
tags: ["open-source", "cross-platform", "desktop"]
maintainer: {name: "Laurent Gomila", type: "individual", url: "https://www.sfml-dev.org"}
external_ids: {github_repo: "SFML/SFML"}
links: {official_site: "https://www.sfml-dev.org", documentation: "https://www.sfml-dev.org/documentation.php", repository: "https://github.com/SFML/SFML", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "Zlib"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Zlib-licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "android", "ios"]
languages: ["C++"]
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
  latest_stable: "3.1.0"
  lts: null
  tracked_majors:
    - major: '2'
      status: unknown
      released_at: "2018-05-07"
    - major: '3'
      status: current
      released_at: "2024-12-21"
fit:
  use_when:
    - {statement: "You write C++ games or multimedia tools and want windowing, 2D/OpenGL rendering, audio, and networking modules.", evidence_ids: ["ev-002"]}
    - {statement: "You need a low-level C++ media layer under your own engine or game code.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You want a complete editor-driven engine with asset pipelines and scripting; a full engine fits better.", evidence_ids: ["ev-002"]}
    - {statement: "Your stack is Python-first, where a Python game library avoids C++ build integration.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "SFML gives a clean C++ media API, traded against building gameplay, assets, and tooling yourself.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:godot", relation: "alternative_to", status: "conditional", conditions: "Godot is a complete editor-driven engine; SFML is a low-level C++ multimedia library beneath your own code.", evidence_ids: ["ev-002"]}
  - target_id: "tech:cpp"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "SFML is written in C++ and consuming applications link its C++ API."
    status: "verified"
    evidence_ids: ["ev-005"]
  - target_id: "tech:unity"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both support game development; SFML is a low-level C++ multimedia library while Unity is a full editor-driven game engine."
    status: "conditional"
    evidence_ids: ["ev-005", "ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_access", "network_socket"]
  trust_notes: "SFML is native C++: build only trusted sources, keep SFML and system media libraries patched, and validate assets and network peers."
evidence:
  - {id: "ev-001", claim: "SFML is distributed under the zlib/libpng licence in the SFML/SFML repository, recorded here with SPDX identifier Zlib.", source_url: "https://github.com/SFML/SFML/blob/master/license.md", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official SFML documentation covers system, window, graphics, audio, and network modules and tutorials for windows and rendering.", source_url: "https://www.sfml-dev.org/documentation.php", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official SFML/SFML release 3.1.0 confirms latest stable version 3.1.0 (accessed 2026-12-12).", source_url: "https://github.com/SFML/SFML/releases/tag/3.1.0", source_tier: "tier1_official_primary", version_scope: "3.1.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official SFML/SFML releases page publishes the 3.x release history used for tracked majors."
    source_url: "https://github.com/SFML/SFML/releases"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official SFML README states SFML is written in C++ and provides access to windowing, graphics, audio and network."
    source_url: "https://github.com/SFML/SFML/blob/master/readme.md"
    source_tier: "tier1_official_primary"
    version_scope: "current"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Unity site presents Unity as a game engine for building 2D and 3D games for any platform."
    source_url: "https://unity.com/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check official SFML releases."
  - "SFML 2 to 3 migration specifics were not pinned in this revision."
spec:
  package_ecosystem: "source"
  package_name: "SFML"
  install_command: "git clone https://github.com/SFML/SFML.git"
  module_formats: ["static-library", "shared-library"]
  runtime_requirements: "C++ compiler and OpenGL plus system audio and windowing libraries"
  typescript_types: null
---

# SFML

## Overview
SFML (Simple and Fast Multimedia Library) is a C++ library of multimedia modules: system utilities, windowing and OpenGL context management, 2D graphics, audio playback and recording, and networking.

It is a foundation layer for games and interactive applications, not a complete engine: resource pipelines, editors, and gameplay architecture remain yours.

## When to use
- You write C++ games or multimedia tools and want windowing, 2D/OpenGL rendering, audio, and networking modules.
- You need a low-level C++ media layer under your own engine or game code.

## When to avoid
- You want a complete editor-driven engine with asset pipelines and scripting; a full engine fits better.
- Your stack is Python-first, where a Python game library avoids C++ build integration.

## Installation and setup
```bash
git clone https://github.com/SFML/SFML.git
```

## Configuration and usage
Open an SFML window and run its event loop in C++:

```cpp
#include <SFML/Graphics.hpp>

int main() {
    sf::RenderWindow window(sf::VideoMode({800, 600}), "Hello SFML");
    while (window.isOpen()) {
        sf::Event event;
        while (window.pollEvent(event)) {
            if (event.type == sf::Event::Closed) window.close();
        }
        window.clear(sf::Color::Black);
        window.display();
    }
}
```

## Limitations and trade-offs
- No editor, scene graph, physics, or asset pipeline is bundled; you compose the engine yourself.
- Native builds per platform need SFML and system dependencies integrated into CMake or your build.
- Major version 3 changed several APIs; pin the version and port rendering code deliberately.

## Security and trust
- SFML is native C++: build only trusted sources, keep SFML and system media libraries patched, and validate assets and network peers.
- Native C++ execution means supply-chain review of SFML and media dependencies matters.
- License claims are evidenced by ev-001 and product claims are evidenced by ev-002.

## Version notes
- SFML versions semantically; pin a minor and test windowing, graphics, and audio modules per upgrade.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | SFML is distributed under the zlib/libpng licence in the SFML/SFML repository, recorded here with SPDX identifier Zlib. | https://github.com/SFML/SFML/blob/master/license.txt | 2026-12-11 |
| `ev-002` | Official SFML documentation covers system, window, graphics, audio, and network modules and tutorials for windows and rendering. | https://www.sfml-dev.org/documentation.php | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check official SFML releases. SFML 2 to 3 migration specifics were not pinned in this revision.
