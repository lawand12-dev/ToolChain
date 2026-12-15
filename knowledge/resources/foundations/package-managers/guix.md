---
schema_version: "2.0.0"
id: "tech:guix"
record_revision: 2
kind: "runtime_toolchain"
name: "GNU Guix"
aliases: []
summary: "Declarative transactional package manager and distro building software from source with Guile Scheme, reproducible profiles, and rollbacks."
primary_category: "foundations"
subcategory: "package-managers"
tags: ["open-source", "gpl", "package-manager", "cli-first", "iac", "extensible"]
maintainer: {"name": "GNU Project", "type": "foundation", "url": "https://guix.gnu.org"}
links:
  official_site: "https://guix.gnu.org"
  documentation: "https://guix.gnu.org/manual/en/html_node/"
  repository: "https://git.savannah.gnu.org/cgit/guix.git/"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "GPL-3.0-or-later", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "GPL-3.0-or-later licensed open-source software (GNU Guix).", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "cross-platform"]
languages: ["Scheme (Guile)", "C"]
software_status:
  state: "active"
  replaced_by: null
  note: "Canonical source is GNU Savannah; repository omitted to avoid presenting mirrors as canonical."
verification: {"status": "partially_verified", "last_verified_at": "2026-12-15", "review_interval_days": 180}
versions: {"scheme": "major_minor", "latest_stable": "1.5.0", "lts": null, "tracked_majors": [{"major": "1", "status": "current", "released_at": null}]}
fit:
  use_when:
    - statement: "You need reproducible, rollable-back environments or a declarative OS (Guix System) defined in Scheme code."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need mainstream distro binaries and quick onboarding; Guix builds from source with a Scheme learning curve."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Bit-for-bit reproducibility and GC rollbacks versus source-build times, niche ecosystem, and Scheme expertise."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:nix", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Nix is the other declarative reproducible package system; Guix differs in Scheme-based definitions and GNU governance.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:apt", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "apt imperatively installs distro binaries; Guix declaratively builds a profile/graph from source definitions.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:homebrew", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Homebrew imperatively installs developer packages on macOS and Linux; Guix builds declarative, rollable profiles from source.", "status": "conditional", "evidence_ids": ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write", "network_outbound"], "trust_notes": "Guix store paths are content-addressed; still review channel commits and substitutes signing keys before trusting binaries."}
evidence:
  - {"id": "ev-001", "claim": "GNU Guix source files declare GPLv3-or-later licensing for the Guix system and its package definitions.", "source_url": "https://git.savannah.gnu.org/cgit/guix.git/tree/COPYING", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official GNU Guix manual describes Guix as a transactional, declarative package manager/system built on Guile Scheme.", "source_url": "https://guix.gnu.org/manual/en/html_node/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "Official GNU Guix release announcement confirms GNU Guix 1.5.0 as the latest stable release."
    source_url: "https://guix.gnu.org/en/blog/2026/gnu-guix-1.5.0-released/"
    source_tier: "tier1_official_primary"
    version_scope: "1.5.0"
    observed_at: "2026-12-15"
unknowns:
  - "The exact latest stable Guix minor was not recorded; check guix.gnu.org/manual release news before pinning channels."
spec:
  role: "package_manager"
  target_languages: ["Scheme (Guile)", "source packages"]
  install_methods: ["guix_installer", "guix_system_image"]
  lockfile_formats: ["guix channels (channels.scm)", "manifest.scm"]
  supported_specs: ["Guix store (/gnu/store)", "substitutes (signed binaries)", "profiles/manifests"]
  native_targets: ["linux-x86_64", "linux-aarch64"]
---

# GNU Guix

## Overview
GNU Guix is a declarative, transactional package manager (and the basis of Guix System) implemented in Guile Scheme. Packages are functional derivations built in an isolated store (`/gnu/store`); environments are profiles/manifests that can be rolled back atomically, and channels pin the exact Guix/package revisions for reproducible machines. Substitutes (prebuilt signed binaries) avoid most source builds, but unique-binary availability and Scheme definitions mark Guix as deep-infrastructure tooling.

## When to use
- You need reproducible, rollable-back environments or a declarative OS (Guix System) defined in Scheme code.
- Reproducible research/compute environments, declarative servers (Guix System), and profiles that must roll back cleanly.

## When to avoid
- You need mainstream distro binaries and quick onboarding; Guix builds from source with a Scheme learning curve.
- Teams needing mainstream distro binaries, fast onboarding, or non-Linux targets — Guix is Linux-only and source-centric.

## Installation and setup
Install Guix using the official installer script for your distro, then verify:
```bash
# installer from guix.gnu.org/download, then:
guix --version
```

## Configuration and usage
Install a package into your profile and run it (`guix shell` for ephemeral envs):
```bash
guix install hello
hello
# ephemeral environment:
guix shell python3 -- python3 --version
```

## Limitations and trade-offs
- Source builds can be slow on uncached packages, and some proprietary binaries are unavailable by design.
- Scheme-based definitions and channels are powerful but demand Guix-specific expertise most teams don't have.
- Bit-for-bit reproducibility and GC rollbacks versus source-build times, niche ecosystem, and Scheme expertise.

## Security and trust
- Verify substitute signing keys and pin channels by commit; trust ultimately rests in channel code you pull.
- Store derivations run sandboxed builds, but service definitions on Guix System still need hardening review.

## Version notes
- Guix releases are infrequent majors/minors with rolling channels; exact latest minor was not recorded (see unknowns).
- Pin channels.scm commits for reproducible fleets; test upgrades as new generations before switching profiles.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GNU Guix source files declare GPLv3-or-later licensing for the Guix system and its package definitions. | GNU Guix distributed under GPLv3-or-later | 2026-12-11 |
| `ev-002` | Official GNU Guix manual describes Guix as a transactional, declarative package manager/system built on Guile Scheme. | guix.gnu.org manual (transactional profiles) | 2026-12-11 |

**Unknowns:** The exact latest stable Guix minor was not recorded; check guix.gnu.org/manual release news before pinning channels.
