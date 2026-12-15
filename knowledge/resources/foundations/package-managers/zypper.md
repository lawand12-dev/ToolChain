---
schema_version: "2.0.0"
id: "tech:zypper"
record_revision: 2
kind: "runtime_toolchain"
name: "Zypper"
aliases: []
summary: "RPM package manager for openSUSE and SUSE Linux resolving dependencies across repositories, patterns, and products."
primary_category: "foundations"
subcategory: "package-managers"
tags: [package-manager, cli-first, terminal, gpl]
maintainer: {"name": "openSUSE Project", "type": "community", "url": "https://www.opensuse.org/"}
external_ids: {"github_repo": "openSUSE/zypper"}
links:
  official_site: "https://www.opensuse.org/"
  documentation: "https://en.opensuse.org/Portal:Zypper"
  repository: "https://github.com/openSUSE/zypper"
  changelog: "https://github.com/openSUSE/zypper/releases"
  pricing: null
  security_advisories: null
license: {"spdx": "GPL-2.0-only", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "GPL-2.0-only licensed open-source software (Zypper/libzypp).", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: [linux]
languages: ["C++"]
software_status:
  state: "active"
  replaced_by: null
  note: "Default package manager on openSUSE and SUSE Linux Enterprise, backed by libzypp."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: major_minor, latest_stable: "1.14.103", lts: null, tracked_majors: [{major: "1", status: "current", released_at: null}]}
fit:
  use_when:
    - statement: "You provision openSUSE/SLE hosts and images, installing RPMs, patterns, and products from signed repositories."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You target other distros or ship end-user apps cross-distribution; use language managers or vendor packages."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Mature solver with patterns and product concepts versus openSUSE/SLE-only scope and repo trust surface."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:dnf", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "DNF is the Fedora/RHEL RPM manager; Zypper is the openSUSE/SLE equivalent on the same RPM format.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:apt", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "apt is the Debian package manager; Zypper covers the RPM/openSUSE ecosystem instead.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:pacman"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Zypper manages RPM packages for openSUSE, while pacman manages binary packages for Arch Linux."
    status: "conditional"
    evidence_ids: ["ev-002"]
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write", "network_outbound"], "trust_notes": "Zypper installs run as root from signed repos; add third-party repositories only with verified GPG keys."}
evidence:
  - {"id": "ev-001", "claim": "The openSUSE/zypper repository states Zypper is distributed under the GNU General Public License version 2.", "source_url": "https://github.com/openSUSE/zypper", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The openSUSE wiki Zypper portal describes Zypper as the openSUSE command-line package manager backed by libzypp.", "source_url": "https://en.opensuse.org/Portal:Zypper", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 1.14.103 confirmed via Official Zypper GitHub tags page: newest tag is 1.14.103, above 1.14.102 and earlier tags; also the highest tag by version sort in the repository. (accessed 2026-12-12).", "source_url": "https://github.com/openSUSE/zypper/tags", "source_tier": "tier1_official_primary", "version_scope": "1.14.103", "observed_at": "2026-12-12"}
unknowns:
  - "The exact latest stable Zypper minor was not recorded; check the openSUSE/zypper releases before scripting output."
  - "Repository signing policy for your SUSE deployment was not recorded."
spec:
  role: "package_manager"
  target_languages: ["RPM packages"]
  install_methods: ["preinstalled_opensuse_sle"]
  supported_specs: ["RPM format", "libzypp solver", "patterns and products"]
  native_targets: ["linux-x64", "linux-arm64", "linux-s390x"]
---

# Zypper

## Overview
Zypper is the package manager for openSUSE and SUSE Linux Enterprise: it resolves RPM dependencies with libzypp/libsolv, verifies repository signatures, and installs packages, patterns (software groups), and products. Like DNF on Fedora or apt on Debian, it provisions the whole system as root; application dependencies belong to language package managers. Its solver and pattern model make large LEAP/SLE product installs scriptable.

## When to use
- You provision openSUSE/SLE hosts and images, installing RPMs, patterns, and products from signed repositories.
- openSUSE/SLE host and image provisioning, pattern installs, and system toolchain/library management.

## When to avoid
- You target other distros or ship end-user apps cross-distribution; use language managers or vendor packages.
- Cross-distro app packaging or per-project dependencies, which belong to container/language managers.

## Installation and setup
Zypper is preinstalled on openSUSE/SLE; refresh metadata and check the version:
```bash
sudo zypper refresh
zypper --version
```

## Configuration and usage
Install a package non-interactively:
```bash
sudo zypper install -y git
sudo zypper pattern install -y devel_basic
```

## Limitations and trade-offs
- Third-party repositories widen the root trust surface; a bad repo is a host compromise.
- System-global dependency conflicts need containers or images for app isolation.
- Mature solver with patterns and product concepts versus openSUSE/SLE-only scope and repo trust surface.

## Security and trust
- Only enable repositories with verified signing keys; pin exact package versions in images.
- Review automatic update policy on servers before enabling unattended upgrades.

## Version notes
- Zypper minors track openSUSE/SLE releases; exact latest minor was not recorded.
- Prefer machine-readable output in automation, as CLI wording changes between releases.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The openSUSE/zypper repository states Zypper is distributed under the GNU General Public License version 2. | github.com/openSUSE/zypper | 2026-12-11 |
| `ev-002` | The openSUSE wiki Zypper portal describes Zypper as the openSUSE command-line package manager backed by libzypp. | en.opensuse.org/Portal:Zypper | 2026-12-11 |

**Unknowns:** The exact latest stable Zypper minor was not recorded; check the openSUSE/zypper releases before scripting output. Repository signing policy for your SUSE deployment was not recorded.
