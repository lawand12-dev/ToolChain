---
schema_version: "2.0.0"
id: "tech:mono"
record_revision: 2
kind: "runtime_toolchain"
name: "Mono"
aliases: []
summary: "Open-source .NET runtime and compiler stack running C# and .NET bytecode cross-platform, including on mobile and embedded targets."
primary_category: "foundations"
subcategory: "runtimes"
tags: ["open-source", "runtime", "cross-platform", "compiler"]
maintainer: {"name": "Mono Project", "type": "community", "url": "https://www.mono-project.com"}
external_ids: {"github_repo": "mono/mono"}
links:
  official_site: "https://www.mono-project.com"
  documentation: "https://www.mono-project.com/docs/"
  repository: "https://github.com/mono/mono"
  changelog: "https://github.com/mono/mono/releases"
  pricing: null
  security_advisories: null
license: {"spdx": "MIT", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "MIT licensed open-source software (Mono).", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform", "android", "ios"]
languages: ["C#", "F#"]
software_status:
  state: "active"
  replaced_by: null
  note: "Historically the cross-platform .NET implementation; modern .NET (Core) supersedes it for most new work."
verification: {"status": "partially_verified", "last_verified_at": "2026-12-15", "review_interval_days": 180}
versions: {"scheme": "semver", "latest_stable": "6.12.0.206", "lts": null, "tracked_majors": [{"major": "6", "status": "current", "released_at": null}]}
fit:
  use_when:
    - statement: "You maintain legacy Mono/.NET Framework cross-platform apps or Xamarin-era mobile/embedded targets built on Mono."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You are starting new .NET work; modern cross-platform .NET (dotnet-runtime) is the supported successor."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Broad historical platform coverage and MIT core versus ageing tooling, smaller community, and .NET Core succession."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:dotnet-runtime", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Modern .NET (Core) is Microsoft's supported cross-platform successor to Mono for new C# development.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:fsharp", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "F# code historically ran on Mono via the .NET implementation and its compiler toolchain.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {target_id: "tech:xamarin", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "Mono provided the runtime underlying Xamarin mobile applications for .NET code on Android and iOS.", status: "conditional", evidence_ids: ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": "NuGet", "openssf_scorecard": null, "permissions_required": ["filesystem_read_write", "network_outbound"], "trust_notes": "Audit NuGet packages as build-time code; Mono historically loads full-trust assemblies, so sandboxing must come from the host app."}
evidence:
  - {"id": "ev-001", "claim": "The mono/mono repository LICENSE states Mono's runtime/compiler components are distributed under the MIT License (with some LGPL parts).", "source_url": "https://github.com/mono/mono/blob/main/LICENSE", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official Mono documentation describes Mono as an open-source .NET Framework implementation running on multiple platforms.", "source_url": "https://www.mono-project.com/docs/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 6.12.0.206 confirmed via Official Mono download page: 'The latest Mono release is: 6.12.0 Stable (6.12.0.206)'. (accessed 2026-12-12).", "source_url": "https://www.mono-project.com/download/stable/", "source_tier": "tier1_official_primary", "version_scope": "6.12.0.206", "observed_at": "2026-12-12"}
unknowns:
  - "Mono release maintenance status varies by platform/component; verify mono-project.com support status before adopting it today."
  - "The exact latest stable Mono minor release was not recorded; check mono-project.com/download before pinning a runtime."
spec:
  role: "runtime"
  target_languages: ["C#", "F#", "VB.NET"]
  install_methods: ["system_package_manager", "tarball_download", "docker_image"]
  supported_specs: ["ECMA CLI / .NET Framework compatibility", "Mono class libraries"]
  native_targets: ["linux-x64", "macos-x64", "windows-x64", "android-arm", "ios-arm64"]
---

# Mono

## Overview
Mono is an open-source implementation of .NET (ECMA CLI and C#) for Unix-like systems, mobile, and embedded targets, historically important for cross-platform C# before .NET Core. It includes the Mono VM, C# compiler (mcs/csc), class libraries, and Xamarin-originated mobile profiles (later superseded by .NET for MAUI). Its core runtime is MIT-licensed, and it remains in catalogue scope for legacy stacks and embedded .NET.

## When to use
- You maintain legacy Mono/.NET Framework cross-platform apps or Xamarin-era mobile/embedded targets built on Mono.
- Legacy .NET Framework ports to Linux/macOS, Xamarin-era mobile apps, and embedded targets still shipping Mono profiles.

## When to avoid
- You are starting new .NET work; modern cross-platform .NET (dotnet-runtime) is the supported successor.
- New .NET applications — choose modern .NET instead for support, performance, and current libraries.

## Installation and setup
Install Mono from your distribution (or mono-project.com packages), then verify:
```bash
mono --version
mcs --version
```

## Configuration and usage
Compile and run a C# program with Mono (`Hello.cs`):
```csharp
using System;
class Hello { static void Main() { Console.WriteLine("Hello from Mono"); } }
```

## Limitations and trade-offs
- New development has moved to modern .NET; Mono-specific APIs and profiles may lag the current platform.
- Full-trust in-process execution and ageing tooling raise maintenance and security patching burdens on old stacks.
- Broad historical platform coverage and MIT core versus ageing tooling, smaller community, and .NET Core succession.

## Security and trust
- Patch Mono and its class libraries promptly; like the CLR, it executes loaded assemblies with host privileges.
- Scan NuGet dependencies and pin versions; supply-chain risk is identical to other .NET builds.

## Version notes
- Mono versions track the .NET Framework compatibility surface; exact latest stable minor was not recorded (see unknowns).
- Plan migration to modern .NET per app; verify APIs removed or changed between Mono profiles and .NET.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The mono/mono repository LICENSE states Mono's runtime/compiler components are distributed under the MIT License (with some LGPL parts). | Mono core distributed under MIT License | 2026-12-11 |
| `ev-002` | Official Mono documentation describes Mono as an open-source .NET Framework implementation running on multiple platforms. | mono-project.com documentation | 2026-12-11 |

**Unknowns:** Mono release maintenance status varies by platform/component; verify mono-project.com support status before adopting it today. The exact latest stable Mono minor release was not recorded; check mono-project.com/download before pinning a runtime.
