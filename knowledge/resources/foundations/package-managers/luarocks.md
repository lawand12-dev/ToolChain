---
schema_version: "2.0.0"
id: "tech:luarocks"
record_revision: 2
kind: "runtime_toolchain"
name: "LuaRocks"
aliases: []
summary: "Package manager for Lua modules installing rockspec-defined packages with compiled extensions and versioned dependency resolution."
primary_category: "foundations"
subcategory: "package-managers"
tags: ["package-manager", "cli-first", "open-source", "cross-platform"]
maintainer: {"name": "LuaRocks community", "type": "community", "url": "https://luarocks.org/"}
external_ids: {"github_repo": "luarocks/luarocks"}
links:
  official_site: "https://luarocks.org/"
  documentation: "https://luarocks.org/docs"
  repository: "https://github.com/luarocks/luarocks"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "MIT", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "MIT-licensed open-source package manager for Lua.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Lua"]
software_status:
  state: "active"
  replaced_by: null
  note: "LuaRocks continues to release versions for Lua 5.x module packaging."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme": "semver", "latest_stable": "3.13.0", "lts": null, "tracked_majors": [{major: "0", status: "unknown", released_at: "2025-06-27"}, {major: "1", status: "unknown", released_at: "2025-06-27"}, {major: "2", status: "unknown", released_at: "2025-06-27"}, {major: "3", status: "current", released_at: "2025-06-27"}]}
fit:
  use_when:
    - statement: "You distribute or install Lua modules (including C extensions) with reproducible rockspec versions."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You only run embedded Lua scripts with no external modules; a plain Lua interpreter is simpler."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Versioned Lua module packaging versus compile-on-install complexity for C extensions."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:lua", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "LuaRocks installs Lua modules and C extensions for Lua interpreters including LuaJIT.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:luajit", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "LuaRocks installs Lua modules and C extensions for LuaJIT interpreters as well as PUC Lua.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:npm", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "npm manages JavaScript packages; LuaRocks is the analogous package manager for Lua modules.", "status": "verified", "evidence_ids": ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write", "network_outbound"], "trust_notes": "Installing a rock compiles native code from its rockspec; review rockspecs and pin versions before installing C extensions."}
evidence:
  - {"id": "ev-001", "claim": "The luarocks/luarocks repository LICENSE states LuaRocks is distributed under the MIT license.", "source_url": "https://github.com/luarocks/luarocks", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "LuaRocks presents itself as the package manager for Lua modules, installing rocks with versioned dependencies.", "source_url": "https://luarocks.org/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 3.13.0 confirmed via Official GitHub luarocks/luarocks release 'LuaRocks 3.13.0' (2026-01-28). (accessed 2026-12-12).", "source_url": "https://github.com/luarocks/luarocks/releases/tag/v3.13.0", "source_tier": "tier1_official_primary", "version_scope": "3.13.0", "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official luarocks/luarocks releases page publishes the LuaRocks release history used for tracked majors."
    source_url: "https://github.com/luarocks/luarocks/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "The exact latest stable LuaRocks release was not recorded; check luarocks.org before pinning."
  - "Which Lua version (5.1 to 5.4 or LuaJIT) your rocks target was not recorded."
spec:
  role: "package_manager"
  target_languages: ["Lua"]
  install_methods: ["source_build", "system_package_manager"]
  supported_specs: ["rockspec format", "LuaRocks server"]
  native_targets: ["linux-x64", "darwin-arm64", "windows-x64"]
---

# LuaRocks

## Overview
LuaRocks is the package manager for Lua: it installs versioned `rocks` described by rockspecs, resolves dependencies, and builds C extensions against the local Lua or LuaJIT toolchain. Projects declare module dependencies in rockspecs and users install them with one command instead of vendoring C libraries by hand. It is the standard distribution channel for published Lua modules.

## When to use
- You distribute or install Lua modules (including C extensions) with reproducible rockspec versions.
- Installing or publishing Lua modules, especially C extensions, with versioned rockspecs.

## When to avoid
- You only run embedded Lua scripts with no external modules; a plain Lua interpreter is simpler.
- Single-file embedded Lua scripts with no external modules, where vendoring is simpler.

## Installation and setup
Install LuaRocks from your distribution, then install a module:
```bash
sudo apt install -y luarocks
luarocks --version
luarocks install luasocket
```

## Configuration and usage
Require an installed rock from Lua:
```lua
local socket = require("socket")
print("Hello from LuaRocks", socket._VERSION or "loaded")
```

## Limitations and trade-offs
- C-extension rocks compile at install time, so missing headers/toolchains fail installs in confusing ways.
- Version selection across Lua 5.1-5.4 and LuaJIT trees must match the interpreter you run.
- Versioned Lua module packaging versus compile-on-install complexity for C extensions.

## Security and trust
- Rocks can run build commands and compile native code; only install rocks from sources you trust.
- Pin exact rock versions in deployment scripts instead of floating installs.

## Version notes
- LuaRocks releases track Lua version support; exact latest release was not recorded.
- Keep the LuaRocks tree matched to your interpreter version when upgrading Lua.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The luarocks/luarocks repository LICENSE states LuaRocks is distributed under the MIT license. | github.com/luarocks/luarocks | 2026-12-11 |
| `ev-002` | LuaRocks presents itself as the package manager for Lua modules, installing rocks with versioned dependencies. | luarocks.org/ | 2026-12-11 |

**Unknowns:** The exact latest stable LuaRocks release was not recorded; check luarocks.org before pinning. Which Lua version (5.1 to 5.4 or LuaJIT) your rocks target was not recorded.
