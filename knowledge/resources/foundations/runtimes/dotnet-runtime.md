---
schema_version: 2.0.0
id: tech:dotnet-runtime
record_revision: 1
kind: runtime_toolchain
name: .NET Runtime
aliases:
- dotnet
- microsoft.netcore.app
summary: Cross-platform open-source runtime (CoreCLR) executing C#/F#/VB applications on Linux, macOS, and Windows with the .NET base class libraries.
primary_category: foundations
subcategory: runtimes
tags:
- open-source
- runtime
- cli-first
- self-hosted
maintainer:
  name: Microsoft
  type: company
  url: https://dotnet.microsoft.com
external_ids:
  github_repo: dotnet/runtime
  purl: pkg:github/dotnet/runtime@v10.0.16
  context7_id: /dotnet/runtime
links:
  official_site: https://dotnet.microsoft.com
  documentation: https://learn.microsoft.com/en-us/dotnet/core/
  repository: https://github.com/dotnet/runtime
  changelog: https://github.com/dotnet/runtime/releases
  security_advisories: https://github.com/dotnet/runtime/security/advisories
license:
  spdx: MIT
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: MIT-licensed open-source runtime; SDK and supported distributions are free from Microsoft.
  status: verified
  evidence_ids:
  - ev-001
platforms:
- linux
- macos
- windows
languages:
- C#
- F#
software_status:
  state: active
  replaced_by: null
  note: v10.0.16 verified on GitHub (dotnet/runtime) on 2026-12-11 under MIT.
verification:
  status: verified
  last_verified_at: '2026-12-11'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 10.0.16
  lts: null
  tracked_majors:
  - major: '10'
    status: current
    released_at: null
    eol_at: null
    snapshot_path: null
    migration_url: null
