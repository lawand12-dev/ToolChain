---
schema_version: "2.0.0"
id: "tech:codeblocks"
record_revision: 2
kind: "developer_tool"
name: "Code::Blocks"
aliases: ["CodeBlocks IDE"]
summary: "Free open-source C/C++ IDE with a plugin architecture, integrated compiler and debugger support, and project management for GCC, Clang, and MSVC on common platforms."
primary_category: "developer-tools"
subcategory: "ides-editors"
tags: ["open-source", "editor", "compiler", "cross-platform", "desktop", "extensible"]
maintainer:
  name: "Code::Blocks team"
  type: "community"
  url: "https://www.codeblocks.org/"
links:
  official_site: "https://www.codeblocks.org/"
  documentation: "https://www.codeblocks.org/docs/"
  repository: "https://sourceforge.net/projects/codeblocks/"
license:
  spdx: GPL-3.0-only
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "free"
  summary: "Free open-source software; exact licence terms were not pinned as one SPDX record here."
  status: "unknown"
platforms: ["linux", "macos", "windows"]
languages: ["C++", "C"]
software_status:
  state: "active"
  note: "Long-running open-source C/C++ IDE whose plugin system and compiler targeting (GCC/Clang/MSVC) remain its distinguishing trait."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "25.03"
  tracked_majors: [{"major": "25", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You learn or teach C/C++ and want a free, full IDE — editor, project manager, build, and debugger — without a commercial licence.", evidence_ids: ["ev-002"]}
    - {statement: "You target GCC on Linux or MSVC/MinGW on Windows from one familiar cross-platform workspace.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need modern language-server-first editing, sophisticated refactoring, or a large marketplace; VS Code or CLion is better fitted.", evidence_ids: ["ev-002"]}
    - {statement: "Your project is Rust, Rust-based, or otherwise non-C/C++; Code::Blocks is a C/C++ (and plugins for others) tool.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "A capable free C/C++ IDE with decades of plugin heritage, traded against a dated interface and weaker modern LSP/refactoring compared with current editors.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:vscode", relation: "alternative_to", conditions: "Both edit code across platforms; Code::Blocks is a C/C++-centric IDE with built-in build/debug, VS Code is a general editor with extensions and LSP.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:eclipse", relation: "alternative_to", conditions: "Both are extensible IDEs with C/C++ tooling; Code::Blocks is lighter and C++-first, Eclipse CDT is a Java-heavy workbench platform.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:netbeans", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "Code::Blocks and NetBeans are both IDEs with C/C++ tooling; Code::Blocks is a lighter C++-first IDE.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process"]
  trust_notes: "Code::Blocks builds and debugs local code with your privileges and loads plugins from disk; only load trusted plugins and project files, as build events in project files execute commands."
evidence:
  - {id: "ev-001", claim: "The official Code::Blocks site presents Code::Blocks as a free C++ IDE built around a plugin framework with compiler and debugger integration.", source_url: "https://sourceforge.net/projects/codeblocks/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Code::Blocks documentation documents Code::Blocks's official product/documentation surface.", source_url: "https://www.codeblocks.org/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 25.03 confirmed via Official Code::Blocks binary releases page: 'We have a Changelog for 25.03' and all setup downloads are codeblocks-25.03-* files. (accessed 2026-12-12).", "source_url": "https://www.codeblocks.org/downloads/binaries/", "source_tier": "tier1_official_primary", "version_scope": "25.03", "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "Official pricing page states: Official site calls Code::Blocks 'The free C/C++ and Fortran IDE'; no license name or price in highlights. (accessed 2026-12-12).", "source_url": "https://www.codeblocks.org/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: "ev-005"
    claim: "Official Code::Blocks license page states Code::Blocks is distributed under the GNU General Public License version 3."
    source_url: "https://www.codeblocks.org/license/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check codeblocks.org before citing one."
  - "No single SPDX identifier is recorded here; check the Code::Blocks licence terms before redistributing modified builds."
spec:
  interface: "gui"
  install_methods: ["installer", "apt"]
  primary_workflows: ["cpp_ide_development", "project_build_and_run", "integrated_debugging"]
  config_files: ["~/.codeblocks/"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# Code::Blocks

## Overview
Code::Blocks is a free, open-source integrated development environment centred on C and C++. A plugin architecture supplies editing, project management, compiler front-ends for GCC, Clang, and MSVC-family toolchains, and an integrated debugger, all wrapped in one cross-platform application for Windows, Linux, and macOS. It remains a common teaching and hobbyist IDE where a full C++ workspace is wanted without commercial tooling.

## When to use
- You learn or teach C/C++ and want a free, full IDE — editor, project manager, build, and debugger — without a commercial licence.
- You target GCC on Linux or MSVC/MinGW on Windows from one familiar cross-platform workspace.

## When to avoid
- You need modern language-server-first editing, sophisticated refactoring, or a large marketplace; VS Code or CLion is better fitted.
- Your project is Rust, Rust-based, or otherwise non-C/C++; Code::Blocks is a C/C++ (and plugins for others) tool.

## Installation and setup
Install Code::Blocks with the package manager for your platform:
```bash
# Linux (Debian/Ubuntu) example; otherwise use the installer from codeblocks.org:
sudo apt install codeblocks
codeblocks --version || true
```

## Configuration and usage
Settings and plugin state live per user; build logic lives in project (`.cbp`) files, whose custom build steps run shell commands:
```bash
# Create a project: File > New > Project, pick a C/C++ console target, then Build (Ctrl-F9)
ls *.cbp
```

## Limitations and trade-offs
- Interface and editing affordances are dated next to modern LSP-driven editors; large-codebase refactoring is comparatively weak.
- Modern toolchains, CMake-first workflows, and language servers are supported unevenly versus VS Code/CLion-class tools.
- Plugin quality and platform packaging vary; distro builds can lag the official release.

## Security and trust
- Project files can contain custom build commands that run on Build; inspect `.cbp` files from untrusted sources before building.
- Plugins execute in-process with your privileges; install only from trusted sources and pin versions in teaching labs.

## Version notes
- Exact latest stable release was not pinned for this record; check codeblocks.org downloads for the current release.
- No single SPDX identifier is pinned here; Code::Blocks is distributed under GPL terms — check the project licence before redistributing modified builds.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Code::Blocks project downloads | sourceforge.net | 2026-12-11 |
| `ev-002` | Official Code::Blocks documentation | codeblocks.org | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check codeblocks.org before citing one. No single SPDX identifier is recorded here; check the Code::Blocks licence terms before redistributing modified builds.
