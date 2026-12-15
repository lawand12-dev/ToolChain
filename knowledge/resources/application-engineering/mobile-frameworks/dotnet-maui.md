---
schema_version: "2.0.0"
id: "tech:dotnet-maui"
record_revision: 2
kind: "framework"
name: ".NET MAUI"
aliases: []
summary: "Microsoft cross-platform framework for building native mobile and desktop applications with C# and XAML from a single codebase targeting iOS, Android, macOS, and Windows."
primary_category: "application-engineering"
subcategory: "mobile-frameworks"
tags: ["mobile", "cross-platform", "desktop", "frontend", "open-source"]
maintainer: {name: "Microsoft", type: "company", url: "https://dotnet.microsoft.com"}
external_ids: {context7_id: "/dotnet/maui", github_repo: "dotnet/maui"}
links: {official_site: "https://dotnet.microsoft.com/apps/maui", documentation: "https://learn.microsoft.com/dotnet/maui/", repository: "https://github.com/dotnet/maui", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source framework in the dotnet/maui repository."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["ios", "android", "macos", "windows"]
languages: ["C#", "XAML"]
software_status:
  state: "active"
  replaced_by: null
  note: ".NET MAUI is the supported successor to Xamarin.Forms; workloads pin to .NET LTS releases."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "11.0.20"
  lts: null
  tracked_majors:
    - major: '6'
      status: eol
      released_at: '2022-05-23'
    - major: '7'
      status: eol
      released_at: '2022-11-07'
      snapshot_path: "knowledge/versions/tech-dotnet-maui/7.md"
      migration_url: "https://api.github.com/repos/dotnet/maui/releases?per_page=100&page=1"
    - major: '8'
      status: unknown
      released_at: '2023-11-14'
    - major: '9'
      status: unknown
      released_at: '2024-11-12'
    - major: '10'
      status: unknown
      released_at: '2025-11-11'
    - major: '11'
      status: current
      released_at: '2026-11-10'
fit:
  use_when:
    - {statement: "Your team writes C# and wants native iOS, Android, macOS, and Windows apps from one project.", evidence_ids: ["ev-002"]}
    - {statement: "You want XAML layouts, Shell navigation, and native device APIs through .NET.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a web-target component model; browser apps are better served by Blazor or web frameworks.", evidence_ids: ["ev-002"]}
    - {statement: "Your team is standardized on TypeScript or Dart mobile stacks.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: ".NET MAUI reuses C# and .NET tooling across platforms, traded against workload installs and platform SDK requirements per target.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:dotnet-runtime", relation: "requires", status: "verified", conditions: ".NET MAUI applications require the .NET SDK and platform workloads.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:flutter", relation: "alternative_to", status: "conditional", conditions: "Flutter targets mobile and desktop from Dart; .NET MAUI targets them from C# and XAML.", evidence_ids: ["ev-002"]}
  - target_id: "tech:react-native"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both build cross-platform mobile apps with native UI; .NET MAUI uses C# and XAML on .NET workloads while React Native uses the React paradigm on Android and iOS."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: "NuGet"
  openssf_scorecard: null
  permissions_required: ["device_capabilities_via_platform_apis"]
  trust_notes: ".NET MAUI apps are native binaries: keep signing certificates out of source control, request device permissions minimally, and patch NuGet dependencies."
evidence:
  - {id: "ev-001", claim: "The dotnet/maui repository distributes .NET MAUI under the MIT License.", source_url: "https://github.com/dotnet/maui", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official .NET MAUI documentation covers single-project apps, XAML, Shell navigation, and iOS/Android/macOS/Windows targets.", source_url: "https://learn.microsoft.com/dotnet/maui/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official dotnet/maui release 11.0.20 confirms latest stable version 11.0.20.", source_url: "https://github.com/dotnet/maui/releases/tag/11.0.20", source_tier: "tier1_official_primary", version_scope: "11.0.20", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official dotnet/maui releases page publishes the 11.x release history used for tracked majors."
    source_url: "https://github.com/dotnet/maui/releases"
    source_tier: "tier1_official_primary"
    version_scope: "11.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official dotnet/maui releases page lists versioned .NET MAUI releases used for tracked majors."
    source_url: "https://github.com/dotnet/maui/releases"
    source_tier: "tier1_official_primary"
    version_scope: "11.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official React Native site describes React Native bringing the React programming paradigm to platforms like Android and iOS with native UI building blocks."
    source_url: "https://reactnative.dev/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable .NET MAUI version was not verified in this revision; check official .NET MAUI releases."
  - "Exact workload versions per .NET release were not pinned; install workloads for the .NET SDK you use."
spec:
  domain: "mobile_framework"
  primary_languages: ["C#", "XAML"]
  rendering_or_execution_model: "Single-project XAML application compiled to native iOS, Android, macOS, and Windows binaries"
  install_command: "dotnet new maui -n MyApp"
  routing_model: "xaml_shell_navigation"
  deployment_targets: ["ios", "android", "macos", "windows"]
  built_in_capabilities: ["xaml_ui", "shell_navigation", "native_device_apis", "single_project"]
  starter_cli: "dotnet new maui"
---
# .NET MAUI
## Overview
.NET MAUI is Microsoft's cross-platform framework for native apps.
One C# and XAML project targets iOS, Android, macOS, and Windows.
Shell provides navigation, flyout menus, and tab structure.
Platform handlers map XAML controls to native widgets.
It succeeds Xamarin.Forms in the dotnet/maui repository.
## When to use
- Your team writes C# and wants native iOS, Android, macOS, and Windows apps from one project.
- You want XAML layouts, Shell navigation, and native device APIs through .NET.
- See the fit evidence IDs in the frontmatter for the documented basis.
## When to avoid
- You need a web-target component model; browser apps are better served by Blazor or web frameworks.
- Your team is standardized on TypeScript or Dart mobile stacks.
## Installation and setup
Install a .NET SDK with MAUI workloads, then scaffold an app:
```bash
dotnet workload install maui
 dotnet new maui -n MyApp
cd MyApp
dotnet build -f net10.0-android
```
## Configuration and usage
The generated app declares its shell navigation in XAML:
```xml
<Shell
    xmlns="http://schemas.microsoft.com/dotnet/2021/maui"
    xmlns:x="http://schemas.microsoft.com/winfx/2009/xaml"
    xmlns:pages="clr-namespace:MyApp.Pages"
    Title="MyApp">
  <TabBar>
    <ShellContent Title="Home" ContentTemplate="{DataTemplate pages:MainPage}" />
  </TabBar>
</Shell>
```
Each target framework moniker builds the same project for its platform.
## Limitations and trade-offs
- Each platform target needs its SDK and workload installed.
- XAML handlers abstract native controls with platform differences remaining.
- Designer support is thinner than for web stacks.
- Pin .NET SDK, workloads, and NuGet versions together.
## Security and trust
- .NET MAUI apps are native binaries: keep signing certificates out of source control, request device permissions minimally, and patch NuGet dependencies.
- License and pricing claims are evidenced by ev-001; product claims by ev-002.
## Version notes
- .NET MAUI tracks .NET release trains; use supported .NET versions.
- Pin workload versions before upgrading the SDK.
- Exact latest-stable versions are not pinned where unverified; see Unknowns.
## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | The dotnet/maui repository distributes .NET MAUI under the MIT License. | https://github.com/dotnet/maui | 2026-12-11 |
| `ev-002` | Official .NET MAUI documentation covers single-project apps, XAML, Shell navigation, and iOS/Android/macOS/Windows targets. | https://learn.microsoft.com/dotnet/maui/ | 2026-12-11 |
**Unknowns:** Exact latest stable .NET MAUI version was not verified in this revision; check official .NET MAUI releases. Exact workload versions per .NET release were not pinned; install workloads for the .NET SDK you use.
