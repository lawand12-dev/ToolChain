---
schema_version: "2.0.0"
id: "tech:premake"
record_revision: 2
kind: "runtime_toolchain"
name: "Premake"
aliases: []
summary: "Lua-based build configuration generator producing Visual Studio, Xcode, GNU Make, and gmake project files from a single premake5.lua script."
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source", "cross-platform", "ci-cd", "compiler", "cli-first"]
maintainer: {"name": "Premake Community", "type": "community", "url": "https://premake.github.io"}
external_ids: {"github_repo": "premake/premake-core"}
links:
  official_site: "https://premake.github.io"
  documentation: "https://premake.github.io/docs/"
  repository: "https://github.com/premake/premake-core"
  changelog: "https://github.com/premake/premake-core/releases"
  pricing: null
  security_advisories: null
license: {"spdx": "BSD-3-Clause", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "BSD-3-Clause licensed open-source software (Premake).", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Lua", "C", "C++"]
software_status:
  state: "active"
  replaced_by: null
  note: "prem5 generation target; generates native project files rather than compiling itself."
verification: {"status": "partially_verified", "last_verified_at": '2026-12-15', "review_interval_days": 180}
versions: {"scheme": "major_minor", "latest_stable": "5.0.0", "lts": null, "tracked_majors": [{major: "5", status: "current", released_at: "2026-10-05"}]}
fit:
  use_when:
    - statement: "You ship C/C++ game/engine or native projects needing one Lua script to generate VS/Xcode/GNU makefiles per platform."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need CMake's find_package ecosystem or a pure build executor; Premake generates projects for native toolchains."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Concise Lua configuration and instant multi-IDE generation versus a smaller module ecosystem than CMake."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:cmake", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "CMake is the dominant cross-platform generator with find_package; Premake offers a lighter Lua-first alternative.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:meson", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Meson is a modern generator with built-in dependency handling; Premake focuses on generating IDE projects from Lua.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:lua"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Premake configuration scripts such as premake5.lua are written in Lua."
    status: "verified"
    evidence_ids: ["ev-002", "ev-005"]
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "premake5.lua is executable Lua run at configure time; review scripts and downloaded modules before generating in CI."}
evidence:
  - {"id": "ev-001", "claim": "The premake/premake-core repository LICENSE states Premake is distributed under the BSD 3-clause license.", "source_url": "https://github.com/premake/premake-core/blob/master/LICENSE.txt", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official Premake documentation describes generating IDE/workspaces and makefiles from Lua configuration scripts (premake5.lua).", "source_url": "https://premake.github.io/docs/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 5.0.0 confirmed via GitHub releases/latest redirects to tag v5.0.0 in official premake/premake-core repo. (accessed 2026-12-12).", "source_url": "https://github.com/premake/premake-core/releases/tag/v5.0.0", "source_tier": "tier1_official_primary", "version_scope": "5.0.0", "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official premake/premake-core releases page publishes the Premake release history used for tracked majors."
    source_url: "https://github.com/premake/premake-core/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Lua site describes Lua as an embeddable scripting language."
    source_url: "https://www.lua.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "The exact latest stable Premake minor (5.x) was not recorded; check premake.github.io/download before pinning a generator version."
spec:
  role: "task_runner"
  target_languages: ["C", "C++", "Lua"]
  install_methods: ["binary_release", "system_package_manager", "build_from_source"]
  supported_specs: ["premake5.lua (Lua)", "Visual Studio/Xcode/GNU make generators"]
  native_targets: ["linux-x64", "darwin-arm64", "windows-x64"]
---

# Premake

## Overview
Premake is a build-configuration generator: you describe workspaces, projects, configurations, and files in Lua (`premake5.lua`), and Premake emits Visual Studio solutions, Xcode projects, GNU makefiles, or other native formats. It is especially popular in games/tools for keeping a single source of truth across IDEs. Premake does not compile code itself — the generated projects drive MSBuild, clang/gcc, or make. Its role in this catalogue follows the CMake neighbour entry (build-system generators are classified as task_runner).

## When to use
- You ship C/C++ game/engine or native projects needing one Lua script to generate VS/Xcode/GNU makefiles per platform.
- Cross-platform C/C++ engines and tools that must open natively in Visual Studio on Windows and Xcode on macOS.

## When to avoid
- You need CMake's find_package ecosystem or a pure build executor; Premake generates projects for native toolchains.
- Projects invested in CMake modules/find_package, or ecosystems with built-in builds (Cargo/npm).

## Installation and setup
Download a Premake binary release (or your package manager's premake5), then verify:
```bash
# binary release from premake.github.io/download, then:
premake5 --version
```

## Configuration and usage
A minimal `premake5.lua` workspace/project:
```lua
workspace "Hello"
  configurations { "Debug", "Release" }
project "Hello"
  kind "ConsoleApp"
  language "C++"
  files { "**.cpp", "**.h" }
```

## Limitations and trade-offs
- Complex dependency discovery is less standardized than CMake's find_package; custom logic usually lives in Lua modules.
- Generated files must be regenerated on config changes; committing both script and generated projects needs a clear policy.
- Concise Lua configuration and instant multi-IDE generation versus a smaller module ecosystem than CMake.

## Security and trust
- Treat premake5.lua and its modules as build code: configure runs with your privileges and can fetch external resources.
- Pin the Premake version in CI images so generated projects are stable across developer machines.

## Version notes
- Premake 5.x minors add generator features; exact latest stable minor was not recorded (see unknowns).
- Regenerate and diff project files in version control reviews when bumping the Premake version.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The premake/premake-core repository LICENSE states Premake is distributed under the BSD 3-clause license. | Premake distributed under BSD-3-Clause License | 2026-12-11 |
| `ev-002` | Official Premake documentation describes generating IDE/workspaces and makefiles from Lua configuration scripts (premake5.lua). | premake.github.io generator documentation | 2026-12-11 |

**Unknowns:** The exact latest stable Premake minor (5.x) was not recorded; check premake.github.io/download before pinning a generator version.
