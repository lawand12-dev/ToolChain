---
schema_version: "2.0.0"
id: "tech:pacman"
record_revision: 2
kind: "runtime_toolchain"
name: "Pacman"
aliases: []
summary: "Arch Linux package manager handling signed pkg.tar.zst packages, dependencies, and file conflicts with a fast C resolver and AUR helper ecosystem."
primary_category: "foundations"
subcategory: "package-managers"
tags: ["open-source", "gpl", "package-manager", "cli-first", "terminal"]
maintainer: {"name": "Arch Linux Project", "type": "community", "url": "https://archlinux.org"}
external_ids: {"github_repo": "archlinux/pacman"}
links:
  official_site: "https://archlinux.org"
  documentation: "https://wiki.archlinux.org/title/Pacman"
  repository: "https://github.com/archlinux/pacman"
  changelog: "https://github.com/archlinux/pacman/releases"
  pricing: null
  security_advisories: null
license: {"spdx": "GPL-2.0-only", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "GPL-2.0-only licensed open-source software (Pacman).", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux"]
languages: ["C"]
software_status:
  state: "active"
  replaced_by: null
  note: "Official Arch package manager; AUR helpers (yay/paru) are unofficial community front-ends."
verification: {"status": "partially_verified", "last_verified_at": "2026-12-15", "review_interval_days": 180}
versions: {"scheme": "major_minor", "latest_stable": "7.1.0", "lts": null, "tracked_majors": [{"major": "7", "status": "current", "released_at": null}]}
fit:
  use_when:
    - statement: "You provision Arch-based hosts/images and install official-repo packages with full upgrades and dependency tracking."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need LTS-stable package snapshots across years; Arch is rolling without versioned system releases."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Rolling freshness, speed, and AUR reach versus partial-upgrade footguns and binary-only official packages."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:apt", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "apt serves Debian-family fixed releases; Pacman serves rolling Arch systems with full-upgrade semantics.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {target_id: "tech:dnf", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "Both manage signed system packages and dependencies, with Pacman serving rolling Arch Linux releases and DNF serving Fedora-family RPM releases.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:portage", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "Both are Linux package managers, with Pacman and DNF installing binary packages and Portage building Gentoo packages from source.", status: "conditional", evidence_ids: ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write", "network_outbound"], "trust_notes": "Pacman runs as root and executes package install scripts (.install); review AUR PKGBUILDs before building with helpers."}
evidence:
  - {"id": "ev-001", "claim": "The archlinux/pacman repository COPYING file states Pacman is distributed under the GNU General Public License version 2.", "source_url": "https://gitlab.archlinux.org/pacman/pacman/-/blob/master/COPYING", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "ArchWiki describes Pacman as Arch Linux's package manager for installing, upgrading, and removing signed packages and dependencies.", "source_url": "https://wiki.archlinux.org/title/Pacman", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 7.1.0 confirmed via Highest vX.Y.Z tag (v7.1.0) in the official Arch Linux pacman repo on GitLab (github.com/archlinux/pacman mirror has no releases/tags served). (accessed 2026-12-12).", "source_url": "https://gitlab.archlinux.org/pacman/pacman/-/tree/v7.1.0", "source_tier": "tier1_official_primary", "version_scope": "7.1.0", "observed_at": "2026-12-12"}
unknowns:
  - "The exact latest stable Pacman minor was not recorded; check archlinux.org/pacman releases before pinning scripts to output."
spec:
  role: "package_manager"
  target_languages: ["ArchLinux packages (.pkg.tar.zst)"]
  install_methods: ["preinstalled_arch"]
  supported_specs: ["pkg.tar.zst format", "pacman sync databases (signed)"]
  native_targets: ["linux-x64"]
---

# Pacman

## Overview
Pacman is Arch Linux's package manager: it installs, upgrades, and removes signed `.pkg.tar.zst` packages from sync databases, resolving dependencies and detecting file conflicts. Arch is a rolling-release distribution, so `pacman -Syu` full upgrades are the supported model (partial upgrades are unsupported). The AUR extends the package set via PKGBUILD scripts, usually built with community helpers.

## When to use
- You provision Arch-based hosts/images and install official-repo packages with full upgrades and dependency tracking.
- Arch/derivative host provisioning, container base images, and developer workstations on rolling releases.

## When to avoid
- You need LTS-stable package snapshots across years; Arch is rolling without versioned system releases.
- Set-and-forget LTS servers or pinned system snapshots over years; Debian/RHEL fixed releases fit that model.

## Installation and setup
Pacman is preinstalled on Arch systems; sync and verify:
```bash
sudo pacman -Sy
pacman --version
```

## Configuration and usage
Install/search packages non-interactively:
```bash
sudo pacman -S --noconfirm git ripgrep
pacman -Ss ripgrep
```

## Limitations and trade-offs
- Partial upgrades (`-Sy` without `-u`, then installs) can break systems; helpers must elevate only the build step.
- AUR packages are user-maintained PKGBUILD scripts — no signing or review guarantees like official repos.
- Rolling freshness, speed, and AUR reach versus partial-upgrade footguns and binary-only official packages.

## Security and trust
- Read every AUR PKGBUILD before building; install scripts run as root hooks on the target system.
- Keep full upgrades current (`-Syu`) and mirrorlists healthy so security fixes from Arch arrive promptly.

## Version notes
- Pacman minors track Arch tooling releases; exact latest stable minor was not recorded (see unknowns).
- Expect breaking pacman.conf/mirror changes across majors; test upgrades in containers/snapshots first.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The archlinux/pacman repository COPYING file states Pacman is distributed under the GNU General Public License version 2. | Pacman distributed under GPLv2 (COPYING) | 2026-12-11 |
| `ev-002` | ArchWiki describes Pacman as Arch Linux's package manager for installing, upgrading, and removing signed packages and dependencies. | ArchWiki Pacman documentation | 2026-12-11 |

**Unknowns:** The exact latest stable Pacman minor was not recorded; check archlinux.org/pacman releases before pinning scripts to output.
