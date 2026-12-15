---
schema_version: "2.0.0"
id: "tech:luajit"
record_revision: 2
kind: "runtime_toolchain"
name: "LuaJIT"
aliases: []
summary: "Just-in-time compiler for Lua combining a fast interpreter with trace-based JIT compilation and an FFI for high-performance embedded scripting."
primary_category: "foundations"
subcategory: "runtimes"
tags: ["runtime", "embedded", "performance", "open-source", "cross-platform"]
maintainer: {"name": "Mike Pall", "type": "individual", "url": "https://luajit.org/"}
external_ids: {"github_repo": "LuaJIT/LuaJIT"}
links:
  official_site: "https://luajit.org/"
  documentation: "https://luajit.org/install.html"
  repository: "https://github.com/LuaJIT/LuaJIT"
  changelog: "https://github.com/LuaJIT/LuaJIT/releases"
  pricing: null
  security_advisories: null
license: {"spdx": "MIT", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "MIT-licensed open-source JIT compiler for Lua.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Lua"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "LuaJIT 2.1 is maintained and widely deployed, but upstream development pace is slow."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme": "semver", "latest_stable": "2.1.ROLLING", "lts": null, "tracked_majors": [{"major": "2", "status": "current", "released_at": null}]}
fit:
  use_when:
    - statement: "You embed Lua scripting in a C application and need much faster execution than the reference Lua interpreter."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need Lua 5.3/5.4-only features or a fully current Lua release cadence; standard Lua fits better there."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Trace JIT and FFI speed for Lua workloads versus slower upstream releases and partial newer-Lua coverage."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:lua", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "LuaJIT executes Lua programs and stays largely compatible with Lua 5.1 semantics.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:v8", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both are JIT engines, but LuaJIT targets embedded Lua while V8 targets JavaScript in browsers and servers.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {target_id: "tech:duktape", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "LuaJIT and Duktape are both embeddable lightweight scripting engines for host applications.", status: "conditional", evidence_ids: ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "Embedded Lua plus the FFI can call C and read memory; sandbox untrusted scripts and expose no FFI handles accidentally."}
evidence:
  - {"id": "ev-001", "claim": "The LuaJIT/LuaJIT repository LICENSE states LuaJIT is distributed under the MIT license.", "source_url": "https://github.com/LuaJIT/LuaJIT", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "LuaJIT documentation describes LuaJIT as a just-in-time compiler for Lua combining a high-speed interpreter with a JIT compiler and FFI.", "source_url": "https://luajit.org/luajit.html", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "Official LuaJIT download page states LuaJIT uses rolling releases and is available only as source from its git repository."
    source_url: "https://luajit.org/download.html"
    source_tier: "tier1_official_primary"
    version_scope: "2.1.ROLLING"
    observed_at: "2026-12-15"
unknowns:
  - "The exact latest stable LuaJIT 2.1 minor was not recorded; check luajit.org before pinning."
  - "Which Lua 5.3/5.4 features your scripts need beyond LuaJIT's 5.1-compatible core was not recorded."
spec:
  role: "runtime"
  target_languages: ["Lua"]
  install_methods: ["source_build", "system_package_manager"]
  supported_specs: ["Lua 5.1 compatibility", "LuaJIT FFI", "LuaJIT extensions"]
  native_targets: ["linux-x64", "darwin-arm64", "windows-x64"]
---

# LuaJIT

## Overview
LuaJIT is a just-in-time compiler for the Lua programming language: a handwritten-assembly interpreter plus a trace-recording JIT compiler compiles hot loops to native machine code, and the FFI calls C libraries without writing C glue. It targets embedding in games, databases, and servers where Lua's small footprint matters but plain interpreter speed does not. The API tracks Lua 5.1 with LuaJIT-specific extensions rather than the newest Lua releases.

## When to use
- You embed Lua scripting in a C application and need much faster execution than the reference Lua interpreter.
- Embedding fast Lua in C/C++ products, game engines, and proxies where FFI and JIT speed matter.

## When to avoid
- You need Lua 5.3/5.4-only features or a fully current Lua release cadence; standard Lua fits better there.
- Workloads needing current Lua 5.4 semantics, pure-Lua portability to every platform, or a general application runtime.

## Installation and setup
Build LuaJIT from source on POSIX systems:
```bash
git clone https://github.com/LuaJIT/LuaJIT.git
cd LuaJIT
make -j
sudo make install
```

## Configuration and usage
Run a Lua script with the installed interpreter (FFI is LuaJIT-specific):
```lua
local ffi = require("ffi")
local total = 0
for i = 1, 1000000 do total = total + i end
print("Hello from LuaJIT", total)
```

## Limitations and trade-offs
- LuaJIT follows Lua 5.1 semantics, so scripts using 5.2+ features (goto, integer division) need porting checks.
- JIT compilation is disabled on some restricted platforms (for example iOS), limiting where the speed is available.
- Trace JIT and FFI speed for Lua workloads versus slower upstream releases and partial newer-Lua coverage.

## Security and trust
- The FFI can read and write arbitrary process memory; never enable it for untrusted scripts.
- Pin the LuaJIT build flags and version, since JIT behaviour and FFI symbols depend on build configuration.

## Version notes
- LuaJIT 2.1 is the current stable line; exact latest minor was not recorded.
- Rolling LuaJIT 2.1 snapshots change behaviour; pin a release commit for production embedding.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The LuaJIT/LuaJIT repository LICENSE states LuaJIT is distributed under the MIT license. | github.com/LuaJIT/LuaJIT | 2026-12-11 |
| `ev-002` | LuaJIT documentation describes LuaJIT as a just-in-time compiler for Lua combining a high-speed interpreter with a JIT compiler and FFI. | luajit.org/luajit.html | 2026-12-11 |

**Unknowns:** The exact latest stable LuaJIT 2.1 minor was not recorded; check luajit.org before pinning. Which Lua 5.3/5.4 features your scripts need beyond LuaJIT's 5.1-compatible core was not recorded.
