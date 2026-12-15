---
schema_version: "2.0.0"
id: "tech:conan"
record_revision: 2
kind: "runtime_toolchain"
name: Conan
aliases: []
summary: Decentralised C and C++ package manager building and consuming libraries across compilers, configurations, and repositories.
primary_category: "foundations"
subcategory: "package-managers"
tags: [open-source, package-manager, cli-first, ci-cd, cross-platform]
maintainer: {name: JFrog (Conan Project), type: company, url: 'https://conan.io'}
external_ids: {github_repo: conan-io/conan}
links:
  official_site: https://conan.io
  documentation: https://docs.conan.io/2/
  repository: https://github.com/conan-io/conan
  changelog: https://github.com/conan-io/conan/releases
  pricing: null
  security_advisories: null
license: {spdx: MIT, status: verified, evidence_ids: [ev-001]}
pricing: {model: open_source_free, summary: MIT-licensed open-source package manager; ConanCenter is community-hosted., status: verified, evidence_ids: [ev-001]}
platforms: [linux, macos, windows, cross-platform]
languages: [C, C++, Python]
software_status:
  state: "active"
  replaced_by: null
  note: Conan 2.x is the current line; recipes build from source or consume prebuilt binaries.
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2.35.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2017-09-20"},{"major":"1","status":"unknown","released_at":"2018-01-10"},{"major":"2","status":"current","released_at":"2023-02-22"}]}
fit:
  use_when:
    - statement: You manage C/C++ dependencies reproducibly across compilers and configurations with recipes and binary caching.
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: You only need system packages or a lockfile-only vendoring flow; Conan's recipe model is heavier.
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: Powerful recipe/build-service model versus a steep learning curve (profiles, settings, packages).
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: 'tech:cmake', relation: works_with, source_version_range: null, target_version_range: null, conditions: Conan generates CMakeDeps/CMakeToolchain files consumed by CMake builds., status: verified, evidence_ids: [ev-002]}
  - target_id: "tech:meson"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Conan provides tested support for Meson builds alongside CMake and other build systems."
    status: "verified"
    evidence_ids: ["ev-006"]
  - target_id: "tech:cpp"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Conan manages C and C++ packages for consumers in C/C++ builds."
    status: "verified"
    evidence_ids: ["ev-007"]
security: {execution_model: local_code, osv_ecosystem: null, openssf_scorecard: null, permissions_required: [filesystem_read_write, network_outbound], trust_notes: Conan recipes execute build code; review recipes and remotes before consuming packages.}
evidence:
  - {id: ev-001, claim: The conan-io/conan repository LICENSE.md states Conan is distributed under the MIT License., source_url: 'https://github.com/conan-io/conan/blob/develop2/LICENSE.md', source_tier: tier1_official_primary, version_scope: all, observed_at: '2026-12-11'}
  - {id: ev-002, claim: 'Official Conan 2 documentation describes Conan as a decentralised C/C++ package manager using recipes, profiles, and lockfiles.', source_url: 'https://docs.conan.io/2/', source_tier: tier1_official_primary, version_scope: current, observed_at: '2026-12-11'}
  - {id: "ev-003", claim: "Official conan-io/conan release 2.35.0 confirms latest stable version 2.35.0.", source_url: "https://github.com/conan-io/conan/releases/tag/2.35.0", source_tier: "tier1_official_primary", version_scope: "2.35.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official conan-io/conan releases page publishes the release history used for tracked majors."
    source_url: "https://github.com/conan-io/conan/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official conan-io/conan releases page lists published Conan releases used for tracked majors."
    source_url: "https://github.com/conan-io/conan/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Conan README states Conan provides tested support for major build systems including Meson."
    source_url: "https://github.com/conan-io/conan/blob/develop2/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Conan 2 documentation describes Conan as a C/C++ package manager using recipes, profiles, and lockfiles."
    source_url: "https://docs.conan.io/2/"
    source_tier: "tier1_official_primary"
    version_scope: "current"
    observed_at: "2026-12-15"
unknowns:
  - The exact latest stable Conan 2.x minor was not recorded; check docs.conan.io or GitHub releases before pinning.
spec:
  role: package_manager
  target_languages: [C, C++]
  install_methods: [pip, standalone_installer]
  lockfile_formats: [conan.lock]
  supported_specs: [ConanCenter, Profiles, CMakeDeps generator]
  native_targets: [linux-x64, darwin-arm64, windows-x64]
---

# Conan

## Overview
Conan is the decentralised C/C++ package manager: recipes describe how to build libraries for a matrix of compilers/settings, and consumers fetch prebuilt binaries or build from source. Profiles capture toolchain configurations, lockfiles pin recipes, and generators (CMakeDeps, MSBuildDeps) wire packages into builds. ConanCenter hosts thousands of community recipes.

## When to use
- You manage C/C++ dependencies reproducibly across compilers and configurations with recipes and binary caching.
- C/C++ libraries and applications shipped across compilers/OSes with reproducible dependency builds.

## When to avoid
- You only need system packages or a lockfile-only vendoring flow; Conan's recipe model is heavier.
- Single-configuration projects where vcpkg manifest mode or system packages are enough.

## Installation and setup
Install Conan with pip:
```bash
pip install conan
conan --version
```

## Configuration and usage
A consumer `conanfile.txt`:
```ini
[requires]
fmt/10.2.1

[generators]
CMakeDeps
CMakeToolchain
```

## Limitations and trade-offs
- Recipe/profile modelling takes upfront investment before the payoff arrives.
- Binary compatibility across settings must be managed carefully (or rebuilt from source).
- Powerful recipe/build-service model versus a steep learning curve (profiles, settings, packages).

## Security and trust
- Recipes run arbitrary build code; audit recipes and Artifactory remotes before trusting them.
- Use lockfiles and revision pinning so CI consumes reviewed package revisions.

## Version notes
- Conan 2.x follows semver; exact latest minor was not recorded.
- Migrate recipes deliberately between majors; v1 recipes need checks.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The conan-io/conan repository LICENSE.md states Conan is distributed under the MIT License. | github.com/conan-io/conan/blob/develop2/LICENSE.md | 2026-12-11 |
| `ev-002` | Official Conan 2 documentation describes Conan as a decentralised C/C++ package manager using recipes, profiles, and lockfiles. | docs.conan.io/2/ | 2026-12-11 |

**Unknowns:** The exact latest stable Conan 2.x minor was not recorded; check docs.conan.io or GitHub releases before pinning.
