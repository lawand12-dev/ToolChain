---
schema_version: "2.0.0"
id: "tech:chocolatey"
record_revision: 2
kind: "runtime_toolchain"
name: "Chocolatey"
aliases: ["Choco"]
summary: "Windows package manager automating software installation and upgrades through NuGet-based packages and PowerShell scripts."
primary_category: "foundations"
subcategory: "package-managers"
tags: [package-manager, cli-first, terminal, desktop]
maintainer: {"name": "Chocolatey Software", "type": "company", "url": "https://chocolatey.org/"}
external_ids: {"github_repo": "chocolatey/choco"}
links:
  official_site: "https://chocolatey.org/"
  documentation: "https://docs.chocolatey.org/en-us/"
  repository: "https://github.com/chocolatey/choco"
  changelog: "https://github.com/chocolatey/choco/releases"
  pricing: null
  security_advisories: null
license: {"spdx": "Apache-2.0", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "freemium", "summary": "Open-source Apache-2.0 CLI is free; Chocolatey for Business licensed extensions are paid.", "status": "verified", "evidence_ids": ["ev-002"], "tiers": [{name: "Open Source", price_usd_month: 0, summary: "Free; no limit on machines."}, {name: "Pro (Individual)", price_usd_month: null, summary: "$96/year; personal named license for individuals, up to 8 personal machines."}, {name: "Business (C4B)", price_usd_month: null, summary: "For organizations; pricing starts at $18.00 per license per year, with a 100-node minimum for the $1,800 annual starting pack."}]}
platforms: [windows]
languages: ["PowerShell"]
software_status:
  state: "active"
  replaced_by: null
  note: "Core CLI is open source Apache-2.0; licensed extensions add business features on top."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2.8.0","lts":null,"tracked_majors":[{"major":"0","status":"unknown","released_at":"2022-01-19"},{"major":"1","status":"current","released_at":"2022-03-18"},{"major":"2","status":"current","released_at":"2023-05-30"}]}
fit:
  use_when:
    - statement: "You provision Windows developer machines or servers installing software by script from the community repository."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need app-level or per-user installs only; winget or MSIX handles end-user Windows apps more natively."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Deep Windows automation via package scripts versus admin rights, script trust, and a paid tier for fleet features."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:nuget", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Chocolatey packages are built on NuGet infrastructure and package format.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:homebrew", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Homebrew manages user-space packages on macOS/Linux; Chocolatey manages Windows system software.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:scoop"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Chocolatey and Scoop are both command-line package managers for Windows; Chocolatey installs system software with admin rights while Scoop installs portable apps per-user without UAC prompts."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-007"]
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write", "network_outbound"], "trust_notes": "Package install scripts run elevated; review chocolateyinstall.ps1 scripts and pin versions before provisioning machines."}
evidence:
  - {"id": "ev-001", "claim": "The chocolatey/choco repository LICENSE states the Chocolatey CLI is distributed under the Apache License 2.0.", "source_url": "https://github.com/chocolatey/choco", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Chocolatey documentation describes Chocolatey for Windows software management, the CLI, community repository, and licensed-extension offerings.", "source_url": "https://docs.chocolatey.org/en-us/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {id: "ev-003", claim: "Official chocolatey/choco release 2.8.0 publishes Chocolatey CLI version 2.8.0.", source_url: "https://github.com/chocolatey/choco/releases/tag/2.8.0", source_tier: "tier1_official_primary", version_scope: "2.8.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official chocolatey/choco releases page publishes the Chocolatey release history used for tracked majors."
    source_url: "https://github.com/chocolatey/choco/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Chocolatey pricing page describes Chocolatey commercial licensing and support offerings."
    source_url: "https://chocolatey.org/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official chocolatey/choco release 2.8.0 publishes Chocolatey CLI version 2.8.0."
    source_url: "https://github.com/chocolatey/choco/releases/tag/2.8.0"
    source_tier: "tier1_official_primary"
    version_scope: "2.8.0"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Scoop README describes Scoop as a command-line installer for Windows that installs apps from the command line."
    source_url: "https://raw.githubusercontent.com/ScoopInstaller/Scoop/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "The exact latest stable Chocolatey CLI minor was not recorded; check docs.chocolatey.org before scripting output."
  - "Which features require the licensed Chocolatey for Business tier was not recorded."
spec:
  role: "package_manager"
  target_languages: ["Windows software packages"]
  install_methods: ["install_script", "msi_package"]
  supported_specs: ["NuGet package format", "Chocolatey community repository"]
  native_targets: ["windows-x64"]
---

# Chocolatey

## Overview
Chocolatey is the package manager for Windows: the `choco` CLI installs, upgrades, and removes software from the community repository, where each package wraps an installer with PowerShell automation. It underpins developer-machine provisioning scripts and server baselines, and the open-source CLI is extended by licensed Chocolatey for Business features such as central management. Packages typically require an elevated shell.

## When to use
- You provision Windows developer machines or servers installing software by script from the community repository.
- Scripted Windows workstation/server provisioning and developer toolchain installation in enterprises.

## When to avoid
- You need app-level or per-user installs only; winget or MSIX handles end-user Windows apps more natively.
- End-user app distribution (MSIX/winget) or per-user portable tools (Scoop) where elevation is unwanted.

## Installation and setup
Install from an elevated PowerShell using the official install script:
```bash
Set-ExecutionPolicy Bypass -Scope Process -Force
iex ((New-Object System.Net.WebClient).DownloadString('https://community.chocolatey.org/install.ps1'))
choco --version
```

## Configuration and usage
Install a package non-interactively from an elevated shell:
```powershell
choco install -y git
choco upgrade git -y
```

## Limitations and trade-offs
- Package scripts run elevated installers; a malicious or sloppy package is a machine compromise.
- Community repository moderation is lighter than vendor stores; pin versions for reproducibility.
- Deep Windows automation via package scripts versus admin rights, script trust, and a paid tier for fleet features.

## Security and trust
- Review package scripts (chocolateyinstall.ps1) before first use on a machine.
- Pin exact versions in provisioning scripts and prefer internal mirrors for fleets.

## Version notes
- The CLI follows semantic versioning; exact latest minor was not recorded.
- Output formats and extension features differ between open-source and licensed editions.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The chocolatey/choco repository LICENSE states the Chocolatey CLI is distributed under the Apache License 2.0. | github.com/chocolatey/choco | 2026-12-11 |
| `ev-002` | Chocolatey documentation describes Chocolatey for Windows software management, the CLI, community repository, and licensed-extension offerings. | docs.chocolatey.org/en-us/ | 2026-12-11 |

**Unknowns:** The exact latest stable Chocolatey CLI minor was not recorded; check docs.chocolatey.org before scripting output. Which features require the licensed Chocolatey for Business tier was not recorded.
