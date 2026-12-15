---
schema_version: "2.0.0"
id: "tech:apk"
record_revision: 2
kind: "runtime_toolchain"
name: "apk-tools"
aliases: []
summary: "Alpine Linux package manager operating on signed APK packages and world files, known for tiny footprints in containers and embedded images."
primary_category: "foundations"
subcategory: "package-managers"
tags: ["open-source", "gpl", "package-manager", "cli-first", "terminal", "containers"]
maintainer: {"name": "Alpine Linux Project", "type": "community", "url": "https://alpinelinux.org"}
links:
  official_site: "https://alpinelinux.org"
  documentation: "https://pkgs.alpinelinux.org/packages"
  repository: "https://github.com/alpinelinux/apk-tools"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "GPL-2.0-only", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "GPL-2.0-only licensed open-source software (apk-tools).", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux"]
languages: ["C"]
software_status:
  state: "active"
  replaced_by: null
  note: "Canonical source is Alpine GitLab (alpine/apk-tools); repository link omitted in favour of the project site to keep a single canonical URL."
verification: {"status": "partially_verified", "last_verified_at": "2026-12-15", "review_interval_days": 180}
versions: {"scheme": "major_minor", "latest_stable": "3.0.12", "lts": null, "tracked_majors": [{"major": "3", "status": "current", "released_at": null}]}
fit:
  use_when:
    - statement: "You build Alpine container images or embedded systems and need signed packages with minimal disk/memory footprint."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You require glibc-specific binaries or large desktop package sets; Alpine/musl trade-offs apply system-wide."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Tiny, fast C package manager and images versus musl/glibc compatibility limits and Alpine-only scope."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:apt", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "apt manages Debian packages in larger glibc images; apk manages Alpine (musl) packages with far smaller footprint.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:dnf", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "apk manages Alpine musl packages with a small footprint, while DNF manages RPM packages in Fedora-family distributions.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:docker", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "apk installs signed packages inside Alpine-based Docker images and embedded systems.", "status": "conditional", "evidence_ids": ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write", "network_outbound"], "trust_notes": "apk installs as root from signed repos; verify repository keys, and audit build dependencies pinned in Dockerfiles for reproducibility."}
evidence:
  - {"id": "ev-001", "claim": "The Alpine apk-tools COPYING file states apk-tools is distributed under the GNU General Public License version 2.", "source_url": "https://gitlab.alpinelinux.org/alpine/apk-tools/-/blob/master/COPYING", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Alpine documentation describes apk as the package manager for installing, upgrading, and removing APK packages on Alpine Linux.", "source_url": "https://wiki.alpinelinux.org/wiki/APKBUILD_Reference", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 3.0.12 confirmed via Official Alpine apk-tools GitLab tags: v3.0.12 (2026-12-10) is the newest v3-line tag; the v2.14 maintenance line is at v2.14.14 (2026-12-11). Recorded value is the highest version series. (accessed 2026-12-12).", "source_url": "https://gitlab.alpinelinux.org/alpine/apk-tools/-/tags", "source_tier": "tier1_official_primary", "version_scope": "3.0.12", "observed_at": "2026-12-12"}
unknowns:
  - "The exact latest stable apk-tools minor was not recorded; check Alpine GitLab releases before scripting apk output."
spec:
  role: "package_manager"
  target_languages: ["Alpine packages (.apk)"]
  install_methods: ["preinstalled_alpine"]
  supported_specs: ["APK package format (v2/v3)", "/lib/apk/world constraints"]
  native_targets: ["linux-x86_64", "linux-aarch64", "linux-armv7", "linux-ppc64le", "linux-s390x"]
---

# apk-tools

## Overview
`apk` (apk-tools) is Alpine Linux's package manager: written in C for speed and small size, it installs signed `.apk` packages from repositories, tracks constraints in `/lib/apk/world`, and supports virtual build dependencies so images stay minimal. Alpine uses musl libc and BusyBox by default, which is why Alpine container images are famously small — and why some glibc binaries need compat packages like gcompat.

## When to use
- You build Alpine container images or embedded systems and need signed packages with minimal disk/memory footprint.
- Minimal container images (Docker), embedded Linux, and CI fleets where image size and apk speed matter.

## When to avoid
- You require glibc-specific binaries or large desktop package sets; Alpine/musl trade-offs apply system-wide.
- Workloads requiring glibc-only binaries or the broadest desktop/server package ecosystem (use Debian/Fedora).

## Installation and setup
apk is preinstalled on Alpine; refresh the index and check the version:
```bash
apk update
apk --version
```

## Configuration and usage
Install a runtime package and a removable build-dependency virtual:
```bash
apk add --no-cache git
apk add --no-cache --virtual .build-deps gcc musl-dev
apk del .build-deps
```

## Limitations and trade-offs
- musl/glibc differences break some prebuilt binaries; choose gcompat or a glibc base image deliberately.
- Alpine's package set is smaller than Debian/Fedora, and release cadence/versions differ from mainstream distros.
- Tiny, fast C package manager and images versus musl/glibc compatibility limits and Alpine-only scope.

## Security and trust
- Only use signed Alpine repositories with verified keys; `--allow-untrusted` defeats apk's core protection and should stay off in images.
- Pin exact apk versions in Dockerfiles (`pkg==1.2.3-r4`) so rebuilds don't drift with rolling repos.

## Version notes
- apk-tools minors track Alpine release branches; exact latest stable minor was not recorded (see unknowns).
- APK format v3 changes affect tooling expectations; verify the Alpine branch documented for your image before upgrading.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The Alpine apk-tools COPYING file states apk-tools is distributed under the GNU General Public License version 2. | apk-tools distributed under GPLv2 (COPYING) | 2026-12-11 |
| `ev-002` | Alpine documentation describes apk as the package manager for installing, upgrading, and removing APK packages on Alpine Linux. | Alpine wiki APKBUILD/package documentation | 2026-12-11 |

**Unknowns:** The exact latest stable apk-tools minor was not recorded; check Alpine GitLab releases before scripting apk output.
