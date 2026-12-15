---
schema_version: "2.0.0"
id: "tech:xbps"
record_revision: 2
kind: "runtime_toolchain"
name: "XBPS"
aliases: []
summary: "Package management system for Void Linux handling binary and source packages built from xbps-src templates."
primary_category: "foundations"
subcategory: "package-managers"
tags: ["package-manager", "cli-first", "open-source", "systems-programming"]
maintainer: {"name": "Void Linux community", "type": "community", "url": "https://voidlinux.org/"}
external_ids: {"github_repo": "void-linux/xbps"}
links:
  official_site: "https://voidlinux.org/xbps/"
  documentation: "https://docs.voidlinux.org/xbps/"
  repository: "https://github.com/void-linux/xbps"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "BSD-2-Clause", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "BSD-2-Clause licensed open-source package manager.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux"]
languages: ["C", "Shell"]
software_status:
  state: "active"
  replaced_by: null
  note: "XBPS is the package system of Void Linux and continues to anchor its binary repositories."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme": "semver", "latest_stable": "0.60.7", "lts": null, "tracked_majors": [{major: "0", status: "current", released_at: "2025-06-14"}]}
fit:
  use_when:
    - statement: "You run Void Linux and install system packages or build Void packages from xbps-src templates."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You run another distribution; each distro's package manager (apt, dnf, pacman) serves its own system."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Fast Void-native binary and source packaging versus a single-distribution ecosystem."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:homebrew", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Homebrew manages user-space packages on macOS/Linux; XBPS is the system package manager of Void Linux.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:gcc", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Void source templates built with xbps-src commonly compile C code with GCC or Clang.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:dnf"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are Linux system package managers; XBPS is the Void Linux manager for binary and source packages while DNF manages RPM packages on Fedora and RHEL-family systems."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-005"]
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write", "network_outbound"], "trust_notes": "Package installs and template builds run with system privileges locally; use signed Void repositories and review custom templates."}
evidence:
  - {"id": "ev-001", "claim": "The void-linux/xbps repository LICENSE states XBPS is distributed under the BSD 2-Clause license.", "source_url": "https://github.com/void-linux/xbps", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Void Linux presents XBPS as its package management system for binary and source packages.", "source_url": "https://voidlinux.org/xbps/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 0.60.7 confirmed via Official XBPS GitHub releases: '0.60.7' marked Latest. (accessed 2026-12-12).", "source_url": "https://github.com/void-linux/xbps/releases", "source_tier": "tier1_official_primary", "version_scope": "0.60.7", "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official void-linux/xbps releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/void-linux/xbps/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official DNF documentation describes DNF as the next-generation replacement for YUM, with command, configuration and API references."
    source_url: "https://dnf.readthedocs.io/en/latest/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "The exact latest stable XBPS release was not recorded; check voidlinux.org before packaging for Void."
  - "Which Void architecture and libc variant (glibc or musl) your target uses was not recorded."
spec:
  role: "package_manager"
  target_languages: ["Void Linux binary packages"]
  install_methods: ["system_package_manager", "source_build"]
  supported_specs: ["xbps-src templates", "Void repositories"]
  native_targets: ["linux-x64", "linux-arm64"]
---

# XBPS

## Overview
XBPS is the package management system for Void Linux: the `xbps-install` tool manages binary packages from Void repositories with transactional installs and signed metadata, and `xbps-src` builds packages from shell templates in the void-packages tree. It is fast, runs without systemd coupling, and serves glibc and musl variants of Void. Outside Void Linux it has no role.

## When to use
- You run Void Linux and install system packages or build Void packages from xbps-src templates.
- Void Linux system provisioning and building Void packages from xbps-src templates.

## When to avoid
- You run another distribution; each distro's package manager (apt, dnf, pacman) serves its own system.
- Debian, Fedora, Arch, or macOS systems, where apt/dnf/pacman or Homebrew is the native manager.

## Installation and setup
On Void Linux, update and install a package with xbps:
```bash
sudo xbps-install -Su
sudo xbps-install -Sy git
xbps-query -l | head
```

## Configuration and usage
Build a package from a template in void-packages:
```bash
./xbps-src pkg hello
ls hostdir/binpkgs/hello-*.x86_64.xbps
```

## Limitations and trade-offs
- Void-only: XBPS does nothing on other distributions, so portability across distros is nil.
- Source package builds need Void's chroot tooling and can be slow for large dependency trees.
- Fast Void-native binary and source packaging versus a single-distribution ecosystem.

## Security and trust
- Installing packages writes system paths with root privileges; prefer signed repositories over local builds on production systems.
- Review custom xbps-src templates before building; template shell runs during the build.

## Version notes
- XBPS is versioned with Void's rolling repositories; exact latest release was not recorded.
- Pin package versions in provisioning scripts because Void is a rolling-release distribution.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The void-linux/xbps repository LICENSE states XBPS is distributed under the BSD 2-Clause license. | github.com/void-linux/xbps | 2026-12-11 |
| `ev-002` | Void Linux presents XBPS as its package management system for binary and source packages. | voidlinux.org/xbps/ | 2026-12-11 |

**Unknowns:** The exact latest stable XBPS release was not recorded; check voidlinux.org before packaging for Void. Which Void architecture and libc variant (glibc or musl) your target uses was not recorded.
