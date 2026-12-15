---
schema_version: "2.0.0"
id: "tech:scoop"
record_revision: 2
kind: "runtime_toolchain"
name: "Scoop"
aliases: []
summary: "Command-line installer for Windows developer tools, placing portable apps in the user directory without administrator rights."
primary_category: "foundations"
subcategory: "package-managers"
tags: [package-manager, cli-first, terminal, desktop]
maintainer: {"name": "Scoop contributors", "type": "community", "url": "https://scoop.sh/"}
external_ids: {"github_repo": "ScoopInstaller/Scoop"}
links:
  official_site: "https://scoop.sh/"
  documentation: "https://github.com/ScoopInstaller/Scoop/wiki"
  repository: "https://github.com/ScoopInstaller/Scoop"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "MIT", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "MIT-licensed open-source installer.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: [windows]
languages: ["PowerShell"]
software_status:
  state: "active"
  replaced_by: null
  note: "User-scope installs without elevation; manifests live in Git buckets."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: semver, latest_stable: "0.6.0", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2022-03-08"}]}
fit:
  use_when:
    - statement: "You set up Windows developer tools per user without admin rights, keeping portable apps isolated in ~/scoop."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You manage fleet-wide Windows software needing elevation and central policy; Chocolatey/Intune cover that."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Frictionless per-user installs versus Windows-only scope and bucket manifest trust you must vet yourself."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:homebrew", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Homebrew and Scoop are both per-user developer-tool installers, on macOS/Linux and Windows respectively.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:git", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Scoop buckets and manifests are Git repositories, so git is both a dependency and a managed app.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:powershell"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Scoop is installed and run from PowerShell on Windows."
    status: "verified"
    evidence_ids: ["ev-005"]
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "Scoop runs PowerShell install scripts per user; audit bucket manifests and scripts before first use."}
evidence:
  - {"id": "ev-001", "claim": "The ScoopInstaller/Scoop repository LICENSE states Scoop is distributed under the MIT License.", "source_url": "https://github.com/ScoopInstaller/Scoop", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The Scoop homepage presents Scoop as a command-line installer for Windows that installs developer tools into the user directory without admin rights.", "source_url": "https://scoop.sh/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {id: "ev-003", claim: "Official ScoopInstaller/Scoop release v0.6.0 confirms latest stable version 0.6.0 (accessed 2026-12-12).", source_url: "https://github.com/ScoopInstaller/Scoop/releases/tag/v0.6.0", source_tier: "tier1_official_primary", version_scope: "0.6.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official ScoopInstaller/Scoop releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/ScoopInstaller/Scoop/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Scoop README installation instructions run the installer commands from a PowerShell terminal."
    source_url: "https://github.com/ScoopInstaller/Scoop/blob/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: "current"
    observed_at: "2026-12-15"
unknowns:
  - "The exact latest stable Scoop release was not recorded; check the repository before scripting output."
  - "Trust policy for third-party buckets was not recorded."
spec:
  role: "package_manager"
  target_languages: ["Windows developer tools", "portable applications"]
  install_methods: ["install_script"]
  supported_specs: ["Scoop JSON manifests", "Git buckets"]
  native_targets: ["windows-x64"]
---

# Scoop

## Overview
Scoop installs portable Windows developer tools into the user profile (`~/scoop`) without administrator rights: it downloads zips or installers, shims executables onto PATH, and tracks versions so upgrades and removals are clean. Packages are JSON manifests stored in Git buckets (the official Main bucket plus extras). It is the Windows counterpart to Homebrew user-space philosophy, aimed at developers rather than end-user apps.

## When to use
- You set up Windows developer tools per user without admin rights, keeping portable apps isolated in ~/scoop.
- Per-developer Windows toolchain setup (git, python, node variants) without elevation or machine-wide installs.

## When to avoid
- You manage fleet-wide Windows software needing elevation and central policy; Chocolatey/Intune cover that.
- Managed fleets, signed end-user app distribution, or system services needing admin installation.

## Installation and setup
Install Scoop from PowerShell with the official one-liner:
```bash
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
irm get.scoop.sh | iex
scoop --version
```

## Configuration and usage
Install portable developer tools for the current user:
```powershell
scoop install git
scoop install python
scoop list
```

## Limitations and trade-offs
- Only portable or user-installable Windows apps work; drivers and services needing elevation do not.
- Third-party bucket manifests run install scripts; vet buckets beyond the official ones.
- Frictionless per-user installs versus Windows-only scope and bucket manifest trust you must vet yourself.

## Security and trust
- Audit bucket manifests and install scripts before first install from a new bucket.
- Pin app versions in setup scripts for reproducible developer machines.

## Version notes
- Scoop rolls from the main branch with tagged releases; exact latest version was not recorded.
- Manifest schema evolves with Scoop; keep buckets updated with `scoop update`.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The ScoopInstaller/Scoop repository LICENSE states Scoop is distributed under the MIT License. | github.com/ScoopInstaller/Scoop | 2026-12-11 |
| `ev-002` | The Scoop homepage presents Scoop as a command-line installer for Windows that installs developer tools into the user directory without admin rights. | scoop.sh/ | 2026-12-11 |

**Unknowns:** The exact latest stable Scoop release was not recorded; check the repository before scripting output. Trust policy for third-party buckets was not recorded.
