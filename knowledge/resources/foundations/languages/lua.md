---
schema_version: "2.0.0"
id: "tech:lua"
record_revision: 2
kind: "language"
name: "Lua"
aliases: []
summary: "Small embeddable scripting language designed as an extension and customisation language that host applications embed for configuration and plugins."
primary_category: "foundations"
subcategory: "languages"
tags: ["open-source", "embedded", "runtime", "cross-platform"]
maintainer: {"name": "Lua Team", "type": "community", "url": "https://www.lua.org"}
external_ids: {"github_repo": "lua/lua"}
links:
  official_site: "https://www.lua.org"
  documentation: "https://www.lua.org/manual/5.4/"
  repository: "https://github.com/lua/lua"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "MIT", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "MIT-licensed open-source language.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Lua"]
software_status:
  state: "active"
  replaced_by: null
  note: "Reference implementation is a small C library (~200KB) embedded in games, proxies, and databases."
verification: {"status": "partially_verified", "last_verified_at": "2026-12-15", "review_interval_days": 180}
versions: {"scheme": "major_minor", "latest_stable": "5.5.1", "lts": null, "tracked_majors": [{major: "5", status: "current", released_at: "2020-11-27"}]}
fit:
  use_when:
    - statement: "You embed a tiny, fast scripting engine into a C/C++ host for user plugins, game logic, or configuration, and want a small safe surface to sandbox."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You build a standalone application needing rich standard libraries, package ecosystems, or static typing; use a full language instead."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Tiny embeddable footprint and speed versus a deliberately minimal standard library and no built-in package manager or typing."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:nginx", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Nginx embeds Lua via OpenResty/lua-nginx-module to run request-phase scripts inside the web server.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:redis", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Redis historically embeds Lua for server-side scripts and functions callable from clients.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:c"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Lua embeds in host programs, typically C programs, through its C API; the manual describes the embeddable design and C API rather than naming C as the only host."
    status: "conditional"
    evidence_ids: ["ev-005"]
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "Embedded Lua only exposes what the host registers; never expose io/os libraries to untrusted scripts without sandboxing."}
evidence:
  - {"id": "ev-001", "claim": "The official Lua license page states Lua is distributed under the MIT License.", "source_url": "https://www.lua.org/license.html", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The official Lua 5.4 manual describes Lua as a powerful, fast, light-weight embeddable scripting language.", "source_url": "https://www.lua.org/manual/5.4/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 5.5.1 confirmed via Official Lua download page: 'The current version is Lua 5.5 and its current release is Lua 5.5.1' (lua-5.5.1.tar.gz, 2026-07-24). (accessed 2026-12-12).", "source_url": "https://www.lua.org/download.html", "source_tier": "tier1_official_primary", "version_scope": "5.5.1", "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official lua/lua releases page publishes the release history used for tracked majors."
    source_url: "https://github.com/lua/lua/releases"
    source_tier: "tier1_official_primary"
    version_scope: "5.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Lua 5.4 manual describes Lua as an embeddable scripting language intended to be embedded in a host program through the C API."
    source_url: "https://www.lua.org/manual/5.4/manual.html"
    source_tier: "tier1_official_primary"
    version_scope: "5.4"
    observed_at: "2026-12-15"
unknowns:
  - "The exact latest stable Lua micro release was not recorded; check lua.org/ftp before pinning a patch version."
spec:
  paradigms: ["imperative", "procedural", "functional"]
  typing_discipline: "dynamic"
  memory_model: "garbage collected (mark-and-sweep)"
  execution_modes: ["interpreted", "bytecode"]
  standard_body: "Lua Team (PUC-Rio)"
  package_ecosystems: ["LuaRocks"]
  interop_targets: ["C API", "LuaJIT"]
  edition_or_spec: "Lua 5.4"
---

# Lua

## Overview
Lua is a small scripting language designed to be embedded in host applications written in C or C++. Hosts expose domain functions and tables to Lua scripts, which implement plugins, game logic, rules, or configuration. The reference interpreter compiles to bytecode and runs fast with a tiny footprint, at the cost of a deliberately minimal standard library.

## When to use
- You embed a tiny, fast scripting engine into a C/C++ host for user plugins, game logic, or configuration, and want a small safe surface to sandbox.
- Game scripting, nginx/OpenResty handlers, database functions, and embedded device configuration.

## When to avoid
- You build a standalone application needing rich standard libraries, package ecosystems, or static typing; use a full language instead.
- Large applications where a minimal stdlib and dynamic typing make tooling and refactoring painful.

## Installation and setup
Install Lua from your distribution:
```bash
sudo apt install -y lua5.4
lua -v
```

## Configuration and usage
A tiny script (`hello.lua`), run with `lua hello.lua`:
```lua
local function fact(n)
  if n == 0 then return 1 end
  return n * fact(n - 1)
end
print(fact(5))
```

## Limitations and trade-offs
- No built-in package manager, types, or batteries-included libraries; hosts assemble the environment scripts see.
- Lua 5.4 semantic changes (goto, integer division, close variables) can break older scripts unexpectedly.
- Tiny embeddable footprint and speed versus a deliberately minimal standard library and no built-in package manager or typing.

## Security and trust
- Only expose host functions scripts genuinely need; the standard `os`/`io` libraries enable filesystem and shell access.
- Apply CPU/memory limits in the host when running untrusted Lua, since scripts can loop indefinitely.

## Version notes
- Lua releases are major.minor with occasional patch releases; the exact latest micro was not recorded (see unknowns).
- Pin the Lua minor version your host embeds: C API and version-specific semantics differ across 5.x minors.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The official Lua license page states Lua is distributed under the MIT License. | www.lua.org/license.html | 2026-12-11 |
| `ev-002` | The official Lua 5.4 manual describes Lua as a powerful, fast, light-weight embeddable scripting language. | www.lua.org/manual/5.4/ | 2026-12-11 |

**Unknowns:** The exact latest stable Lua micro release was not recorded; check lua.org/ftp before pinning a patch version.
