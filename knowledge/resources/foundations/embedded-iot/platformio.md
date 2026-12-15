---
schema_version: "2.0.0"
id: "tech:platformio"
record_revision: 2
kind: "developer_tool"
name: PlatformIO
aliases: []
summary: Cross-platform IDE and unified tooling for embedded development across many microcontroller platforms and frameworks.
primary_category: "foundations"
subcategory: "embedded-iot"
tags: [open-source, embedded, cli-first, cross-platform, ci-cd]
maintainer: {name: PlatformIO Labs, type: company, url: 'https://platformio.org'}
external_ids: {github_repo: platformio/platformio-core}
links:
  official_site: https://platformio.org
  documentation: https://docs.platformio.org/en/latest/
  repository: https://github.com/platformio/platformio-core
  changelog: https://github.com/platformio/platformio-core/releases
  pricing: null
  security_advisories: null
license: {spdx: Apache-2.0, status: verified, evidence_ids: [ev-001]}
pricing: {model: open_source_free, summary: Apache-2.0 licensed open-source core tooling., status: verified, evidence_ids: [ev-001]}
platforms: [linux, macos, windows, cross-platform]
languages: [C, C++]
software_status:
  state: "active"
  replaced_by: null
  note: Unified `platformio.ini` projects across ARM, ESP, AVR, and more, plus VS Code IDE.
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"6.2.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2014-06-15"},{"major":"1","status":"eol","released_at":"2015-02-27","snapshot_path":"knowledge/versions/tech-platformio/1.md","migration_url":"https://api.github.com/repos/platformio/platformio-core/releases?per_page=100&page=1"},{"major":"2","status":"eol","released_at":"2015-05-22","snapshot_path":"knowledge/versions/tech-platformio/2.md","migration_url":"https://api.github.com/repos/platformio/platformio-core/releases?per_page=100&page=1"},{"major":"3","status":"eol","released_at":"2016-09-08","snapshot_path":"knowledge/versions/tech-platformio/3.md","migration_url":"https://api.github.com/repos/platformio/platformio-core/releases?per_page=100&page=1"},{"major":"4","status":"eol","released_at":"2019-07-10","snapshot_path":"knowledge/versions/tech-platformio/4.md","migration_url":"https://api.github.com/repos/platformio/platformio-core/releases?per_page=100&page=1"},{"major":"5","status":"unknown","released_at":"2020-09-03"},{"major":"6","status":"current","released_at":"2022-05-16"}]}
fit:
  use_when:
    - statement: You juggle several microcontroller platforms/frameworks and want one ini-driven build, upload, and debug flow.
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: You are locked to one vendor SDK's native flow (e.g. pure ESP-IDF) and prefer its exact tooling.
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: One workflow across platforms versus abstraction leaks when a framework needs bespoke tooling.
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: 'tech:cmake', relation: works_with, source_version_range: null, target_version_range: null, conditions: PlatformIO can integrate CMake-based projects and framework toolchains per environment., status: verified, evidence_ids: [ev-002]}
  - target_id: "tech:arduino"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "PlatformIO projects can target the Arduino framework through platformio.ini environments."
    status: "verified"
    evidence_ids: ["ev-006"]
  - target_id: "tech:vscode"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "PlatformIO IDE integrates with VS Code as an embedded development environment."
    status: "verified"
    evidence_ids: ["ev-007"]
security: {execution_model: local_code, osv_ecosystem: null, openssf_scorecard: null, permissions_required: [filesystem_read_write, network_outbound], trust_notes: Platforms/frameworks download toolchains at build time; mirror or pin them for offline/regulated builds.}
evidence:
  - {id: ev-001, claim: The platformio/platformio-core repository LICENSE states PlatformIO Core is distributed under the Apache License 2.0., source_url: 'https://github.com/platformio/platformio-core/blob/develop/LICENSE', source_tier: tier1_official_primary, version_scope: all, observed_at: '2026-12-11'}
  - {id: ev-002, claim: 'PlatformIO documentation describes a unified embedded workflow (build, test, debug, monitor) configured by `platformio.ini` across many platforms.', source_url: 'https://docs.platformio.org/en/latest/', source_tier: tier1_official_primary, version_scope: current, observed_at: '2026-12-11'}
  - {id: "ev-003", claim: "Official platformio/platformio-core release v6.2.0 confirms latest stable version 6.2.0.", source_url: "https://github.com/platformio/platformio-core/releases/tag/v6.2.0", source_tier: "tier1_official_primary", version_scope: "6.2.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official platformio/platformio-core releases page publishes the PlatformIO Core release history used for tracked majors."
    source_url: "https://github.com/platformio/platformio-core/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official platformio/platformio-core releases page lists versioned PlatformIO Core releases."
    source_url: "https://github.com/platformio/platformio-core/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official PlatformIO documentation covers the Arduino framework for PlatformIO projects."
    source_url: "https://docs.piolabs.com/hardware/frameworks/arduino"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official PlatformIO documentation describes PlatformIO IDE for VS Code."
    source_url: "https://docs.piolabs.com/guides/ide/vscode"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - The exact latest stable PlatformIO Core minor was not recorded; check PlatformIO releases before pinning.
spec:
  interface: cli
  install_methods: [pip, ide_extension, standalone_installer]
  primary_workflows: [pio run, pio device monitor, library management]
  config_files: [platformio.ini]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: true
---

# PlatformIO

## Overview
PlatformIO unifies embedded development behind `platformio.ini`: each environment selects a platform (espressif32, stm32, avr…), framework (Arduino, ESP-IDF, Zephyr…), and board, and `pio` builds, uploads, tests, and monitors. It downloads toolchains on demand and offers a VS Code-based IDE on top of the same core.

## When to use
- You juggle several microcontroller platforms/frameworks and want one ini-driven build, upload, and debug flow.
- Multi-platform embedded teams, prototypes spanning several MCU families, and CI builds from one ini file.

## When to avoid
- You are locked to one vendor SDK's native flow (e.g. pure ESP-IDF) and prefer its exact tooling.
- Single-vendor projects that need the vendor SDK's exact, unmediated workflow.

## Installation and setup
Install PlatformIO Core with pip (or pipx):
```bash
pip install -U platformio
pio --version
```

## Configuration and usage
A minimal `platformio.ini` with two environments:
```ini
[env:native]
platform = native
build_flags = -std=c++17

[env:esp32]
platform = espressif32
board = esp32dev
framework = arduino
```

## Limitations and trade-offs
- Downloads toolchains/platforms on first build — slow or impossible offline without caching.
- Framework quirks surface through the abstraction; some projects drop to native SDKs.
- One workflow across platforms versus abstraction leaks when a framework needs bespoke tooling.

## Security and trust
- First builds fetch compilers from the network; pin platform/framework versions in CI.
- Audit libraries added via the registry — they compile into privileged firmware.

## Version notes
- PlatformIO Core follows semver-style releases; exact latest minor was not recorded.
- Run `pio pkg update` deliberately; inspect platform bumps in lockstep with CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The platformio/platformio-core repository LICENSE states PlatformIO Core is distributed under the Apache License 2.0. | github.com/platformio/platformio-core/blob/develop/LICENSE | 2026-12-11 |
| `ev-002` | PlatformIO documentation describes a unified embedded workflow (build, test, debug, monitor) configured by `platformio.ini` across many platforms. | docs.platformio.org/en/latest/ | 2026-12-11 |

**Unknowns:** The exact latest stable PlatformIO Core minor was not recorded; check PlatformIO releases before pinning.
