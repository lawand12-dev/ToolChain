---
schema_version: "2.0.0"
id: "tech:scons"
record_revision: 2
kind: "runtime_toolchain"
name: SCons
aliases: []
summary: Python-based build tool constructing software from declarative SConstruct scripts with automatic dependency discovery.
primary_category: "foundations"
subcategory: "build-systems"
tags: [open-source, python, cli-first, ci-cd, cross-platform, extensible]
maintainer: {name: SCons Contributors, type: community, url: 'https://scons.org'}
external_ids: {github_repo: scons/scons}
links:
  official_site: https://scons.org
  documentation: https://scons.org/documentation.html
  repository: https://github.com/scons/scons
  changelog: https://github.com/scons/scons/releases
  pricing: null
  security_advisories: null
license: {spdx: MIT, status: verified, evidence_ids: [ev-001]}
pricing: {model: open_source_free, summary: MIT-licensed open-source build tool., status: verified, evidence_ids: [ev-001]}
platforms: [linux, macos, windows, cross-platform]
languages: [Python, C, C++]
software_status:
  state: "active"
  replaced_by: null
  note: Python-driven successor in spirit to Make; popular in embedded and game tooling circles.
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: semver, latest_stable: "4.11.1", lts: null, tracked_majors: [{major: "4", status: "current", released_at: "2021-01-19"}]}
fit:
  use_when:
    - statement: You want a programmable Python build describing C/C++ targets without writing a generator first.
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: You need CMake's cross-generator ecosystem or a minimal-footprint native build executor.
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: Full Python programmability and content signatures versus slower startups and a smaller community.
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: 'tech:cmake', relation: alternative_to, source_version_range: null, target_version_range: null, conditions: 'SCons and CMake both describe native builds; SCons is Python-native, CMake generates other build files.', status: verified, evidence_ids: [ev-002]}
  - {target_id: 'tech:meson', relation: alternative_to, source_version_range: null, target_version_range: null, conditions: 'SCons and Meson both build native code; Meson favours a restricted DSL, SCons full Python.', status: verified, evidence_ids: [ev-002]}
  - target_id: "tech:python"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "SCons is written in Python and reads Python SConstruct configuration files."
    status: "verified"
    evidence_ids: ["ev-005"]
security: {execution_model: local_code, osv_ecosystem: null, openssf_scorecard: null, permissions_required: [filesystem_read_write, network_outbound], trust_notes: SConstruct files are Python code executed locally; review third-party build scripts before running scons.}
evidence:
  - {id: ev-001, claim: The scons/scons repository LICENSE states SCons is distributed under the MIT License., source_url: 'https://github.com/scons/scons/blob/master/LICENSE', source_tier: tier1_official_primary, version_scope: all, observed_at: '2026-12-11'}
  - {id: ev-002, claim: 'Official SCons documentation describes SCons as a software construction tool based on Python, reading SConstruct files to build targets.', source_url: 'https://scons.org/documentation.html', source_tier: tier1_official_primary, version_scope: current, observed_at: '2026-12-11'}
  - {id: "ev-003", claim: "Official scons/scons release 4.11.1 confirms latest stable version 4.11.1 (accessed 2026-12-12).", source_url: "https://github.com/scons/scons/releases/tag/4.11.1", source_tier: "tier1_official_primary", version_scope: "4.11.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official scons/scons releases page publishes the 4.x release history used for tracked majors."
    source_url: "https://github.com/scons/scons/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official SCons README lists SCons features including that it is written in Python and its configuration files are Python scripts."
    source_url: "https://github.com/scons/scons/blob/master/README.rst"
    source_tier: "tier1_official_primary"
    version_scope: "current"
    observed_at: "2026-12-15"
unknowns:
  - The exact latest stable SCons minor was not recorded; check scons.org/download before pinning.
spec:
  role: task_runner
  target_languages: [C, C++, Python]
  install_methods: [pip, system_package_manager]
  supported_specs: [SConstruct files, Content-based signatures]
  native_targets: [linux-x64, darwin-arm64, windows-x64]
---

# SCons

## Overview
SCons is a Python-based build tool: `SConstruct` files are Python programs that declare targets with builders such as `Program` and `Library`, and SCons scans includes and signatures to rebuild correctly. It replaces Make's timestamp fragility with content hashes. Its full-Python model is powerful for custom embedded and game pipelines.

## When to use
- You want a programmable Python build describing C/C++ targets without writing a generator first.
- Python-centric teams building C/C++ firmware or tools with custom builders and generators.

## When to avoid
- You need CMake's cross-generator ecosystem or a minimal-footprint native build executor.
- Projects standardised on CMake generators or needing the fastest possible cold builds.

## Installation and setup
Install SCons with pip:
```bash
pip install scons
scons --version
```

## Configuration and usage
A minimal `SConstruct`:
```python
env = Environment()
env.Program("hello", "hello.c")
```

## Limitations and trade-offs
- Python startup and signature storage make very large builds slower to start than Ninja.
- Smaller community and fewer ready-made builders than CMake ecosystems.
- Full Python programmability and content signatures versus slower startups and a smaller community.

## Security and trust
- SConstruct/SConscript files execute arbitrary Python; inspect downloaded build scripts first.
- Pin SCons and toolchain variants in CI for reproducible builds.

## Version notes
- SCons follows semver-style releases; exact latest minor was not recorded.
- Note signature-database changes in release notes when upgrading.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The scons/scons repository LICENSE.txt states SCons is distributed under the MIT License. | github.com/scons/scons/blob/master/LICENSE.txt | 2026-12-11 |
| `ev-002` | Official SCons documentation describes SCons as a software construction tool based on Python, reading SConstruct files to build targets. | scons.org/documentation.html | 2026-12-11 |

**Unknowns:** The exact latest stable SCons minor was not recorded; check scons.org/download before pinning.
