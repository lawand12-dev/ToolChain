---
schema_version: "2.0.0"
id: "tech:fpm"
record_revision: 2
kind: "runtime_toolchain"
name: "fpm (Fortran Package Manager)"
aliases: []
summary: "Package manager and build system for Fortran fetching dependencies, building projects, and running executables and tests from a simple manifest."
primary_category: "foundations"
subcategory: "package-managers"
tags: ["package-manager", "open-source", "cross-platform", "compiler"]
maintainer: {name: "Fortran community", type: "community", url: "https://fpm.fortran-lang.org/"}
external_ids: {github_repo: "fortran-lang/fpm"}
links:
  official_site: "https://fpm.fortran-lang.org/"
  documentation: "https://fpm.fortran-lang.org/en/for_users/"
  repository: "https://github.com/fortran-lang/fpm"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "MIT", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "MIT-licensed open-source Fortran package manager.", status: "verified", evidence_ids: ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Fortran"]
software_status:
  state: "active"
  replaced_by: null
  note: "fpm is the community-standard build and package tool for modern Fortran."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.14.0", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2020-11-25"}]}
fit:
  use_when:
    - statement: "You build Fortran applications or libraries and need dependency fetching, reproducible builds, and test running."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You maintain legacy Fortran built only with vendor makefiles, or need non-Fortran package management tooling."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Simple fpm.toml workflows for Fortran versus a Fortran-only toolchain with a younger ecosystem."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:fortran", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "fpm builds and packages Fortran projects declared in fpm.toml manifests.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:cargo", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "fpm mirrors Cargo's manifest-driven model for the Fortran ecosystem.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:gcc"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "fpm README bootstraps fpm by compiling with gfortran, the GCC Fortran compiler; projects using a different Fortran compiler use that compiler instead."
    status: "conditional"
    evidence_ids: ["ev-005"]
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "fpm fetches dependencies and runs builds locally; review fpm.toml dependencies and build scripts before running fpm."}
evidence:
  - {"id": "ev-001", "claim": "The fortran-lang/fpm repository LICENSE states fpm is distributed under the MIT license.", "source_url": "https://github.com/fortran-lang/fpm/blob/master/LICENSE", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "fpm documentation describes fpm as a package manager and build system for Fortran projects.", "source_url": "https://fpm.fortran-lang.org/en/for_users/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {id: "ev-003", claim: "Official fortran-lang/fpm release v0.14.0 confirms version 0.14.0 exists as a published GitHub release.", source_url: "https://github.com/fortran-lang/fpm/releases/tag/v0.14.0", source_tier: "tier1_official_primary", version_scope: "0.14.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official fortran-lang/fpm releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/fortran-lang/fpm/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official fpm README bootstrap example compiles fpm.F90 with gfortran to build fpm itself."
    source_url: "https://raw.githubusercontent.com/fortran-lang/fpm/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "The exact latest stable fpm release minor was not recorded; check fpm.fortran-lang.org before pinning."
  - "Which Fortran compiler your project targets alongside fpm was not recorded."
spec:
  role: "package_manager"
  target_languages: ["Fortran"]
  install_methods: ["system_package_manager", "binary_release", "source_build"]
  lockfile_formats: ["fpm.toml"]
  supported_specs: ["Fortran packages", "fpm.toml manifests"]
  native_targets: ["linux-x64", "darwin-arm64", "windows-x64"]
---

# fpm (Fortran Package Manager)

## Overview
fpm is the Fortran Package Manager and build system: a project declares its package, executables, tests, and dependencies in fpm.toml, and fpm fetches dependencies from Git repositories, builds libraries and programs with a detected Fortran compiler, and runs tests. It brings the Cargo-style manifest workflow to modern Fortran development.

## When to use
- You build Fortran applications or libraries and need dependency fetching, reproducible builds, and test running.

## When to avoid
- You maintain legacy Fortran built only with vendor makefiles, or need non-Fortran package management tooling.

## Installation and setup
Install fpm from your package manager or a binary release, then verify:
```bash
brew install fpm
fpm --version
fpm new hello && cd hello && fpm run
```

## Configuration and usage
Run a scaffolded Fortran hello-world package built with fpm:
```fortran
program hello
  print *, "Hello from fpm"
end program hello
```

## Limitations and trade-offs
- fpm is Fortran-specific, so polyglot repos still need a general build system alongside it.
- Dependency availability depends on which Fortran packages publish fpm-compatible metadata.
- Simple fpm.toml workflows for Fortran versus a Fortran-only toolchain with a younger ecosystem.

## Security and trust
- fpm fetches dependencies and runs builds locally; review fpm.toml dependencies and build scripts before running fpm.
- Pin the exact version you deploy and track upstream security advisories for your release line.

## Version notes
- fpm ships semver releases; exact latest minor was not recorded.
- Pin fpm together with your Fortran compiler version for reproducible builds.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The fortran-lang/fpm repository LICENSE states fpm is distributed under the MIT license. | github.com/fortran-lang/fpm/blob/master/LICENSE | 2026-12-11 |
| `ev-002` | fpm documentation describes fpm as a package manager and build system for Fortran projects. | fpm.fortran-lang.org/en/for_users | 2026-12-11 |

**Unknowns:** The exact latest stable fpm release minor was not recorded; check fpm.fortran-lang.org before pinning. Which Fortran compiler your project targets alongside fpm was not recorded.
