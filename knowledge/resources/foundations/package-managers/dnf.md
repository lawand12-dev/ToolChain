---
schema_version: "2.0.0"
id: "tech:dnf"
record_revision: 2
kind: "runtime_toolchain"
name: "DNF"
aliases: []
summary: "RPM package manager for Fedora-family Linux resolving dependencies and installing, upgrading, and removing system packages/groups securely."
primary_category: "foundations"
subcategory: "package-managers"
tags: ["open-source", "gpl", "package-manager", "cli-first", "terminal"]
maintainer: {"name": "Fedora Project / RPM Software Management", "type": "community", "url": "https://dnf5.readthedocs.io"}
external_ids: {"github_repo": "rpm-software-management/dnf"}
links:
  official_site: "https://dnf5.readthedocs.io"
  documentation: "https://dnf5.readthedocs.io/en/stable/"
  repository: "https://github.com/rpm-software-management/dnf"
  changelog: "https://github.com/rpm-software-management/dnf/releases"
  pricing: null
  security_advisories: null
license: {"spdx": "GPL-2.0-only", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "GPL-2.0-only licensed open-source software (DNF).", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux"]
languages: ["Python", "C++ (libdnf)"]
software_status:
  state: "active"
  replaced_by: null
  note: "Successor to Yum; libdnf5 backs DNF5 on Fedora/RHEL-family systems."
verification: {"status": "partially_verified", "last_verified_at": "2026-12-15", "review_interval_days": 180}
versions: {"scheme": "major_minor", "latest_stable": "5.4.9.0", "lts": null, "tracked_majors": [{major: "3", status: "unknown", released_at: "2018-07-12"}, {major: "4", status: "current", released_at: "2018-12-17"}]}
fit:
  use_when:
    - statement: "You provision Fedora/RHEL-family hosts and images, installing RPMs and package groups from signed repositories."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You package applications for end users across distros; use language managers or vendor installers per ecosystem."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Fast C++ resolver and group/module support versus Fedora/RHEL-only scope and third-party repo trust surface."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:apt", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "apt is Debian's system package manager; DNF covers the Fedora/RHEL RPM ecosystem instead.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:homebrew", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Homebrew manages user-space packages on macOS/Linux without root; DNF manages signed system RPMs as root.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:rpm"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "DNF5 supports RPM packages when installing, upgrading, configuring, and removing programs."
    status: "verified"
    evidence_ids: ["ev-005"]
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write", "network_outbound"], "trust_notes": "DNF installs run as root from signed repos; add third-party repositories only with verified GPG keys and pin versions in images."}
evidence:
  - {"id": "ev-001", "claim": "The rpm-software-management/dnf repository LICENSE states DNF is distributed under the GNU General Public License version 2.", "source_url": "https://github.com/rpm-software-management/dnf/blob/main/LICENSE", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official DNF5 documentation describes DNF as the RPM-package-based package manager for Fedora-family distributions.", "source_url": "https://dnf5.readthedocs.io/en/stable/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 5.4.9.0 confirmed via Official DNF5 GitHub releases: '5.4.9.0 Latest' (released 03 Dec). (accessed 2026-12-12).", "source_url": "https://github.com/rpm-software-management/dnf5/releases", "source_tier": "tier1_official_primary", "version_scope": "5.4.9.0", "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official rpm-software-management/dnf releases page publishes the 5.x release history used for tracked majors."
    source_url: "https://github.com/rpm-software-management/dnf/releases"
    source_tier: "tier1_official_primary"
    version_scope: "5.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official DNF5 repository README describes DNF5 as a command-line package manager and states it supports RPM packages."
    source_url: "https://github.com/rpm-software-management/dnf5"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "The exact latest stable DNF/libdnf minor was not recorded; check dnf5.readthedocs.io releases before scripting output formats."
spec:
  role: "package_manager"
  target_languages: ["RPM packages"]
  install_methods: ["preinstalled_fedora_rhel"]
  lockfile_formats: []
  supported_specs: ["RPM format", "DNF repository metadata (repomd)", "Package groups/modules"]
  native_targets: ["linux-x64", "linux-arm64", "linux-ppc64le", "linux-s390x"]
---

# DNF

## Overview
DNF (Dandified Yum) is the package manager for Fedora, RHEL, and derivatives: it resolves RPM dependencies using libdnf/libsolv, verifies repository signatures, and installs/upgrades/removes packages, groups, and modules. DNF5 is the current C++ generation with a faster resolver and daemon-backed APIs. Like apt, it is a system-level provisioning tool — application dependencies belong to language package managers.

## When to use
- You provision Fedora/RHEL-family hosts and images, installing RPMs and package groups from signed repositories.
- Fedora/RHEL host and container provisioning, image builds, and system toolchain/library installation.

## When to avoid
- You package applications for end users across distros; use language managers or vendor installers per ecosystem.
- Cross-distro application packaging or per-project language dependencies — use pip/npm/Cargo per ecosystem instead.

## Installation and setup
DNF is preinstalled on Fedora/RHEL-family systems; refresh metadata and check the version:
```bash
sudo dnf check-update
dnf --version
```

## Configuration and usage
Install a package and a group non-interactively:
```bash
sudo dnf install -y git
sudo dnf group install -y 'Development Tools'
```

## Limitations and trade-offs
- Third-party RPM repos expand the root trust surface; a compromised repo is a host compromise.
- Dependency conflicts are system-global, not per-project isolated — containers/venvs remain necessary for apps.
- Fast C++ resolver and group/module support versus Fedora/RHEL-only scope and third-party repo trust surface.

## Security and trust
- Only enable repositories with verified signing keys; prefer exact versions (`pkg-1.2.3`) in reproducible image builds.
- Review DNF plugin hooks/automatic updates policy on servers before enabling unattended upgrades.

## Version notes
- DNF5 minors track Fedora/RHEL releases; exact latest stable minor was not recorded (see unknowns).
- Output formats change between DNF4/DNF5; parse `--json` machine-readable output in automation.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The rpm-software-management/dnf repository LICENSE states DNF is distributed under the GNU General Public License version 2. | DNF distributed under GPLv2 | 2026-12-11 |
| `ev-002` | Official DNF5 documentation describes DNF as the RPM-package-based package manager for Fedora-family distributions. | dnf5.readthedocs.io documentation | 2026-12-11 |

**Unknowns:** The exact latest stable DNF/libdnf minor was not recorded; check dnf5.readthedocs.io releases before scripting output formats.
