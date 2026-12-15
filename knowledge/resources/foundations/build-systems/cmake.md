---
schema_version: "2.0.0"
id: "tech:cmake"
record_revision: 3
kind: "runtime_toolchain"
name: "CMake"
aliases: []
summary: "Cross-platform build-system generator describing native builds in a declarative language, emitting Makefiles, Ninja files, or IDE projects."
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source", "cross-platform", "ci-cd", "compiler", "cli-first"]
maintainer: {"name": "Kitware, Inc.", "type": "company", "url": "https://www.kitware.com"}
links:
  official_site: "https://cmake.org"
  documentation: "https://cmake.org/cmake/help/latest/"
  repository: "https://gitlab.kitware.com/cmake/cmake"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "BSD-3-Clause", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "BSD-3-Clause licensed open-source tool.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["C", "C++", "Fortran"]
software_status:
  state: "active"
  replaced_by: null
  note: "Generates native build files (Make, Ninja, Visual Studio, Xcode) from CMakeLists.txt."
verification: {"status": "partially_verified", "last_verified_at": "2026-12-15", "review_interval_days": 180}
versions: {"scheme": "major_minor", "latest_stable": "4.5.1", "lts": null, "tracked_majors": [{"major": "4", "status": "current", "released_at": null}]}
fit:
  use_when:
    - statement: "You build native C/C++ (or Fortran) projects across OSes and generators and need reproducible configure/build/test/package workflows."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You work in a managed single-language ecosystem (Cargo, npm) whose built-in build works without a generator layer."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Portability across generators and platforms versus a historically idiosyncratic scripting language and variable semantics."
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: "tech:meson", relation: "alternative_to", status: "conditional", conditions: "CMake describes native builds in a declarative CMake language and emits Makefiles, Ninja files or IDE projects, while Meson describes native projects in Python-like meson.build files and generates Ninja or Visual Studio builds.", evidence_ids: ["ev-001"]}
  - {target_id: "tech:ninja", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "CMake includes Ninja and Ninja Multi-Config generators for native builds.", status: "verified", evidence_ids: ["ev-004"]}
  - {target_id: "tech:make", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "CMake includes Unix Makefiles among its Makefile generators for native builds.", status: "verified", evidence_ids: ["ev-005"]}
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "Build scripts are code: review third-party CMake modules (FetchContent/ExternalProject) before configuring untrusted projects."}
evidence:
  - {"id": "ev-001", "claim": "CMake's source Copyright file states CMake is distributed under the BSD 3-clause license.", "source_url": "https://gitlab.kitware.com/cmake/cmake/-/blob/master/Copyright", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official CMake help describes CMake as a cross-platform build-system generator driven by CMakeLists.txt language files.", "source_url": "https://cmake.org/cmake/help/latest/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 4.5.1 confirmed via Official CMake download page: 'Latest Release (4.5.1)' with cmake-4.5.1 source/binary files. (accessed 2026-12-12).", "source_url": "https://cmake.org/download/", "source_tier": "tier1_official_primary", "version_scope": "4.5.1", "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official CMake generators manual lists Ninja and Ninja Multi-Config among its generator types.", source_url: "https://cmake.org/cmake/help/latest/manual/cmake-generators.7.html", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-005", claim: "Official CMake generators manual lists Unix Makefiles among its Makefile generator types.", source_url: "https://cmake.org/cmake/help/latest/manual/cmake-generators.7.html", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
unknowns:
  - "The exact latest stable CMake minor release was not recorded; check cmake.org/download before pinning a minimum version."
spec:
  role: "task_runner"
  target_languages: ["C", "C++", "Fortran"]
  install_methods: ["system_package_manager", "homebrew", "pip_wheel"]
  supported_specs: ["CMake language", "CPack", "CTest"]
  native_targets: ["linux-x64", "darwin-arm64", "windows-x64"]
---

# CMake

## Overview
CMake is a build-system generator: you declare targets, sources, and dependencies in `CMakeLists.txt`, and CMake emits native build files for Make, Ninja, Visual Studio, or Xcode. It standardizes configure-time dependency discovery (`find_package`), testing (CTest), and packaging (CPack) for native projects. Modern CMake favors target-based usage (`target_link_libraries`) over global variables.

## When to use
- You build native C/C++ (or Fortran) projects across OSes and generators and need reproducible configure/build/test/package workflows.
- C/C++ libraries and applications shipped across Linux, macOS, and Windows with IDE projects generated per platform.

## When to avoid
- You work in a managed single-language ecosystem (Cargo, npm) whose built-in build works without a generator layer.
- Pure managed-language projects where Cargo/Gradle/npm already solve build and dependency needs.

## Installation and setup
Install CMake from your distribution:
```bash
sudo apt install -y cmake
cmake --version
```

## Configuration and usage
A minimal target-based `CMakeLists.txt`:
```cmake
cmake_minimum_required(VERSION 3.16)
project(hello C)

add_executable(hello main.c)
target_compile_features(hello PRIVATE c_std_11)
```

## Limitations and trade-offs
- Configure-time script execution makes builds powerful but hard to sandbox and debug.
- Legacy global-variable style in old projects mixes poorly with modern target-based guidance.
- Portability across generators and platforms versus a historically idiosyncratic scripting language and variable semantics.

## Security and trust
- `cmake` configure executes project script with your privileges; inspect `FetchContent` downloads before running.
- Pin dependency versions/tags and verify hashes for ExternalProject/FetchContent fetches in CI.

## Version notes
- CMake releases follow major.minor trains; exact latest stable minor was not recorded (see unknowns).
- Set `cmake_minimum_required` to the oldest version your team supports, not to the newest feature.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | CMake's source Copyright file states CMake is distributed under the BSD 3-clause license. | gitlab.kitware.com/cmake/cmake/-/blob/master/Copyright | 2026-12-11 |
| `ev-002` | Official CMake help describes CMake as a cross-platform build-system generator driven by CMakeLists.txt language files. | cmake.org/cmake/help/latest/ | 2026-12-11 |

**Unknowns:** The exact latest stable CMake minor release was not recorded; check cmake.org/download before pinning a minimum version.
