---
schema_version: "2.0.0"
id: "tech:rpm"
record_revision: 2
kind: "runtime_toolchain"
name: "RPM"
aliases: []
summary: "RPM package format and manager for building, installing, and querying binary and source packages on Fedora, RHEL, and related Linux distributions."
primary_category: "foundations"
subcategory: "package-managers"
tags: ["package-manager", "systems-programming", "cli-first", "open-source"]
maintainer: {name: "RPM Project", type: "community", url: "https://rpm.org/"}
external_ids: {github_repo: "rpm-software-management/rpm"}
links:
  official_site: "https://rpm.org/"
  documentation: "https://rpm.org/user_doc/"
  repository: "https://github.com/rpm-software-management/rpm"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "GPL-2.0-or-later", status: "unknown", evidence_ids: ["ev-001"]}
pricing: {model: "free", summary: "RPM is free open-source software; component licences vary (GPL/LGPL family) across the RPM codebase.", status: "verified", evidence_ids: ["ev-001"]}
platforms: ["linux"]
languages: ["C"]
software_status:
  state: "active"
  replaced_by: null
  note: "RPM is both the .rpm package format and the low-level tool that installs, queries, verifies, and builds binary/source packages; DNF is the repository front-end above it."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "major_minor", latest_stable: "6.1.1", lts: null, tracked_majors: [{major: "6", status: "current", released_at: null}]}
fit:
  use_when:
    - statement: "You package, query, or verify .rpm files on Fedora/RHEL-family systems, or build distribution packages with rpmbuild."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need repository dependency resolution and updates; DNF (or yum) is the front-end built on RPM for that workflow."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Low-level control over package format and verification versus no repository fetching in the base rpm tool."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:dnf", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "DNF manages RPM packages from repositories using RPM libraries for installation, querying, and transaction handling.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:apt", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "apt is the equivalent system package front-end for the Debian .deb ecosystem instead of RPM.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:dpkg", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "dpkg is the Debian package manager for .deb files, the equivalent low-level role RPM plays for .rpm packages.", "status": "conditional", "evidence_ids": ["ev-002"]}
security: {execution_model: "local_code", osv_ecosystem: null, openssf_scorecard: null, permissions_required: ["filesystem_read_write"], trust_notes: "rpm installs run scriptlets as root from packages; verify signatures with rpm -K and only install RPMs from trusted repositories."}
evidence:
  - {id: "ev-001", claim: "The rpm-software-management/rpm repository presents RPM under GPL/LGPL-family component licences rather than one single SPDX licence for all parts.", source_url: "https://github.com/rpm-software-management/rpm", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "RPM documentation describes RPM as a package manager for building, installing, querying, and verifying software packages.", source_url: "https://rpm.org/user_doc/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 6.1.1 confirmed via GitHub releases/latest redirects to tag rpm-6.1.1-release in official rpm-software-management/rpm repo; recorded dotted numeric form. (accessed 2026-12-12).", "source_url": "https://github.com/rpm-software-management/rpm/releases/tag/rpm-6.1.1-release", "source_tier": "tier1_official_primary", "version_scope": "6.1.1", "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official COPYING file in rpm-software-management/rpm states code may be distributed under GPL or LGPL terms."
    source_url: "https://raw.githubusercontent.com/rpm-software-management/rpm/master/COPYING"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "No SPDX identifier was recorded: RPM components mix GPL-2.0-or-later (tools) and LGPL-2.0-or-later (librpm) terms."
  - "The exact latest stable RPM minor was not recorded; check rpm.org before scripting rpm output formats."
spec:
  role: "package_manager"
  target_languages: ["RPM packages"]
  install_methods: ["preinstalled_fedora_rhel", "homebrew"]
  supported_specs: ["RPM format (.rpm)", "RPM database", "source RPMs"]
  native_targets: ["linux-x64", "linux-arm64", "linux-ppc64le", "linux-s390x"]
---

# RPM

## Overview
RPM package format and manager for building, installing, and querying binary and source packages on Fedora, RHEL, and related Linux distributions. RPM is both the .rpm package format and the low-level tool that installs, queries, verifies, and builds binary/source packages; DNF is the repository front-end above it.

## When to use
- You package, query, or verify .rpm files on Fedora/RHEL-family systems, or build distribution packages with rpmbuild.

## When to avoid
- You need repository dependency resolution and updates; DNF (or yum) is the front-end built on RPM for that workflow.

## Installation and setup
RPM ships on Fedora/RHEL-family systems; verify rpm and query the database:
```bash
rpm --version
rpm -q bash
```

## Configuration and usage
List a package's files and verify an installed package (no installation):
```bash
rpm -ql bash | head
rpm -qf /bin/bash
rpm -V bash
```

## Limitations and trade-offs
- Base rpm does not resolve downloads from repositories; DNF handles fetching, ordering, and updates above it.
- Licensing spans GPL/LGPL components (manager vs libraries), so no single SPDX covers every RPM artifact.
- Low-level control over package format and verification versus no repository fetching in the base rpm tool.

## Security and trust
- rpm installs run scriptlets as root from packages; verify signatures with rpm -K and only install RPMs from trusted repositories.
- Pin the exact version you deploy and track upstream security advisories for your release line.

## Version notes
- RPM follows 4.x major.minor lines; pin packages by NEVRA in images since rpm database formats evolve per major.
- Exact latest stable release was not recorded in this record (see unknowns); verify before pinning in production.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The rpm-software-management/rpm repository presents RPM under GPL/LGPL-family component licences rather than one single SPDX licence for all parts. | github.com/rpm-software-management/rpm | 2026-12-11 |
| `ev-002` | RPM documentation describes RPM as a package manager for building, installing, querying, and verifying software packages. | rpm.org/user_doc | 2026-12-11 |

**Unknowns:** No SPDX identifier was recorded: RPM components mix GPL-2.0-or-later (tools) and LGPL-2.0-or-later (librpm) terms. The exact latest stable RPM minor was not recorded; check rpm.org before scripting rpm output formats.
