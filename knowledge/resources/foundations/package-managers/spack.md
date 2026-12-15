---
schema_version: "2.0.0"
id: "tech:spack"
record_revision: 2
kind: "runtime_toolchain"
name: "Spack"
aliases: []
summary: "Supercomputing/HPC package manager building many platform/compiler/variant configurations of scientific software from recipes in a single environment."
primary_category: "foundations"
subcategory: "package-managers"
tags: ["open-source", "package-manager", "cli-first", "cross-platform", "systems-programming"]
maintainer: {"name": "Spack Project (LLNL-originated)", "type": "foundation", "url": "https://spack.io"}
external_ids: {"github_repo": "spack/spack"}
links:
  official_site: "https://spack.io"
  documentation: "https://spack.readthedocs.io/en/latest/"
  repository: "https://github.com/spack/spack"
  changelog: "https://github.com/spack/spack/releases"
  pricing: null
  security_advisories: null
license: {"spdx": "Apache-2.0", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "Apache-2.0 licensed open-source software (Spack).", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "cross-platform"]
languages: ["Python", "C", "C++", "Fortran"]
software_status:
  state: "active"
  replaced_by: null
  note: "Recipe-driven (Python package.py) builds for HPC; environments (spack.yaml) capture whole stacks reproducibly."
verification: {"status": "partially_verified", "last_verified_at": '2026-12-15', "review_interval_days": 180}
versions: {"scheme": "semver", "latest_stable": "1.2.2", "lts": null, "tracked_majors": [{major: "0", status: "unknown", released_at: "2015-02-24"}, {major: "1", status: "current", released_at: "2025-07-20"}]}
fit:
  use_when:
    - statement: "You build HPC/scientific stacks needing many compiler/MPI/variant combinations of the same libraries on clusters."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You ship end-user applications or need a system package manager; Spack targets research computing fleets."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Unmatched variant/configuration matrix and environments versus heavy source builds and Python recipe maintenance."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:conan", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Conan manages C/C++ dependencies per-project in CI; Spack manages whole HPC software stacks across machines.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:nix", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Nix offers reproducible isolated builds generically; Spack specializes in HPC compiler/variant matrices and modules.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:python"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Python (and Git) must be installed before installing or cloning Spack."
    status: "verified"
    evidence_ids: ["ev-005"]
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write", "network_outbound"], "trust_notes": "Spack builds recipes as code with network fetches; pin package hashes/versions in spack.yaml and mirror sources for air-gapped clusters."}
evidence:
  - {"id": "ev-001", "claim": "The spack/spack repository LICENSE states Spack is distributed under the Apache License 2.0 (notices also cover MIT-licensed parts).", "source_url": "https://github.com/spack/spack/blob/develop/LICENSE-APACHE", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official Spack documentation describes Spack as a package manager for supercomputers building multiple configurations of libraries and tools.", "source_url": "https://spack.readthedocs.io/en/latest/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 1.2.2 confirmed via GitHub releases/latest redirects to tag v1.2.2 in official spack/spack repo. (accessed 2026-12-12).", "source_url": "https://github.com/spack/spack/releases/tag/v1.2.2", "source_tier": "tier1_official_primary", "version_scope": "1.2.2", "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official spack/spack releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/spack/spack/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Spack README installation section states to install Spack first make sure you have Python and Git, then clone the repository."
    source_url: "https://raw.githubusercontent.com/spack/spack/develop/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "The exact latest stable Spack minor was not recorded; check spack.readthedocs.io release notes before pinning environments."
spec:
  role: "package_manager"
  target_languages: ["C", "C++", "Fortran", "Python"]
  install_methods: ["git_clone", "binary_cache"]
  lockfile_formats: ["spack.yaml environments", "spack.lock"]
  supported_specs: ["Spack package recipes (package.py)", "binary caches/mirrors", "compiler/MPI variants"]
  native_targets: ["linux-x86_64", "linux-aarch64", "darwin-arm64"]
---

# Spack

## Overview
Spack is a package manager for high-performance and scientific computing: from a large Python recipe catalogue, it builds the same libraries many times (per compiler, MPI implementation, microarchitecture, and feature variants) into an isolated store, then exposes chosen stacks via environments (`spack.yaml`/`spack.lock`) and modules. It originated at LLNL for supercomputing centres. Spack is not a general OS/application manager — it exists to make the HPC configuration matrix tractable and reproducible.

## When to use
- You build HPC/scientific stacks needing many compiler/MPI/variant combinations of the same libraries on clusters.
- Cluster software stacks (MPI, BLAS, HDF5 variants), research reproducibility, and site-wide module environments.

## When to avoid
- You ship end-user applications or need a system package manager; Spack targets research computing fleets.
- Desktop/server application packaging or simple C++ CI dependencies — Conan/Nix/apt fit those better.

## Installation and setup
Clone Spack and set up the shell integration, then verify:
```bash
git clone https://github.com/spack/spack.git
. spack/share/spack/setup-env.sh
spack --version
```

## Configuration and usage
Install a configured package and inspect its spec (abbreviated environment flow):
```bash
spack install zlib
spack find
```

## Limitations and trade-offs
- Recipe fidelity varies across thousands of packages; custom compilers/MPI stacks need local patching expertise.
- Source builds are CPU-expensive; binary caches/mirrors are essential for teams at any scale.
- Unmatched variant/configuration matrix and environments versus heavy source builds and Python recipe maintenance.

## Security and trust
- Pin specs/hashes in environments and mirror upstream tarballs; recipe code and fetched sources are supply-chain inputs.
- Separate build privileges on shared clusters; Spack builds run user code by design.

## Version notes
- Spack minors add recipes/platform support regularly; exact latest stable minor was not recorded (see unknowns).
- Commit spack.lock with environments; concretizer changes between Spack versions can re-resolve specs.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The spack/spack repository LICENSE states Spack is distributed under the Apache License 2.0 (notices also cover MIT-licensed parts). | Spack distributed under Apache License 2.0 | 2026-12-11 |
| `ev-002` | Official Spack documentation describes Spack as a package manager for supercomputers building multiple configurations of libraries and tools. | spack.readthedocs.io documentation | 2026-12-11 |

**Unknowns:** The exact latest stable Spack minor was not recorded; check spack.readthedocs.io release notes before pinning environments.
