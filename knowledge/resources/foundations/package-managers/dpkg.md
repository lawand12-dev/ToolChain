---
schema_version: "2.0.0"
id: "tech:dpkg"
record_revision: 2
kind: "runtime_toolchain"
name: "dpkg"
aliases: []
summary: "Debian package manager low-level backend installing, configuring, and removing .deb packages and tracking package state on Debian-derived systems."
primary_category: "foundations"
subcategory: "package-managers"
tags: ["package-manager", "systems-programming", "cli-first", "open-source", "gpl"]
maintainer: {name: "Debian Project", type: "community", url: "https://www.debian.org/"}
links:
  official_site: "https://www.debian.org/"
  documentation: "https://manpages.debian.org/stable/dpkg/dpkg.8.en.html"
  repository: "https://salsa.debian.org/dpkg-team/dpkg"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "GPL-2.0-or-later", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "GPL-2.0-or-later licensed open-source Debian package backend.", status: "verified", evidence_ids: ["ev-001"]}
platforms: ["linux"]
languages: ["C"]
software_status:
  state: "active"
  replaced_by: null
  note: "dpkg is the low-level .deb backend beneath apt: it installs packages, runs maintainer scripts, and maintains /var/lib/dpkg/status, but does not resolve network repositories itself."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "major_minor", latest_stable: "1.23.12", lts: null, tracked_majors: [{major: "1", status: "current", released_at: null}]}
fit:
  use_when:
    - statement: "You work on Debian-derived systems and need to inspect, install, or remove .deb packages directly, or understand what apt drives underneath."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need dependency resolution from repositories; apt is the front-end that fetches and orders packages for dpkg there."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Precise low-level control over .deb state versus no repository resolution, so missing dependencies fail manually."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:apt", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "apt resolves packages from Debian repositories and drives dpkg to install, configure, and remove them.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:dnf", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "DNF is the equivalent system package manager front-end for the RPM ecosystem on Fedora-family distributions.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {target_id: "tech:rpm", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "dpkg and RPM are the respective Debian and RPM-family low-level package managers for installing binary packages.", status: "conditional", evidence_ids: ["ev-002"]}
security: {execution_model: "local_code", osv_ecosystem: null, openssf_scorecard: null, permissions_required: ["filesystem_read_write"], trust_notes: "dpkg runs as root and executes package maintainer scripts with full privileges; only install .deb files from trusted, signed sources."}
evidence:
  - {id: "ev-001", claim: "The dpkg-team/dpkg sources on Salsa carry the GNU General Public License version 2 or later in their COPYING file.", source_url: "https://salsa.debian.org/dpkg-team/dpkg/-/blob/main/COPYING", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The dpkg manual page documents dpkg as the Debian package manager backend for installing, removing, and querying .deb packages.", source_url: "https://manpages.debian.org/stable/dpkg/dpkg.8.en.html", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official dpkg-team/dpkg Salsa tag 1.23.12 publishes dpkg 1.23.12."
    source_url: "https://salsa.debian.org/dpkg-team/dpkg/-/tags/1.23.12"
    source_tier: "tier1_official_primary"
    version_scope: "1.23.12"
    observed_at: "2026-12-15"
unknowns:
  - "The exact latest stable dpkg minor was not recorded; check salsa.debian.org/dpkg-team/dpkg before scripting its output."
spec:
  role: "package_manager"
  target_languages: ["Debian packages"]
  install_methods: ["preinstalled_debian"]
  supported_specs: ["dpkg package format (.deb)", "dpkg status database"]
  native_targets: ["linux-x64", "linux-arm64"]
---

# dpkg

## Overview
Debian package manager low-level backend installing, configuring, and removing .deb packages and tracking package state on Debian-derived systems. dpkg is the low-level .deb backend beneath apt: it installs packages, runs maintainer scripts, and maintains /var/lib/dpkg/status, but does not resolve network repositories itself.

## When to use
- You work on Debian-derived systems and need to inspect, install, or remove .deb packages directly, or understand what apt drives underneath.

## When to avoid
- You need dependency resolution from repositories; apt is the front-end that fetches and orders packages for dpkg there.

## Installation and setup
dpkg ships with every Debian-derived system; verify it and inspect a package:
```bash
dpkg --version
dpkg -l | head
```

## Configuration and usage
Query package status and contents without installing anything:
```bash
dpkg -s bash | grep -E '^(Status|Version):'
dpkg -L bash | head
sudo dpkg -i ./example_1.0_amd64.deb
```

## Limitations and trade-offs
- dpkg does not fetch dependencies: installing a .deb with unmet deps leaves it in an unconfigured state until apt fixes it.
- Maintainer scripts run as root at install time, so third-party .debs are effectively trusted code.
- Precise low-level control over .deb state versus no repository resolution, so missing dependencies fail manually.

## Security and trust
- dpkg runs as root and executes package maintainer scripts with full privileges; only install .deb files from trusted, signed sources.
- Pin the exact version you deploy and track upstream security advisories for your release line.

## Version notes
- dpkg versions follow Debian's 1.x.y lines; pin package versions (not dpkg itself) in images for reproducible systems.
- Exact latest stable release was not recorded in this record (see unknowns); verify before pinning in production.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The dpkg-team/dpkg sources on Salsa carry the GNU General Public License version 2 or later in their COPYING file. | salsa.debian.org/dpkg-team/dpkg/-/blob/main/COPYING | 2026-12-11 |
| `ev-002` | The dpkg manual page documents dpkg as the Debian package manager backend for installing, removing, and querying .deb packages. | manpages.debian.org/stable/dpkg/dpkg.8.en.html | 2026-12-11 |

**Unknowns:** The exact latest stable dpkg minor was not recorded; check salsa.debian.org/dpkg-team/dpkg before scripting its output.
