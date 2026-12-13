---
schema_version: "2.0.0"
id: "tech:meson"
record_revision: 1
kind: "runtime_toolchain"
name: "Meson"
aliases: []
summary: "Build system describing native projects in Python-like meson.build files and generating fast Ninja or Visual Studio builds across platforms."
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source", "cross-platform", "ci-cd", "compiler", "cli-first"]
maintainer: {"name": "Meson Contributors", "type": "community", "url": "https://mesonbuild.com"}
external_ids: {"github_repo": "mesonbuild/meson"}
links:
  official_site: "https://mesonbuild.com"
  documentation: "https://mesonbuild.com/Getting-started.html"
  repository: "https://github.com/mesonbuild/meson"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "Apache-2.0", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "Apache-2.0 licensed open-source build system.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Pure-Python tool that generates Ninja (default), Visual Studio, or Xcode backends."
verification: {"status": "partially_verified", "last_verified_at": "2026-12-11", "review_interval_days": 180}
versions: {"scheme": "semver", "latest_stable": "1.12.1", "lts": null, "tracked_majors": [{major: "0", status: "unknown", released_at: "2014-06-15"}, {major: "1", status: "current", released_at: "2022-12-23"}]}
fit:
  use_when:
    - statement: "You build native C/C++/Rust projects portably and want readable build definitions, fast reconfiguration, and first-class tests/benchmarks."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You maintain a legacy CMake project with deep custom modules, or you need Bazel-style hermetic remote execution at monorepo scale."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Readable fast builds and good defaults versus a younger ecosystem than CMake and no hermetic action graph like Bazel."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:cmake", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Meson is a modern alternative to CMake for describing native builds, favouring readability and Ninja backends.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:bazel", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Bazel scales hermetic builds to huge monorepos; Meson targets portable single-project native builds with simpler setup.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:rust", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Meson natively builds Rust targets alongside C/C++ in mixed-language native projects.", "status": "verified", "evidence_ids": ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "meson.build logic and wrap downloads execute at configure time; review wraps/subprojects of untrusted projects before configuring."}
evidence:
  - {"id": "ev-001", "claim": "The mesonbuild/meson repository COPYING file states Meson is distributed under the Apache License 2.0.", "source_url": "https://github.com/mesonbuild/meson/blob/main/COPYING", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official Meson getting-started documentation describes Meson as a build system designed to be both fast and user-friendly using Ninja as backend.", "source_url": "https://mesonbuild.com/Getting-started.html", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 1.12.1 confirmed via Official Meson GitHub releases: '1.12.1 Latest' with meson-1.12.1.tar.gz. (accessed 2026-12-12).", "source_url": "https://github.com/mesonbuild/meson/releases", "source_tier": "tier1_official_primary", "version_scope": "1.12.1", "observed_at": "2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:meson: versions.tracked_majors (source: https://github.com/mesonbuild/meson/releases).'
    source_url: https://github.com/mesonbuild/meson/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "The exact latest stable Meson release minor was not recorded; check mesonbuild.com/Release-notes before pinning a minimum version."
spec:
  role: "task_runner"
  target_languages: ["C", "C++", "Rust", "Fortran"]
  install_methods: ["pip", "system_package_manager", "homebrew"]
  supported_specs: ["meson.build language", "Ninja backend", "wrap subprojects"]
  native_targets: ["linux-x64", "darwin-arm64", "windows-x64"]
---

# Meson

## Overview
Meson is a build system for native projects that reads readable, Python-like `meson.build` files and generates Ninja build files (or Visual Studio/Xcode projects). It emphasises fast reconfiguration, good defaults for tests and benchmarks, and dependency handling via pkg-config and CMake fallbacks. Many GNOME, Rust/C hybrid, and cross-platform C++ projects use it in place of legacy Make/CMake setups.

## When to use
- You build native C/C++/Rust projects portably and want readable build definitions, fast reconfiguration, and first-class tests/benchmarks.
- Cross-platform C/C++ libraries and apps, GNOME/GTK projects, and mixed C/Rust builds.

## When to avoid
- You maintain a legacy CMake project with deep custom modules, or you need Bazel-style hermetic remote execution at monorepo scale.
- Huge hermetic monorepos where Bazel/Buck2 remote execution is the requirement.

## Installation and setup
Install Meson with pip (or your distribution):
```bash
pip install meson
meson --version
```

## Configuration and usage
A minimal `meson.build`, then configure with `meson setup builddir` and compile with `meson compile -C builddir`:
```meson
project('hello', 'c')

executable('hello', 'main.c')
```

## Limitations and trade-offs
- Wrap/subproject downloads at configure time need review and network policy in locked-down CI.
- Ecosystem depth (modules, IDE integration) trails CMake's decades of accumulated packages.
- Readable fast builds and good defaults versus a younger ecosystem than CMake and no hermetic action graph like Bazel.

## Security and trust
- `meson setup` executes build-definition logic; inspect fetched wraps before configuring untrusted trees.
- Pin wrap versions/hashes and prefer system dependencies in reproducible CI builds.

## Version notes
- Meson follows semver with frequent minors; the exact latest stable minor was not recorded (see unknowns).
- Declare `meson_version` minimums conservatively so older distro Meson in CI still configures the project.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The mesonbuild/meson repository COPYING file states Meson is distributed under the Apache License 2.0. | github.com/mesonbuild/meson/blob/main/COPYING | 2026-12-11 |
| `ev-002` | Official Meson getting-started documentation describes Meson as a build system designed to be both fast and user-friendly using Ninja as backend. | mesonbuild.com/Getting-started.html | 2026-12-11 |

**Unknowns:** The exact latest stable Meson release minor was not recorded; check mesonbuild.com/Release-notes before pinning a minimum version.
