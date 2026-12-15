---
schema_version: "2.0.0"
id: "tech:gcc"
record_revision: 2
kind: "runtime_toolchain"
name: "GCC"
aliases: []
summary: "GNU Compiler Collection compiling C, C++, Fortran, Ada, Go, and other languages to optimised native code for a vast range of architectures."
primary_category: "foundations"
subcategory: "compilers-toolchains"
tags: ["open-source", "compiler", "systems-programming", "cross-platform", "gpl"]
maintainer: {"name": "GNU Project", "type": "foundation", "url": "https://www.gnu.org"}
external_ids: {"github_repo": "gcc-mirror/gcc"}
links:
  official_site: "https://gcc.gnu.org"
  documentation: "https://gcc.gnu.org/onlinedocs/"
  repository: "https://github.com/gcc-mirror/gcc"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "GPL-3.0-or-later", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "GPLv3-or-later licensed open-source compiler collection.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["C", "C++"]
software_status:
  state: "active"
  replaced_by: null
  note: "Reference compiler mirrored at github.com/gcc-mirror/gcc; ships as gcc/g++ drivers on most Linux toolchains."
verification: {"status": "partially_verified", "last_verified_at": "2026-12-15", "review_interval_days": 180}
versions: {"scheme": "major_minor", "latest_stable": "16.2", "lts": null, "tracked_majors": [{"major": "16", "status": "current", "released_at": null}]}
fit:
  use_when:
    - statement: "You compile native C/C++ (or Fortran/Ada) for Linux/embedded targets and need mature optimisation, wide architecture support, and cross-compilers."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You only need to compile application code on macOS where Clang is the platform compiler, or you use a managed language toolchain."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Battle-tested optimisers and breadth versus slower compile times than Clang on large C++ and a less modular driver experience."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:c", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "GCC compiles C programs to native code across many architectures and operating systems.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:cpp", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "G++ (GCC) compiles C++ programs and links the libstdc++ runtime.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {target_id: "tech:gdb", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "GCC -ggdb produces debugging information for use by GDB.", status: "verified", evidence_ids: ["ev-004"]}
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "Compilers execute build scripts and plugins with your privileges; obtain GCC from your distribution and apply security updates."}
evidence:
  - {"id": "ev-001", "claim": "The gcc-mirror/gcc COPYING file is the GNU General Public License v3 text under which GCC sources are distributed.", "source_url": "https://github.com/gcc-mirror/gcc/blob/trunk/COPYING", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official GCC documentation describes GCC as the GNU Compiler Collection supporting C, C++, Objective-C, Fortran, Ada, D, and Go.", "source_url": "https://gcc.gnu.org/onlinedocs/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 16.2 confirmed via Official GCC releases page timeline and homepage Supported Releases list GCC 16.2 as the newest supported release series (16.2 released 2026-08-07; 17.0 is development). (accessed 2026-12-12).", "source_url": "https://gcc.gnu.org/releases.html", "source_tier": "tier1_official_primary", "version_scope": "16.2", "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official GCC Debugging Options documentation states -ggdb produces debugging information for use by GDB, and GDB can work with this debugging information.", source_url: "https://gcc.gnu.org/onlinedocs/gcc/Debugging-Options.html", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
unknowns:
  - "The exact latest stable GCC major/minor release was not recorded; check gcc.gnu.org/releases.html before pinning a toolchain version."
spec:
  role: "compiler"
  target_languages: ["C", "C++", "Fortran", "Ada", "D"]
  install_methods: ["system_package_manager", "homebrew", "build_from_source"]
  supported_specs: ["GNU Project dialects", "ISO C/C++", "x86/AArch64/RISC-V targets"]
  native_targets: ["linux-x64", "linux-arm64", "darwin-x64", "windows-x64"]
---

# GCC

## Overview
GCC, the GNU Compiler Collection, is the long-standing open-source compiler suite for C, C++, Fortran, Ada, D, and others. It provides `gcc`/`g++` drivers, mature optimisers (`-O2`/`-O3`), sanitizers, coverage tooling, and cross-compilers for architectures from x86-64 and AArch64 to RISC-V and embedded targets. On Linux it is usually the default system compiler.

## When to use
- You compile native C/C++ (or Fortran/Ada) for Linux/embedded targets and need mature optimisation, wide architecture support, and cross-compilers.
- Linux system software, embedded/ARM cross-builds, and Fortran/HPC codebases.

## When to avoid
- You only need to compile application code on macOS where Clang is the platform compiler, or you use a managed language toolchain.
- macOS/iOS builds where Clang and Xcode tooling are the supported platform path.

## Installation and setup
Install GCC from your distribution:
```bash
sudo apt install -y gcc g++
gcc --version
```

## Configuration and usage
Compile and run a C program optimised:
```bash
gcc -O2 hello.c -o hello
./hello
```

## Limitations and trade-offs
- Large C++ translation units compile slower than with Clang in many comparisons; measure per project.
- GPLv3 licensing of the compiler itself is fine for users, but distributing modified GCC requires care.
- Battle-tested optimisers and breadth versus slower compile times than Clang on large C++ and a less modular driver experience.

## Security and trust
- Compiler plugins and build scripts run with full user privileges; only build trusted source trees.
- Track distribution GCC security updates; compiler bugs can become code-generation vulnerabilities.

## Version notes
- GCC ships yearly major.minor releases; the exact latest stable release was not recorded (see unknowns).
- Pin a GCC major per project: `-Werror` builds routinely break on new warnings between majors.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The gcc-mirror/gcc COPYING file is the GNU General Public License v3 text under which GCC sources are distributed. | github.com/gcc-mirror/gcc/blob/trunk/COPYING | 2026-12-11 |
| `ev-002` | Official GCC documentation describes GCC as the GNU Compiler Collection supporting C, C++, Objective-C, Fortran, Ada, D, and Go. | gcc.gnu.org/onlinedocs/ | 2026-12-11 |

**Unknowns:** The exact latest stable GCC major/minor release was not recorded; check gcc.gnu.org/releases.html before pinning a toolchain version.
