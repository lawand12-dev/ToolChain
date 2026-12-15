---
schema_version: "2.0.0"
id: "tech:openframeworks"
record_revision: 2
kind: "framework"
name: "openFrameworks"
aliases: ["openFrameworks (oF)"]
summary: "Open-source C++ creative-coding toolkit providing graphics, audio, video, input, and addon systems for interactive art, installations, and prototypes."
primary_category: "application-engineering"
subcategory: "game-development"
tags: ["open-source", "cross-platform", "desktop"]
maintainer: {name: "openFrameworks contributors", type: "community", url: "https://openframeworks.cc"}
external_ids: {github_repo: "openframeworks/openFrameworks"}
links: {official_site: "https://openframeworks.cc", documentation: "https://openframeworks.cc/documentation/", repository: "https://github.com/openframeworks/openFrameworks", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project; bundled addons may carry their own licences."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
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
  latest_stable: 0.12.1
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2022-03-01"
fit:
  use_when:
    - {statement: "You are building interactive art, installations, or prototypes in C++ with graphics, audio, video, and sensor input.", evidence_ids: ["ev-002"]}
    - {statement: "You need a mature open-source creative-coding toolkit with addons for gui, networking, computer vision, and more.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your team works in Python or JavaScript and does not want a C++ codebase.", evidence_ids: ["ev-002"]}
    - {statement: "You need a full game engine with editor, physics pipeline, and console exporters.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "openFrameworks gives low-level creative control in C++, traded against manual build setup and addon-by-addon dependency management.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:processing", relation: "alternative_to", status: "conditional", conditions: "Processing targets accessible sketches in a Java-based language and IDE; openFrameworks targets C++ applications and installations.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:threejs", relation: "alternative_to", status: "conditional", conditions: "Three.js builds browser 3D in JavaScript; openFrameworks builds native C++ creative applications with OpenGL.", evidence_ids: ["ev-002"]}
  - target_id: "tech:cpp"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "openFrameworks is a C++ toolkit, so applications are written in C++."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_access"]
  trust_notes: "openFrameworks apps run native C++ with device access: audit addons as source, request camera/microphone permissions deliberately, and keep toolchains patched."
evidence:
  - {id: "ev-001", claim: "openFrameworks core is distributed under the MIT License in the openframeworks/openFrameworks repository on GitHub.", source_url: "https://github.com/openframeworks/openFrameworks/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official openFrameworks documentation covers setup, the ofApp lifecycle, graphics, addons, platforms, and the project generator.", source_url: "https://openframeworks.cc/documentation/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official openframeworks/openFrameworks releases page publishes the release history used for tracked majors."
    source_url: "https://github.com/openframeworks/openFrameworks/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official openframeworks/openFrameworks release 0.12.1 confirms latest stable version 0.12.1."
    source_url: "https://github.com/openframeworks/openFrameworks/releases/tag/0.12.1"
    source_tier: "tier1_official_primary"
    version_scope: "0.12.1"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official openFrameworks site describes openFrameworks as an open source C++ toolkit for creative coding."
    source_url: "https://openframeworks.cc/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check official openFrameworks releases."
  - "Per-platform addon compatibility in the current release line was not pinned here."
spec:
  domain: "creative_coding"
  primary_languages: ["C++"]
  rendering_or_execution_model: "C++ application loop with OpenGL graphics and addon systems"
  install_command: "git clone https://github.com/openframeworks/openFrameworks.git"
  routing_model: null
  deployment_targets: ["linux", "macos", "windows", "ios", "android"]
  built_in_capabilities: ["graphics", "audio", "video", "gui", "networking"]
  starter_cli: null
---

# openFrameworks

## Overview
openFrameworks is an open-source C++ toolkit for creative coding. An ofApp subclass implements setup, update, and draw over an OpenGL-backed graphics core, with addons for sound, video, GUI, networking, computer vision, and hardware input.

It powers interactive installations, generative art, research prototypes, and creative applications on desktop and mobile platforms.

## When to use
- Interactive art, installations, and creative prototypes in C++.
- Projects needing direct graphics, audio, video, or hardware integration below engine level.

## When to avoid
- Teams unwilling to maintain a C++ build and addon dependencies.
- Full game productions that need an editor-driven engine pipeline.

## Installation and setup
```bash
git clone https://github.com/openframeworks/openFrameworks.git
# Generate a project with the Project Generator, then build it with your IDE or makefiles.
```

## Configuration and usage
Implement the ofApp lifecycle:

```cpp
#include "ofApp.h"

void ofApp::setup() { ofBackground(30); }
void ofApp::draw() {
    ofSetColor(255);
    ofDrawCircle(ofGetMouseX(), ofGetMouseY(), 40);
}
```

## Limitations and trade-offs
- Build setup per platform and IDE is manual relative to managed engines.
- Addons vary in maintenance and carry their own licences to review.
- No bundled editor, animation system, or game-oriented asset pipeline.

## Security and trust
- Treat addons as native code: review them before compiling into applications.
- Request camera, microphone, and network permissions only where the artwork needs them.
- License claims are evidenced by ev-001 and product claims are evidenced by ev-002.

## Version notes
- openFrameworks releases major toolkit versions with platform and compiler updates; pin a release per project.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | openFrameworks core is distributed under the MIT License in the openframeworks/openFrameworks repository on GitHub. | https://github.com/openframeworks/openFrameworks/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official openFrameworks documentation covers setup, the ofApp lifecycle, graphics, addons, platforms, and the project generator. | https://openframeworks.cc/documentation/ | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check official openFrameworks releases. Per-platform addon compatibility in the current release line was not pinned here.
