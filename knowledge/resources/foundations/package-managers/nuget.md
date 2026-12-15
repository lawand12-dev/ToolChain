---
schema_version: "2.0.0"
id: "tech:nuget"
record_revision: 2
kind: "runtime_toolchain"
name: "NuGet"
aliases: []
summary: "Package manager for .NET restoring NuGet packages declared in project files, managing dependencies, and caching packages in a global packages folder."
primary_category: "foundations"
subcategory: "package-managers"
tags: ["open-source", "package-manager", "cli-first", "cross-platform"]
maintainer: {"name": "Microsoft (.NET Team)", "type": "company", "url": "https://www.microsoft.com"}
external_ids: {"github_repo": "NuGet/NuGet.Client"}
links:
  official_site: "https://www.nuget.org"
  documentation: "https://learn.microsoft.com/en-us/nuget/"
  repository: "https://github.com/NuGet/NuGet.Client"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "Apache-2.0", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "Apache-2.0 licensed open-source client.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["C#"]
software_status:
  state: "active"
  replaced_by: null
  note: "Client ships with the .NET SDK / Visual Studio; nuget.org is the default public feed."
verification: {"status": "partially_verified", "last_verified_at": "2026-12-15", "review_interval_days": 180}
versions: {"scheme": "semver", "latest_stable": "7.6", "lts": null, "tracked_majors": [{"major": "7", "status": "current", "released_at": null}]}
fit:
  use_when:
    - statement: "You build .NET applications/libraries and need restore, versioning, and publishing of packages from nuget.org or private feeds."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You work outside .NET ecosystems; NuGet manages only .NET packages referenced from SDK-style projects and legacy packages.config."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Deep .NET integration and feeds versus legacy packages.config fragmentation in old projects."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:dotnet-runtime", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "NuGet restore is driven by the .NET SDK (`dotnet restore/add`) and the runtime it targets.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:npm", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "NuGet and npm are both package managers, for .NET and JavaScript ecosystems respectively.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:github-actions", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "NuGet restore runs as a dotnet restore step in continuous integration pipelines including GitHub Actions.", "status": "verified", "evidence_ids": ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": "NuGet", "openssf_scorecard": null, "permissions_required": ["filesystem_read_write", "network_outbound"], "trust_notes": "Restore downloads and can execute build assets shipped in packages; pin versions, use lock files in CI, and audit new feeds."}
evidence:
  - {"id": "ev-001", "claim": "The NuGet/NuGet.Client repository LICENSE.txt states the NuGet client is distributed under the Apache License 2.0.", "source_url": "https://github.com/NuGet/NuGet.Client/blob/dev/LICENSE.txt", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official NuGet documentation describes NuGet as the package manager for .NET for creating, publishing, and consuming packages.", "source_url": "https://learn.microsoft.com/en-us/nuget/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "Official Microsoft Learn NuGet 7.6 release notes page documents the NuGet 7.6 release."
    source_url: "https://learn.microsoft.com/en-us/nuget/release-notes/nuget-7.6"
    source_tier: "tier1_official_primary"
    version_scope: "7.6"
    observed_at: "2026-12-15"
unknowns:
  - "The exact latest stable NuGet client release was not recorded; check nuget.org/downloads before pinning a standalone nuget.exe version."
spec:
  role: "package_manager"
  target_languages: ["C#", "F#"]
  install_methods: ["dotnet_cli", "visual_studio", "standalone_nuget_exe"]
  lockfile_formats: ["packages.lock.json"]
  supported_specs: ["nuget.org feed", "SDK-style PackageReference"]
  native_targets: ["linux-x64", "darwin-arm64", "windows-x64"]
---

# NuGet

## Overview
NuGet is the package manager for the .NET ecosystem. Projects declare `PackageReference` dependencies, `dotnet restore` (or Visual Studio) downloads compatible package versions from feeds such as nuget.org into a global packages cache, and MSBuild consumes their assemblies, assets, and build props. It also handles package creation and publishing for libraries.

## When to use
- You build .NET applications/libraries and need restore, versioning, and publishing of packages from nuget.org or private feeds.
- .NET services, libraries, and Unity/Maui projects using PackageReference restore.

## When to avoid
- You work outside .NET ecosystems; NuGet manages only .NET packages referenced from SDK-style projects and legacy packages.config.
- Non-.NET builds, and legacy packages.config estates better migrated to PackageReference first.

## Installation and setup
NuGet ships with the .NET SDK; install the SDK from Microsoft, then verify:
```bash
dotnet --version
dotnet nuget list source
```

## Configuration and usage
Add a package to a project:
```bash
dotnet add package Newtonsoft.Json
```

## Limitations and trade-offs
- Legacy `packages.config` projects coexist awkwardly with modern `PackageReference` restore.
- Restore behaviour differs subtly between `dotnet restore`, Visual Studio, and standalone nuget.exe in locked CI.
- Deep .NET integration and feeds versus legacy packages.config fragmentation in old projects.

## Security and trust
- Enable `RestorePackagesWithLockFile` (packages.lock.json) in CI and restore with `--locked-mode` for reproducibility.
- Treat MSBuild build assets in packages as code execution at build time; audit new package sources.

## Version notes
- NuGet client versions track .NET SDK releases; no independent latest_stable is recorded (see unknowns).
- Upgrade NuGet via .NET SDK upgrades and review `packages.lock.json` diffs like any lockfile.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The NuGet/NuGet.Client repository LICENSE.txt states the NuGet client is distributed under the Apache License 2.0. | github.com/NuGet/NuGet.Client/blob/dev/LICENSE.txt | 2026-12-11 |
| `ev-002` | Official NuGet documentation describes NuGet as the package manager for .NET for creating, publishing, and consuming packages. | learn.microsoft.com/en-us/nuget/ | 2026-12-11 |

**Unknowns:** The exact latest stable NuGet client release was not recorded; check nuget.org/downloads before pinning a standalone nuget.exe version.
