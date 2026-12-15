---
schema_version: "2.0.0"
id: "tech:portage"
record_revision: 2
kind: "runtime_toolchain"
name: "Portage (Gentoo)"
aliases: ["Portage"]
summary: "Gentoo package management system compiling ebuilds from source with USE-flag customisation tuned to each host."
primary_category: "foundations"
subcategory: "package-managers"
tags: [package-manager, cli-first, terminal, compiler]
maintainer: {"name": "Gentoo Project", "type": "community", "url": "https://www.gentoo.org/"}
links:
  official_site: "https://www.gentoo.org/"
  documentation: "https://wiki.gentoo.org/wiki/Portage"
  repository: "https://gitweb.gentoo.org/proj/portage.git"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "GPL-2.0-only", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "GPL-2.0-only licensed open-source software (Portage).", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: [linux]
languages: ["Python", "Shell (ebuilds)"]
software_status:
  state: "active"
  replaced_by: null
  note: "Gentoo source-based distribution package manager; binary packages are increasingly supported alongside ebuilds."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: major_minor, latest_stable: "3.0.84", lts: null, tracked_majors: [{major: "3", status: "current", released_at: null}]}
fit:
  use_when:
    - statement: "You run Gentoo and want per-host compiled packages tuned with USE flags, or maintain ebuilds for local packages."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need fast uniform binary installs on standard distros; DNF/apt/Zypper suit that model better."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Unmatched per-host optimisation and control versus compile times and system-wide USE-flag complexity."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:dnf", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "DNF is Fedora binary RPM management; Portage is Gentoo source-based ebuild management.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:apt", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "apt installs Debian binaries; Portage rebuilds Gentoo packages from source per host.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:pacman"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Portage compiles Gentoo packages from ebuilds on each host, while pacman installs prebuilt binary packages for Arch Linux."
    status: "conditional"
    evidence_ids: ["ev-002"]
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write", "network_outbound"], "trust_notes": "Ebuilds execute shell as root during builds; audit overlays and local ebuilds before emerging them."}
evidence:
  - {"id": "ev-001", "claim": "The Gentoo Portage repository COPYING states Portage is distributed under the GNU General Public License version 2.", "source_url": "https://gitweb.gentoo.org/proj/portage.git", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The Gentoo wiki describes Portage as the package management system for Gentoo that installs and manages software from ebuilds.", "source_url": "https://wiki.gentoo.org/wiki/Portage", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 3.0.84 confirmed via Official Gentoo package page for sys-apps/portage lists 3.0.84 as the newest version (corroborated by official repo tag portage-3.0.84; gitweb tag URL returned 502 during checks). (accessed 2026-12-12).", "source_url": "https://packages.gentoo.org/packages/sys-apps/portage", "source_tier": "tier1_official_primary", "version_scope": "3.0.84", "observed_at": "2026-12-12"}
unknowns:
  - "The exact latest stable Portage minor was not recorded; check gentoo.org before scripting output."
  - "Default binary-package behaviour for your Gentoo profile was not recorded."
spec:
  role: "package_manager"
  target_languages: ["ebuilds (source packages)", "binary packages"]
  install_methods: ["preinstalled_gentoo"]
  supported_specs: ["ebuild format", "USE flags", "binary packages (getbinpkg)"]
  native_targets: ["linux-x64", "linux-arm64"]
---

# Portage (Gentoo)

## Overview
Portage is Gentoo package management system: packages are described by ebuilds (bash recipes) and compiled from source on the host with USE flags selecting optional features per machine. `emerge` resolves dependencies, applies patches, compiles, and installs into the live system as root. Binary packages soften compile times, but the source-based, per-host tuning model remains Portage defining trait compared with binary distro managers.

## When to use
- You run Gentoo and want per-host compiled packages tuned with USE flags, or maintain ebuilds for local packages.
- Gentoo system administration, local ebuild maintenance, and hosts that need USE-flag tuned packages.

## When to avoid
- You need fast uniform binary installs on standard distros; DNF/apt/Zypper suit that model better.
- Uniform fleets needing fast binary deployment, or non-Gentoo distros where Portage does not belong.

## Installation and setup
Portage is preinstalled on Gentoo (run install commands as root); check the version:
```bash
emerge --version
```

## Configuration and usage
Install a package by compiling its ebuild (as root):
```bash
emerge --ask --verbose git
```

## Limitations and trade-offs
- Compiling large packages takes significant time and disk/CPU on the host.
- Global USE-flag changes trigger rebuilds across the system; the dependency graph is unforgiving.
- Unmatched per-host optimisation and control versus compile times and system-wide USE-flag complexity.

## Security and trust
- Ebuilds run arbitrary shell as root at build time; audit overlays and local ebuilds before emerging.
- Verify CA-certificates and signing settings before trusting binary package hosts.

## Version notes
- Portage minors track Gentoo release cadence; exact latest minor was not recorded.
- Profile and USE-flag changes can force system rebuilds; read the news items before world upgrades.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The Gentoo Portage repository COPYING states Portage is distributed under the GNU General Public License version 2. | gitweb.gentoo.org/proj/portage.git | 2026-12-11 |
| `ev-002` | The Gentoo wiki describes Portage as the package management system for Gentoo that installs and manages software from ebuilds. | wiki.gentoo.org/wiki/Portage | 2026-12-11 |

**Unknowns:** The exact latest stable Portage minor was not recorded; check gentoo.org before scripting output. Default binary-package behaviour for your Gentoo profile was not recorded.