fit:
  use_when:
  - statement: You run C#/.NET services on Linux containers or cloud hosts and need the production runtime (or SDK) with Microsoft's servicing cadence.
    evidence_ids:
    - ev-002
  - statement: You deploy framework-dependent apps that target the shared `Microsoft.NETCore.App` runtime installed on the host.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: Your workload is JavaScript/Python/Go-shaped; .NET adds a second runtime ecosystem (NuGet, MSBuild) without payoff.
    evidence_ids:
    - ev-002
  - statement: You need the absolute smallest single-binary footprint and no BCL; a Go/Rust native binary is leaner than CoreCLR.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: A mature, high-performance managed runtime with a huge BCL, at the cost of SDK/framework version management (roll-forward rules) across machines and images.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:nodejs
  relation: alternative_to
  source_version_range: '>=10.0'
  target_version_range: null
  conditions: 'Both are general-purpose managed runtimes: Node.js executes JavaScript/V8, .NET executes IL on CoreCLR with ahead-of-time compilation options.'
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:docker
  relation: works_with
  source_version_range: '>=10.0'
  target_version_range: null
  conditions: Official dotnet runtime/SDK container images are the standard packaging for .NET services.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:go
  relation: alternative_to
  source_version_range: '>=10.0'
  target_version_range: null
  conditions: Go offers a single static binary with a minimal runtime; .NET offers a large BCL and multi-language (C#/F#) execution.
  status: verified
  evidence_ids:
  - ev-002
security:
  execution_model: local_code
  osv_ecosystem: nuget
  openssf_scorecard: null
  permissions_required:
  - workspace_read_write
  - outbound_network
  trust_notes: 'NuGet restore executes package build logic where packages ship MSBuild targets: pin SDK + lock files (packages.lock.json), enable NuGet audit, and review new PackageReferences like code.'
evidence:
- id: ev-001
  claim: The .NET Runtime v10.0.16 is published on GitHub (dotnet/runtime) under MIT.
  source_url: https://github.com/dotnet/runtime/releases
  source_tier: tier1_official_primary
  version_scope: 10.0.16
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official .NET documentation introduces the cross-platform runtime, SDK, and workloads.
  source_url: https://learn.microsoft.com/en-us/dotnet/core/
  source_tier: tier1_official_primary
  version_scope: 10.x
  observed_at: '2026-12-11'
- id: ev-003
  claim: Official .NET install documentation covers installing the SDK/runtime on Linux, macOS, and Windows.
  source_url: https://learn.microsoft.com/en-us/dotnet/core/install/
  source_tier: tier1_official_primary
  version_scope: 10.x
  observed_at: '2026-12-11'
- id: ev-004
  claim: Official .NET supported-OS documentation lists distributions and architectures for .NET 10.
  source_url: https://learn.microsoft.com/en-us/dotnet/core/install/supported-os
  source_tier: tier1_official_primary
  version_scope: 10.x
  observed_at: '2026-12-11'
unknowns:
- Exact container image tags (10.0.x-noble etc.) and servicing cadence per channel should be confirmed in .NET release notes for fleet pinning.
spec:
  role: runtime
  target_languages:
  - C#
  - F#
  - Visual Basic
  install_methods:
  - apt
  - dnf
  - homebrew
  - windows_installer
  - tarball
  - docker_image
  lockfile_formats:
  - packages.lock.json
  supported_specs:
  - Microsoft.NETCore.App shared framework
  - NativeAOT
  native_targets:
  - linux-x64
  - linux-arm64
  - osx-x64
  - osx-arm64
  - win-x64
  - win-arm64
---

# .NET Runtime

## Overview
The .NET Runtime is Microsoft's open-source, cross-platform execution engine (CoreCLR plus the base class libraries) for C#, F#, and Visual Basic on Linux, macOS, and Windows. Applications either ship framework-dependent against the shared `Microsoft.NETCore.App` runtime or self-contained (optionally NativeAOT-compiled). The SDK (`dotnet/sdk` releases) builds and restores NuGet dependencies; this record tracks the runtime servicing line (10.0.x) verified from `dotnet/runtime` releases.

## When to use
- You run C#/.NET services on Linux containers or cloud hosts and need the production runtime (or SDK) with Microsoft's servicing cadence.
- You deploy framework-dependent apps that target the shared `Microsoft.NETCore.App` runtime installed on the host.
- You use NativeAOT or trimming for container-native .NET and need the runtime/SDK pair that supports those modes.

## When to avoid
- Your workload is JavaScript/Python/Go-shaped; .NET adds a second runtime ecosystem (NuGet, MSBuild) without payoff.
- You need the absolute smallest single-binary footprint and no BCL; a Go/Rust native binary is leaner than CoreCLR.

## Installation and setup
Install the pinned runtime tarball on Linux (SDK installs `dotnet` CLI with the runtime):

```bash
mkdir -p $HOME/.dotnet && curl -SL https://builds.dotnet.microsoft.com/dotnet/Runtime/10.0.16/dotnet-runtime-10.0.16-linux-x64.tar.gz | tar -xz -C $HOME/.dotnet
export DOTNET_ROOT=$HOME/.dotnet PATH=$HOME/.dotnet:$PATH
dotnet --list-runtimes
```

## Configuration and usage
A minimal top-level C# program shows the runtime executing without a project system ceremony:

```csharp
Console.WriteLine($"Hello from .NET {Environment.Version}");
Console.WriteLine($"OS: {System.Runtime.InteropServices.RuntimeInformation.OSDescription}");
```

## Limitations and trade-offs
- Roll-forward rules mean the wrong shared-framework version fails fast: pin SDK and runtime channels per environment.
- NuGet restore + MSBuild are powerful and slow to cold-start versus single-binary toolchains; first-run and restore need caching in CI.
- NativeAOT/trimming restrict reflection-heavy libraries; library compatibility must be validated per app.

## Security and trust
- Enable NuGet Audit and commit `packages.lock.json`; treat MSBuild targets shipped by packages as code your build executes.
- Keep servicing current: .NET ships monthly security updates on the 10.0.x line — patch images rather than pinning stale runtimes.

## Version notes
`v10.0.16` (2026-12-08) is the latest verified runtime release as of 2026-12-11.
Runtime servicing (10.0.x) is independent of SDK feature-band versions (10.0.1xx); pin both deliberately in Dockerfiles/CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The .NET Runtime v10.0.16 is published on GitHub (dotnet/runtime) under MIT. | github.com | 2026-12-11 |
| `ev-002` | Official .NET documentation introduces the cross-platform runtime, SDK, and workloads. | learn.microsoft.com | 2026-12-11 |
| `ev-003` | Official .NET install documentation covers installing the SDK/runtime on Linux, macOS, and Windows. | learn.microsoft.com | 2026-12-11 |
| `ev-004` | Official .NET supported-OS documentation lists distributions and architectures for .NET 10. | learn.microsoft.com | 2026-12-11 |

**Unknowns:** Exact container image tags (10.0.x-noble etc.) and servicing cadence per channel should be confirmed in .NET release notes for fleet pinning.
