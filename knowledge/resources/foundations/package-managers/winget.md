---
schema_version: "2.0.0"
id: "tech:winget"
record_revision: 2
kind: "runtime_toolchain"
name: "winget"
aliases: ["Windows Package Manager"]
summary: "Microsoft Windows package manager installing applications from winget repositories through YAML manifests and a simple CLI."
primary_category: "foundations"
subcategory: "package-managers"
tags: [package-manager, cli-first, terminal, desktop]
maintainer: {"name": "Microsoft", "type": "company", "url": "https://learn.microsoft.com/en-us/windows/package-manager/"}
external_ids: {"github_repo": "microsoft/winget-cli"}
links:
  official_site: "https://learn.microsoft.com/en-us/windows/package-manager/winget/"
  documentation: https://learn.microsoft.com/windows/package-manager/
  repository: "https://github.com/microsoft/winget-cli"
  changelog: "https://github.com/microsoft/winget-cli/releases"
  pricing: null
  security_advisories: null
license: {"spdx": "MIT", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "MIT-licensed open-source client shipped with Windows.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: [windows]
languages: ["Windows applications"]
software_status:
  state: "active"
  replaced_by: null
  note: "Ships with Windows 10 version 1809 and later via the App Installer; Microsoft Store can be a source."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: semver, latest_stable: "1.30.320", lts: null, tracked_majors: [{major: "1", status: "current", released_at: "2021-05-26"}]}
fit:
  use_when:
    - statement: "You provision Windows desktops by idempotent CLI installs from the winget community repository or a private source."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need scripted installer logic of Chocolatey-grade depth or non-Windows targets."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Native Windows integration and manifest simplicity versus shallower customisation than Chocolatey scripts."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:homebrew", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Homebrew manages user-space macOS/Linux packages; winget manages Windows applications.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:apt", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "apt is the Debian system package manager; winget brings the same CLI install model to Windows apps.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:scoop"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are Windows command-line package managers; winget is the Microsoft manifest-based client shipped with Windows while Scoop focuses on portable apps and buckets via PowerShell manifests."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "Installed applications run with user/system privileges; verify publisher and manifest id, and pin versions in scripts."}
evidence:
  - {"id": "ev-001", "claim": "The microsoft/winget-cli repository LICENSE states the Windows Package Manager client is distributed under the MIT License.", "source_url": "https://github.com/microsoft/winget-cli", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Microsoft Learn states WinGet is supported on Windows 10 version 1809 and later and registered through the Microsoft Store/App Installer on first sign-in.", "source_url": "https://learn.microsoft.com/en-us/windows/package-manager/winget/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {id: "ev-003", claim: "Official microsoft/winget-cli release v1.30.320 confirms latest stable version 1.30.320.", source_url: "https://github.com/microsoft/winget-cli/releases/tag/v1.30.320", source_tier: "tier1_official_primary", version_scope: "1.30.320", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official microsoft/winget-cli repository publishes the Windows Package Manager client source and documentation links."
    source_url: "https://github.com/microsoft/winget-cli"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official microsoft/winget-cli releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/microsoft/winget-cli/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Scoop repository describes Scoop as a command-line installer for Windows that installs apps from the command line."
    source_url: "https://github.com/ScoopInstaller/Scoop"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "The exact latest stable winget client minor was not recorded; check the winget-cli releases before scripting output."
  - "Private repository and offline-source policies for your organisation were not recorded."
spec:
  role: "package_manager"
  target_languages: ["Windows applications"]
  install_methods: ["preinstalled_with_windows", "app_installer_package"]
  supported_specs: ["winget YAML manifests", "Microsoft Store source"]
  native_targets: ["windows-x64", "windows-arm64"]
---

# winget

## Overview
winget is Microsoft official Windows package manager: short commands search, install, upgrade, and remove applications described by YAML manifests in the community repository, with the Microsoft Store and private repositories as additional sources. It ships with Windows via the App Installer, so every modern Windows machine already has a scriptable software installer. Deep installer scripting remains Chocolatey territory; winget wins on simplicity and native integration.

## When to use
- You provision Windows desktops by idempotent CLI installs from the winget community repository or a private source.
- Desktop provisioning, developer-machine setup scripts, and reproducible Windows app installation by package id.

## When to avoid
- You need scripted installer logic of Chocolatey-grade depth or non-Windows targets.
- Complex multi-step installer automation or fleet management, where Chocolatey for Business or Intune fits.

## Installation and setup
winget ships with Windows 10 1809+; verify it (register via the App Installer if missing):
```bash
winget --version
winget search git
```

## Configuration and usage
Install an application by its manifest id:
```powershell
winget install --id Git.Git -e --source winget
winget list --id Git.Git
```

## Limitations and trade-offs
- Manifest quality varies in the community repository; installers still run with user/system privileges.
- Custom install logic is limited compared with Chocolatey PowerShell package scripts.
- Native Windows integration and manifest simplicity versus shallower customisation than Chocolatey scripts.

## Security and trust
- Verify package publisher and manifest id before installing; typosquatted ids are a real risk.
- Prefer exact ids and pinned versions in provisioning scripts.

## Version notes
- The client versions with the App Installer/winget-cli releases; exact latest minor was not recorded.
- Source behaviour (winget vs msstore) changed across releases; pin and test on target images.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The microsoft/winget-cli repository LICENSE states the Windows Package Manager client is distributed under the MIT License. | github.com/microsoft/winget-cli | 2026-12-11 |
| `ev-002` | Microsoft Learn states WinGet is supported on Windows 10 version 1809 and later and registered through the Microsoft Store/App Installer on first sign-in. | learn.microsoft.com/en-us/windows/package-manager/winget/ | 2026-12-11 |

**Unknowns:** The exact latest stable winget client minor was not recorded; check the winget-cli releases before scripting output. Private repository and offline-source policies for your organisation were not recorded.
