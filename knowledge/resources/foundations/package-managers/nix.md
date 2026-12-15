---
schema_version: "2.0.0"
id: "tech:nix"
record_revision: 2
kind: "runtime_toolchain"
name: "Nix"
aliases: []
summary: "Purely functional package manager building software in isolated environments from declarative Nix expressions, enabling reproducible builds."
primary_category: "foundations"
subcategory: "package-managers"
tags: ["open-source", "package-manager", "cli-first", "cross-platform"]
maintainer: {"name": "NixOS Foundation", "type": "foundation", "url": "https://nixos.org"}
external_ids:
  github_repo: "NixOS/nix"
links:
  official_site: "https://nixos.org"
  documentation: "https://nixos.org/manual/nix/stable/"
  repository: "https://github.com/NixOS/nix"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "LGPL-2.1-only", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "LGPL-2.1-only open-source package manager.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "cross-platform"]
languages: ["Nix"]
software_status:
  state: "active"
  replaced_by: null
  note: "Also the engine behind NixOS and flakes-based development shells."
verification: {"status": "partially_verified", "last_verified_at": "2026-12-15", "review_interval_days": 180}
versions: {"scheme": "major_minor", "latest_stable": "2.36.0", "lts": null, "tracked_majors": [{"major": "2", "status": "current", "released_at": null}]}
fit:
  use_when:
    - statement: "You need reproducible, atomic, multi-version software environments: dev shells, CI hermeticity, or declarative system configuration."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You want a casual per-user package installer for end-user apps; the Nix language and store model have a steep learning curve."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Bit-for-bit reproducible, rollback-able environments versus a functional configuration language and non-FHS filesystem layout."
      evidence_ids: ["ev-002"]
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write", "network_outbound"], "trust_notes": "Flake inputs are code fetched at build time: pin flake.lock and review inputs; sandboxed builds isolate the build itself."}
evidence:
  - {"id": "ev-001", "claim": "The NixOS/nix repository LICENSE states Nix is distributed under the GNU LGPLv2.1 license.", "source_url": "https://github.com/NixOS/nix/blob/master/LICENSE", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The official Nix manual describes Nix as a purely functional package manager emphasizing declarative builds and reproducibility.", "source_url": "https://nixos.org/manual/nix/stable/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 2.36.0 confirmed via Official NixOS download page, Nix section: 'Current version 2.36.0' (separate from NixOS 26.11 shown below). (accessed 2026-12-12).", "source_url": "https://nixos.org/download/", "source_tier": "tier1_official_primary", "version_scope": "2.36.0", "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official Homebrew site describes Homebrew as the package manager for macOS and Linux."
    source_url: "https://brew.sh/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "The exact latest stable Nix minor release was not recorded; check nixos.org/manual release notes before pinning a channel."
spec:
  role: "package_manager"
  target_languages: ["any language (system-level packaging)"]
  install_methods: ["single_user_installer", "multi_user_installer"]
  lockfile_formats: ["flake.lock"]
  supported_specs: ["Nix language", "flakes", "nixpkgs"]
  native_targets: ["linux-x64", "linux-arm64", "darwin-arm64"]
relationships:
  - target_id: tech:homebrew
    relation: alternative_to
    status: verified
    evidence_ids: ["ev-004"]
  - target_id: "tech:apt"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Nix and Apt are both package managers, with Nix using a purely functional store while Apt manages Debian packages."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:git"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Nix flakes can be fetched from Git repositories as flake inputs."
    status: "verified"
    evidence_ids: ["ev-002"]
---

# Nix

## Overview
Nix is a purely functional package manager: builds are described in the Nix expression language and executed in isolation, with outputs addressed by content hash in the `/nix/store`. Multiple versions coexist, upgrades roll back atomically, and the same expression rebuilds the same environment anywhere — the foundation of NixOS and flakes-based dev shells.

## When to use
- You need reproducible, atomic, multi-version software environments: dev shells, CI hermeticity, or declarative system configuration.
- Reproducible dev environments (`nix develop`), hermetic CI, and declarative machine configuration.

## When to avoid
- You want a casual per-user package installer for end-user apps; the Nix language and store model have a steep learning curve.
- Simple consumer software installs where a conventional package manager's FHS expectations hold.

## Installation and setup
Install Nix multi-user (daemon) mode on Linux/macOS:
```bash
sh <(curl -L https://nixos.org/nix/install) --daemon
nix --version
```

## Configuration and usage
Enter an ephemeral shell with a pinned tool (classic nix-shell form):
```bash
nix-shell -p git --run "git --version"
```

## Limitations and trade-offs
- The Nix language and store layout have a steep learning curve and surprise FHS-assuming tools.
- Garbage collection and store growth need deliberate pruning policies on shared machines.
- Bit-for-bit reproducible, rollback-able environments versus a functional configuration language and non-FHS filesystem layout.

## Security and trust
- Sandboxed builds cannot access the network by default, but flake inputs still execute evaluation code — pin and audit them.
- Keep `flake.lock` committed and review new inputs like new dependencies.

## Version notes
- Nix releases follow major.minor trains (2.x); exact latest stable minor was not recorded (see unknowns).
- Pin nixpkgs revisions/flake locks per project; track nixpkgs channels separately from the Nix tool release.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The NixOS/nix repository LICENSE states Nix is distributed under the GNU LGPLv2.1 license. | github.com/NixOS/nix/blob/master/LICENSE | 2026-12-11 |
| `ev-002` | The official Nix manual describes Nix as a purely functional package manager emphasizing declarative builds and reproducibility. | nixos.org/manual/nix/stable/ | 2026-12-11 |

**Unknowns:** The exact latest stable Nix minor release was not recorded; check nixos.org/manual release notes before pinning a channel.
