---
schema_version: "2.0.0"
id: "tech:defold"
record_revision: 2
kind: "developer_tool"
name: "Defold"
aliases: []
summary: "Free lightweight game engine with a compact editor and Lua scripting for 2D games and interactive content on mobile, desktop, HTML5, and consoles."
primary_category: "application-engineering"
subcategory: "game-development"
tags: ["cross-platform", "desktop", "mobile"]
maintainer: {name: "Defold", type: "company", url: "https://defold.com"}
external_ids: {github_repo: "defold/defold"}
links: {official_site: "https://defold.com", documentation: "https://defold.com/manuals/", repository: "https://github.com/defold/defold", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: LicenseRef-Defold-License
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "free"
  summary: "Free to download and use under the Defold Licence; exact commercial terms were not verified in this record."
  status: "unknown"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "ios", "android", "browser"]
languages: ["Lua", "C++"]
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
    - major: '1'
      status: current
      released_at: "2020-04-20"
fit:
  use_when:
    - {statement: "You build lightweight 2D games and want a small, fast engine with Lua scripting and HTML5/mobile exports.", evidence_ids: ["ev-002"]}
    - {statement: "You prefer a compact editor and short build times over a heavyweight engine.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need AAA 3D rendering, a huge asset ecosystem, or deep console certification tooling.", evidence_ids: ["ev-002"]}
    - {statement: "Your project depends on a fully OSI open-source engine licence.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Defold keeps builds tiny and iteration fast, but its ecosystem and 3D tooling are smaller than Unity's or Godot's.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:godot", relation: "alternative_to", status: "conditional", conditions: "Godot is a general MIT-licensed engine; Defold is a lightweight, source-available engine focused on 2D production.", evidence_ids: ["ev-002"]}
  - target_id: "tech:lua"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Defold homepage says users write game logic using Lua."
    status: "verified"
    evidence_ids: ["ev-006"]
  - target_id: "tech:vscode"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Defold homepage lists VS Code among the tools Defold integrates with."
    status: "verified"
    evidence_ids: ["ev-007"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Defold projects run Lua and native extensions with editor privileges: only open trusted projects and audit native extensions before building."
evidence:
  - {id: "ev-001", claim: "Defold describes its engine and editor on the official Defold site under the Defold Licence; no single SPDX licence expression was verified for this record.", source_url: "https://defold.com", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Defold manuals cover the editor, collections and game objects, Lua scripting, properties, and building projects for target platforms.", source_url: "https://defold.com/manuals/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official defold/defold release 1.14.2 confirms latest stable version 1.14.2.", source_url: "https://github.com/defold/defold/releases/tag/1.14.2", source_tier: "tier1_official_primary", version_scope: "1.14.2", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official defold/defold releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/defold/defold/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official LICENSE.txt in the Defold/defold repository states the Defold License Version 1.0 terms."
    source_url: "https://raw.githubusercontent.com/Defold/defold/HEAD/LICENSE.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Defold homepage states users write game logic using Lua and lists Lua scripts with a built-in debugger."
    source_url: "https://defold.com"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Defold homepage states Defold is integrated with VS Code among other tools."
    source_url: "https://defold.com"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable editor version was not verified in this revision; check the official Defold download page."
  - "Exact licence terms for commercial and revenue cases were not verified in this revision."
spec:
  interface: "gui"
  install_methods: ["Defold editor downloaded from defold.com", "Bob command-line build tool (bob.jar) from the Defold download"]
  primary_workflows: ["Build scenes from collections, game objects, and components in the editor", "Script behaviours in Lua", "Build and deploy with the editor or the bob.jar CLI"]
  config_files: ["game.project"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: null
---

# Defold

## Overview
Defold is a lightweight game engine with a compact editor. Content is organized as collections of game objects with components (sprites, animations, physics), behaviours are scripted in Lua, and the engine builds small executables for mobile, desktop, HTML5, and consoles.

## When to use
- 2D mobile and HTML5 games, prototypes, and interactive content.
- Teams wanting tiny builds and fast editor-to-device iteration.

## When to avoid
- Large 3D productions needing a deep asset ecosystem.
- Projects requiring an OSI-licensed engine.

## Installation and setup
Download the Defold editor from defold.com, or fetch the Bob CLI builder for CI:

```bash
# Editor: download the Defold editor for your OS from https://defold.com/download
# CI example with Bob (command from the Defold manuals):
java -jar bob.jar build --variant release --platform x86_64-linux
```

## Configuration and usage
A Lua component that moves its game object each frame:

```lua
function init(self)
  msg.post(".", "acquire_camera_focus")
end

function update(self, dt)
  local pos = go.get_position()
  go.set_position(pos + vmath.vector3(60 * dt, 0, 0))
end
```

## Limitations and trade-offs
- The ecosystem, tutorials, and middleware are smaller than Unity's or Godot's.
- 3D workflows and console support are more limited than heavyweight engines.
- Licence terms are Defold-specific, so commercial use needs a terms check.

## Security and trust
- Defold projects run Lua and native extensions with editor privileges: only open trusted projects and audit native extensions before building.
- Only open trusted Defold projects: editor extensions and native extensions run on your machine.
- Pin Bob and editor versions in CI and scan imported assets like any third-party code.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Defold releases editor and engine updates frequently; pin a version per project and check release notes for breaking changes.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Defold describes its engine and editor on the official Defold site under the Defold Licence; no single SPDX licence expression was verified for this record. | https://defold.com | 2026-12-11 |
| `ev-002` | Official Defold manuals cover the editor, collections and game objects, Lua scripting, properties, and building projects for target platforms. | https://defold.com/manuals/ | 2026-12-11 |

**Unknowns:** Exact latest stable editor version was not verified in this revision; check the official Defold download page. Exact licence terms for commercial and revenue cases were not verified in this revision.
