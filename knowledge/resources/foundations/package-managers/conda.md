---
schema_version: "2.0.0"
id: "tech:conda"
record_revision: 1
kind: "runtime_toolchain"
name: "Conda"
aliases: []
summary: "Cross-platform environment and package manager creating isolated environments and installing binary dependencies beyond pure Python packages."
primary_category: "foundations"
subcategory: "package-managers"
tags: ["open-source", "python", "package-manager", "cross-platform", "cli-first"]
maintainer: {"name": "Anaconda / Conda Community", "type": "company", "url": "https://www.anaconda.com"}
external_ids: {"github_repo": "conda/conda"}
links:
  official_site: "https://conda.io"
  documentation: "https://docs.conda.io/projects/conda/en/stable/"
  repository: "https://github.com/conda/conda"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "BSD-3-Clause", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "BSD-3-Clause licensed open-source tool.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Miniconda/Miniforge installers; environment.yml captures channels and dependencies incl. compiled libraries."
verification: {"status": "partially_verified", "last_verified_at": "2026-12-11", "review_interval_days": 180}
versions: {"scheme":"semver","latest_stable":"26.11.0","lts":null,"tracked_majors":[{"major":"4","status":"eol","released_at":"2016-06-03"},{"major":"22","status":"eol","released_at":"2022-09-20","snapshot_path":"knowledge/versions/tech-conda/22.md","migration_url":"https://api.github.com/repos/conda/conda/releases?per_page=100&page=1"},{"major":"23","status":"eol","released_at":"2023-01-18","snapshot_path":"knowledge/versions/tech-conda/23.md","migration_url":"https://api.github.com/repos/conda/conda/releases?per_page=100&page=1"},{"major":"24","status":"unknown","released_at":"2024-01-31"},{"major":"25","status":"unknown","released_at":"2025-01-17"},{"major":"26","status":"current","released_at":"2026-01-30"}]}
fit:
  use_when:
    - statement: "You need reproducible scientific/Python environments with compiled binary dependencies (BLAS, GDAL, CUDA-adjacent libs) across OSes."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You manage a small pure-Python app where venv+pip or uv is lighter than Conda's solver and channel model."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Binary-dependency reach and env isolation versus solver speed, channel-priority surprises, and heavier footprints."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:python", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Conda creates isolated environments with a pinned Python interpreter plus binary and Python packages.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:pip", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "pip installs Python packages into venvs; Conda additionally manages non-Python binary dependencies and environments.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:poetry", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Poetry manages Python project dependencies and publishing; Conda targets cross-language binary environments.", "status": "verified", "evidence_ids": ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write", "network_outbound"], "trust_notes": "Packages execute install scripts and native code; prefer trusted channels (conda-forge/defaults), pin env files, and audit channels."}
evidence:
  - {"id": "ev-001", "claim": "The conda/conda repository LICENSE.txt states Conda is distributed under the BSD 3-clause license.", "source_url": "https://github.com/conda/conda/blob/main/LICENSE.txt", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official Conda documentation describes Conda as an open-source package and environment manager for any language, especially Python scientific stacks.", "source_url": "https://docs.conda.io/projects/conda/en/stable/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 26.11.0 confirmed via Official conda/conda GitHub latest release tag 26.11.0. (accessed 2026-12-12).", "source_url": "https://github.com/conda/conda/releases/tag/26.11.0", "source_tier": "tier1_official_primary", "version_scope": "26.11.0", "observed_at": "2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:conda: versions.tracked_majors (source: https://github.com/conda/conda/releases).'
    source_url: https://github.com/conda/conda/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://api.github.com/repos/conda/conda/releases?per_page=100&page=1). github releases conda/conda: major 4 last tag 4.14.0 published 2022-08-03; major 24 first tag 24.1.0…'
    source_url: https://api.github.com/repos/conda/conda/releases?per_page=100&page=1
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "The exact latest stable Conda release minor was not recorded; check docs.conda.io releases before pinning a conda version."
spec:
  role: "package_manager"
  target_languages: ["Python"]
  install_methods: ["miniconda_installer", "miniforge_installer"]
  lockfile_formats: ["environment.yml"]
  supported_specs: ["conda channels (defaults, conda-forge)", "environment.yml"]
  native_targets: ["linux-x64", "linux-arm64", "darwin-arm64", "windows-x64"]
---

# Conda

## Overview
Conda is a package and environment manager that installs not just Python wheels but compiled binary dependencies — BLAS/LAPACK, GDAL, compilers, CUDA-adjacent libraries — from channels such as `defaults` and conda-forge. Environments are self-contained prefixes activated per shell, described declaratively in `environment.yml`. It remains the default for scientific Python stacks whose wheels cannot express native-library constraints.

## When to use
- You need reproducible scientific/Python environments with compiled binary dependencies (BLAS, GDAL, CUDA-adjacent libs) across OSes.
- Scientific computing, ML workstations, and CI images needing native libraries beyond wheels.

## When to avoid
- You manage a small pure-Python app where venv+pip or uv is lighter than Conda's solver and channel model.
- Simple web apps and libraries where pip/uv environments are sufficient and faster.

## Installation and setup
Install Miniconda with the official installer:
```bash
wget https://repo.anaconda.com/miniconda/Miniconda3-latest-Linux-x86_64.sh
bash Miniconda3-latest-Linux-x86_64.sh
conda --version
```

## Configuration and usage
A minimal `environment.yml`, applied with `conda env create -f environment.yml`:
```yaml
name: ml
channels:
  - defaults
dependencies:
  - python=3.12
  - numpy
```

## Limitations and trade-offs
- Solver runs on large environments can be slow and channel-priority misconfiguration causes surprising picks.
- Environment prefixes duplicate interpreters/libraries per project, consuming significant disk.
- Binary-dependency reach and env isolation versus solver speed, channel-priority surprises, and heavier footprints.

## Security and trust
- Only add trusted channels: packages run install-time code and ship native binaries from channel maintainers.
- Commit `environment.yml` (and explicit spec exports) so CI recreates the audited environment, not a drifted one.

## Version notes
- Conda follows semver with monthly minors; the exact latest stable minor was not recorded (see unknowns).
- Pin channel priority (`channel_priority: strict` in conda-forge setups) to keep solves reproducible.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The conda/conda repository LICENSE.txt states Conda is distributed under the BSD 3-clause license. | github.com/conda/conda/blob/main/LICENSE.txt | 2026-12-11 |
| `ev-002` | Official Conda documentation describes Conda as an open-source package and environment manager for any language, especially Python scientific stacks. | docs.conda.io/projects/conda/en/stable/ | 2026-12-11 |

**Unknowns:** The exact latest stable Conda release minor was not recorded; check docs.conda.io releases before pinning a conda version.
