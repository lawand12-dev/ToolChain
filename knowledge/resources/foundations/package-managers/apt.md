---
schema_version: "2.0.0"
id: "tech:apt"
record_revision: 2
kind: "runtime_toolchain"
name: apt (Debian)
aliases: []
summary: Debian package manager resolving .deb dependencies and securely installing, upgrading, and removing system packages.
primary_category: "foundations"
subcategory: "package-managers"
tags: [open-source, gpl, package-manager, cli-first, terminal]
maintainer: {name: Debian Project, type: community, url: 'https://www.debian.org'}
links:
  official_site: https://wiki.debian.org/Apt
  documentation: https://manpages.debian.org/stable/apt/apt-get.8.en.html
  repository: https://salsa.debian.org/apt-team/apt
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: GPL-2.0-or-later, status: verified, evidence_ids: [ev-001]}
pricing: {model: open_source_free, summary: GPL-2.0-or-later licensed open-source package manager., status: verified, evidence_ids: [ev-001]}
platforms: [linux]
languages: [C++]
software_status:
  state: "active"
  replaced_by: null
  note: Core of Debian/Ubuntu system provisioning; front-ends like `apt` wrap apt-get/dpkg.
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: major_minor, latest_stable: "3.2", lts: null, tracked_majors: [{major: "3", status: "current", released_at: null}]}
fit:
  use_when:
    - statement: You provision Debian/Ubuntu hosts and containers, installing system .deb packages from signed repositories.
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: You package applications for end users across distros; use language/ecosystem package managers instead.
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: Signed-repository security and deep integration versus Debian-only scope and third-party-repo risk.
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: 'tech:homebrew', relation: alternative_to, source_version_range: null, target_version_range: null, conditions: 'apt and Homebrew are both system package managers, for Debian-family Linux and macOS respectively.', status: verified, evidence_ids: [ev-002]}
  - {target_id: 'tech:nix', relation: alternative_to, source_version_range: null, target_version_range: null, conditions: 'apt mutates shared system paths from signed repos; Nix instead builds isolated, reproducible environments.', status: verified, evidence_ids: [ev-002]}
  - {target_id: "tech:dnf", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "apt and DNF are both system package manager front-ends for their respective Linux distributions.", status: "conditional", evidence_ids: ["ev-002"]}
security: {execution_model: local_code, osv_ecosystem: null, openssf_scorecard: null, permissions_required: [filesystem_read_write, network_outbound], trust_notes: apt installs run as root from signed repos; add third-party repositories only with verified keys.}
evidence:
  - {id: ev-001, claim: The apt-team/apt sources on Salsa are distributed under the GNU General Public License version 2 or later (COPYING)., source_url: 'https://salsa.debian.org/apt-team/apt/-/blob/main/COPYING', source_tier: tier1_official_primary, version_scope: all, observed_at: '2026-12-11'}
  - {id: ev-002, claim: Debian manpages document apt-get as the APT tool front-end for installing and upgrading packages from Debian repositories., source_url: 'https://manpages.debian.org/stable/apt/apt-get.8.en.html', source_tier: tier1_official_primary, version_scope: current, observed_at: '2026-12-11'}
  - id: "ev-003"
    claim: "Official apt-team/apt Salsa tag 3.2.0 publishes the apt 3.2.0 release in the recorded 3.2 line."
    source_url: "https://salsa.debian.org/apt-team/apt/-/tags/3.2.0"
    source_tier: "tier1_official_primary"
    version_scope: "3.2"
    observed_at: "2026-12-15"
unknowns:
  - The exact latest stable APT 2.x minor was not recorded; check salsa.debian.org/apt-team/apt releases before pinning.
spec:
  role: package_manager
  target_languages: [Debian packages]
  install_methods: [preinstalled_debian]
  supported_specs: [DPKG format, Signed Debian repositories]
  native_targets: [linux-x64, linux-arm64]
---

# apt (Debian)

## Overview
apt is Debian's package manager: it resolves .deb dependencies from signed repositories, verifies checksums/signatures, and drives dpkg to install, upgrade, and remove system packages. The friendly `apt` command wraps apt-get/dpkg for interactive use. It is the provisioning backbone of Debian, Ubuntu, and most container base images.

## When to use
- You provision Debian/Ubuntu hosts and containers, installing system .deb packages from signed repositories.
- Installing toolchains and system libraries on Debian/Ubuntu hosts, images, and CI runners.

## When to avoid
- You package applications for end users across distros; use language/ecosystem package managers instead.
- Application-level dependencies or cross-distro packaging — use pip/npm/Cargo per ecosystem instead.

## Installation and setup
apt is preinstalled on Debian/Ubuntu; refresh package indexes with:
```bash
sudo apt update
apt --version
```

## Configuration and usage
Install a package non-interactively:
```bash
sudo apt install -y ripgrep
ripgrep --version
```

## Limitations and trade-offs
- Third-party PPAs/repos expand the root trust surface beyond Debian's signed archive.
- Dependency conflicts surface as system-level constraints, not per-project isolation.
- Signed-repository security and deep integration versus Debian-only scope and third-party-repo risk.

## Security and trust
- Only add repositories with verified signing keys; a rogue repo is a root compromise vector.
- Prefer pinned versions (`apt install pkg=1.2.3`) in image builds for reproducibility.

## Version notes
- APT 2.x minors track Debian releases; exact latest minor was not recorded.
- Note release-file (822-style) changes when scripting apt output parsing.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The apt-team/apt sources on Salsa are distributed under the GNU General Public License version 2 or later (COPYING). | salsa.debian.org/apt-team/apt/-/blob/main/COPYING | 2026-12-11 |
| `ev-002` | Debian manpages document apt-get as the APT tool front-end for installing and upgrading packages from Debian repositories. | manpages.debian.org/stable/apt/apt-get.8.en.html | 2026-12-11 |

**Unknowns:** The exact latest stable APT 2.x minor was not recorded; check salsa.debian.org/apt-team/apt releases before pinning.
