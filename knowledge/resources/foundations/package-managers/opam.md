---
schema_version: "2.0.0"
id: "tech:opam"
record_revision: 2
kind: "runtime_toolchain"
name: "opam"
aliases: []
summary: "Source-based package manager for OCaml installing versioned libraries and compilers into isolated switch environments."
primary_category: "foundations"
subcategory: "package-managers"
tags: ["package-manager", "cli-first", "open-source", "typed", "cross-platform"]
maintainer: {"name": "OCaml community", "type": "community", "url": "https://opam.ocaml.org/"}
external_ids: {"github_repo": "ocaml/opam"}
links:
  official_site: "https://opam.ocaml.org/"
  documentation: "https://opam.ocaml.org/doc/"
  repository: "https://github.com/ocaml/opam"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "LGPL-2.1-or-later", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "LGPL-2.1-or-later licensed open-source package manager.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["OCaml"]
software_status:
  state: "active"
  replaced_by: null
  note: "opam continues to release versions anchoring the OCaml package ecosystem."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2.6.1","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2013-07-03"},{"major":"2","status":"current","released_at":"2018-09-18"}]}
fit:
  use_when:
    - statement: "You develop OCaml libraries or applications needing pinned compiler and library versions per project switch."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a general-purpose OS package manager; opam manages OCaml packages inside switches, not the OS."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Isolated OCaml switches with reproducible versions versus source-build times and LGPL terms."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:ocaml", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "opam installs OCaml compilers and libraries into switches used by OCaml projects.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:npm", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both manage language packages with version resolution; opam is source-based and switch-oriented for OCaml.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:cargo"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are language package managers with dependency resolution; opam is source-based and switch-oriented for OCaml, Cargo is the Rust package manager and build tool."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write", "network_outbound"], "trust_notes": "opam builds package source locally, running upstream build scripts; pin package versions and review unknown packages."}
evidence:
  - {"id": "ev-001", "claim": "The ocaml/opam repository LICENSE states opam is distributed under the GNU Lesser General Public License version 2.1 or later.", "source_url": "https://github.com/ocaml/opam", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "opam documentation describes opam as a source-based package manager for OCaml with switch environments for isolated toolchains.", "source_url": "https://opam.ocaml.org/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 2.6.1 confirmed via GitHub releases/latest redirects to tag 2.6.1 in official ocaml/opam repo. (accessed 2026-12-12).", "source_url": "https://github.com/ocaml/opam/releases/tag/2.6.1", "source_tier": "tier1_official_primary", "version_scope": "2.6.1", "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official ocaml/opam releases page publishes the versioned release history used for tracked majors."
    source_url: "https://github.com/ocaml/opam/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official ocaml/opam releases page lists versioned releases with publication dates."
    source_url: "https://github.com/ocaml/opam/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Cargo Book describes Cargo as the Rust package manager that downloads dependencies, compiles packages, makes distributable packages, and uploads them to crates.io."
    source_url: "https://doc.rust-lang.org/cargo/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "The exact latest stable opam release was not recorded; check opam.ocaml.org before pinning CI images."
  - "Which OCaml compiler version your project pins in its switch was not recorded."
spec:
  role: "package_manager"
  target_languages: ["OCaml"]
  install_methods: ["system_package_manager", "source_build"]
  supported_specs: ["opam package format", "switch environments"]
  native_targets: ["linux-x64", "darwin-arm64", "windows-x64"]
---

# opam

## Overview
opam is the binary and source-based package manager for OCaml: it installs compilers and libraries into named `switches` — isolated environments with their own compiler and package versions — resolving dependencies from the opam repository. OCaml projects pin a switch per project instead of fighting one global installation. Packages build from source on your machine, which is reproducible but slower than downloading binaries.

## When to use
- You develop OCaml libraries or applications needing pinned compiler and library versions per project switch.
- OCaml development needing per-project compiler switches and pinned library versions.

## When to avoid
- You need a general-purpose OS package manager; opam manages OCaml packages inside switches, not the OS.
- Non-OCaml package management or OS provisioning, where the distro package manager is the right tool.

## Installation and setup
Install opam from your distribution, then create a project switch:
```bash
sudo apt install -y opam
opam init -y
opam switch create . ocaml-base-compiler
opam install -y dune
```

## Configuration and usage
Evaluate the switch and build with the installed toolchain:
```bash
eval $(opam env)
ocaml --version
dune build
```

## Limitations and trade-offs
- Source builds of large dependency trees take minutes and need a working C toolchain installed.
- Switches multiply disk usage; stale switches accumulate on shared machines unless pruned.
- Isolated OCaml switches with reproducible versions versus source-build times and LGPL terms.

## Security and trust
- Package builds execute upstream build scripts; pin versions and only use the curated repository you trust.
- Keep CI switch creation hermetic and cache the opam download cache rather than floating versions.

## Version notes
- opam releases are 2.x lines; exact latest release was not recorded.
- Upgrade opam and the compiler in a switch together; package availability is per-switch.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The ocaml/opam repository LICENSE states opam is distributed under the GNU Lesser General Public License version 2.1 or later. | github.com/ocaml/opam | 2026-12-11 |
| `ev-002` | opam documentation describes opam as a source-based package manager for OCaml with switch environments for isolated toolchains. | opam.ocaml.org/ | 2026-12-11 |

**Unknowns:** The exact latest stable opam release was not recorded; check opam.ocaml.org before pinning CI images. Which OCaml compiler version your project pins in its switch was not recorded.
