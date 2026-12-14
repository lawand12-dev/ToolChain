---
schema_version: "2.0.0"
id: "tech:vcpkg"
record_revision: 1
kind: "runtime_toolchain"
name: vcpkg
aliases: []
summary: Microsoft's C and C++ package manager fetching and building ports from a curated registry with CMake integration.
primary_category: "foundations"
subcategory: "package-managers"
tags: [open-source, package-manager, cli-first, ci-cd, cross-platform, compiler]
maintainer: {name: Microsoft, type: company, url: 'https://www.microsoft.com'}
external_ids: {github_repo: microsoft/vcpkg}
links:
  official_site: https://vcpkg.io
  documentation: https://learn.microsoft.com/en-us/vcpkg/
  repository: https://github.com/microsoft/vcpkg
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: MIT, status: verified, evidence_ids: [ev-001]}
pricing: {model: open_source_free, summary: MIT-licensed open-source package manager., status: verified, evidence_ids: [ev-001]}
platforms: [linux, macos, windows, cross-platform]
languages: [C, C++]
software_status:
  state: "active"
  replaced_by: null
  note: Manifest mode (`vcpkg.json`) is the recommended modern workflow.
verification: {status: partially_verified, last_verified_at: '2026-12-11', review_interval_days: 180}
versions: {"scheme":"date_based","latest_stable":"2026.10.16","lts":null,"tracked_majors":[{"major":"2019","status":"eol","released_at":"2019-07-19"},{"major":"2020","status":"eol","released_at":"2020-02-06","snapshot_path":"knowledge/versions/tech-vcpkg/2020.md","migration_url":"https://api.github.com/repos/microsoft/vcpkg/releases?per_page=100&page=1"},{"major":"2021","status":"eol","released_at":"2021-05-02","snapshot_path":"knowledge/versions/tech-vcpkg/2021.md","migration_url":"https://api.github.com/repos/microsoft/vcpkg/releases?per_page=100&page=1"},{"major":"2022","status":"eol","released_at":"2022-02-25","snapshot_path":"knowledge/versions/tech-vcpkg/2022.md","migration_url":"https://api.github.com/repos/microsoft/vcpkg/releases?per_page=100&page=1"},{"major":"2023","status":"eol","released_at":"2023-01-09","snapshot_path":"knowledge/versions/tech-vcpkg/2023.md","migration_url":"https://api.github.com/repos/microsoft/vcpkg/releases?per_page=100&page=1"},{"major":"2024","status":"unknown","released_at":"2024-01-13"},{"major":"2025","status":"unknown","released_at":"2025-01-17"},{"major":"2026","status":"current","released_at":"2026-01-21"}]}
fit:
  use_when:
    - statement: You build CMake C++ projects and want curated ports built from source with one manifest file.
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: You need prebuilt binaries everywhere or publish your own binary packages (Conan fits better).
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: Simple curated registry and CMake toolchain versus source-build times and less custom packaging control.
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: 'tech:cmake', relation: works_with, source_version_range: null, target_version_range: null, conditions: vcpkg ships a CMake toolchain file that CMake projects consume directly., status: verified, evidence_ids: [ev-002]}
security: {execution_model: local_code, osv_ecosystem: null, openssf_scorecard: null, permissions_required: [filesystem_read_write, network_outbound], trust_notes: Ports build from source with local toolchains; review port patches and pin the vcpkg baseline.}
evidence:
  - {id: ev-001, claim: The microsoft/vcpkg repository LICENSE.txt states vcpkg is distributed under the MIT License., source_url: 'https://github.com/microsoft/vcpkg/blob/master/LICENSE.txt', source_tier: tier1_official_primary, version_scope: all, observed_at: '2026-12-11'}
  - {id: ev-002, claim: Microsoft's vcpkg documentation describes vcpkg as a C/C++ package manager with manifest mode and CMake/MSBuild integration., source_url: 'https://learn.microsoft.com/en-us/vcpkg/', source_tier: tier1_official_primary, version_scope: current, observed_at: '2026-12-11'}
  - {"id": "ev-003", "claim": "Latest stable version 2026.10.16 confirmed via GitHub releases/latest redirects to tag 2026.10.16 in official microsoft/vcpkg repo. (accessed 2026-12-12).", "source_url": "https://github.com/microsoft/vcpkg/releases/tag/2026.10.16", "source_tier": "tier1_official_primary", "version_scope": "2026.10.16", "observed_at": "2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:vcpkg: versions.tracked_majors (source: https://github.com/microsoft/vcpkg/releases).'
    source_url: https://github.com/microsoft/vcpkg/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://api.github.com/repos/microsoft/vcpkg/releases?per_page=100&page=1). github releases microsoft/vcpkg: major 2019 last tag 2019.12 published 2020-01-09; major 2021 fi…'
    source_url: https://api.github.com/repos/microsoft/vcpkg/releases?per_page=100&page=1
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - vcpkg versions are monthly date-stamped baselines; no latest_stable is recorded.
spec:
  role: package_manager
  target_languages: [C, C++]
  install_methods: [git_clone_bootstrap]
  lockfile_formats: [vcpkg-lock.json]
  supported_specs: [Manifest mode, CMake toolchain, MSBuild integration]
  native_targets: [linux-x64, darwin-arm64, windows-x64]
---

# vcpkg

## Overview
vcpkg is Microsoft's C/C++ package manager: a curated registry of ports (fmt, protobuf, OpenSSL, …) that it builds from source and exposes through a CMake toolchain file or MSBuild properties. Manifest mode declares `vcpkg.json` dependencies per project and pins a baseline commit for reproducible port versions.

## When to use
- You build CMake C++ projects and want curated ports built from source with one manifest file.
- CMake-first C++ applications needing curated libraries built from source on Windows/Linux/macOS.

## When to avoid
- You need prebuilt binaries everywhere or publish your own binary packages (Conan fits better).
- Shipping your own prebuilt binary packages across consumers — that is Conan's centre of gravity.

## Installation and setup
Clone vcpkg and bootstrap it:
```bash
git clone https://github.com/microsoft/vcpkg.git
./vcpkg/bootstrap-vcpkg.sh
```

## Configuration and usage
Declare dependencies in manifest mode (`vcpkg.json`):
```json
{
  "dependencies": [ "fmt", "spdlog" ]
}
```

## Limitations and trade-offs
- Source builds make cold CI slow until binary caching is configured.
- Registry curation means niche libraries may be absent or lag upstream.
- Simple curated registry and CMake toolchain versus source-build times and less custom packaging control.

## Security and trust
- Ports execute build scripts locally; stick to the official registry and pin baselines.
- Enable binary caching with vetted storage and audit new ports before adoption.

## Version notes
- vcpkg ships monthly date-stamped baselines; no latest_stable is recorded.
- Update the `builtin-baseline` deliberately and rebuild/test the port set.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The microsoft/vcpkg repository LICENSE.txt states vcpkg is distributed under the MIT License. | github.com/microsoft/vcpkg/blob/master/LICENSE.txt | 2026-12-11 |
| `ev-002` | Microsoft's vcpkg documentation describes vcpkg as a C/C++ package manager with manifest mode and CMake/MSBuild integration. | learn.microsoft.com/en-us/vcpkg/ | 2026-12-11 |

**Unknowns:** vcpkg versions are monthly date-stamped baselines; no latest_stable is recorded.
