---
schema_version: "2.0.0"
id: "tech:avalonia"
record_revision: 2
kind: "framework"
name: "Avalonia"
aliases: ["Avalonia UI"]
summary: "Cross-platform .NET UI framework for Windows, macOS, Linux, and mobile using XAML and Skia rendering with desktop and embedded targets."
primary_category: "application-engineering"
subcategory: "desktop-frameworks"
tags: ["open-source", "cross-platform", "desktop", "mobile", "components", "frontend"]
maintainer: {name: "Avalonia contributors", type: "community", url: "https://avaloniaui.net"}
external_ids: {context7_id: "/AvaloniaUI/Avalonia", github_repo: "AvaloniaUI/Avalonia", purl: "pkg:nuget/Avalonia"}
links: {official_site: "https://avaloniaui.net", documentation: "https://docs.avaloniaui.net", repository: "https://github.com/AvaloniaUI/Avalonia", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source framework; Avalonia Pro/Xceed services are separate."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "android", "ios"]
languages: ["C#", "XAML"]
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "12.2.1"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: null
    - major: '11'
      status: unknown
      released_at: null
    - major: '12'
      status: current
      released_at: null
fit:
  use_when:
    - {statement: "You are building a .NET desktop application for Windows, macOS, and Linux with XAML views and MVVM.", evidence_ids: ["ev-002"]}
    - {statement: "You want one Skia-rendered UI codebase that can also target Android and iOS.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your frontend is web technology and a WebView shell such as Tauri or Electron fits better.", evidence_ids: ["ev-002"]}
    - {statement: "You need pixel-identical native widgets per OS rather than Avalonia's own rendering.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Avalonia unifies .NET UI across platforms with Skia, but controls are Avalonia-rendered, not OS-native widgets.", evidence_ids: ["ev-002"]}
    - {statement: "The ecosystem is smaller than WPF/WinUI, so niche controls may need custom work or commercial add-ons.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:flutter", relation: "alternative_to", status: "conditional", conditions: "Flutter renders Dart UIs with its own engine; Avalonia renders .NET XAML UIs with Skia.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:qt", relation: "alternative_to", status: "conditional", conditions: "Qt is a C++ GUI framework with native widgets/QML; Avalonia is a .NET XAML framework rendered by Skia.", evidence_ids: ["ev-002"]}
  - target_id: "tech:dotnet-runtime"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Avalonia is a .NET UI framework; applications built with Avalonia run on the .NET runtime."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_access"]
  trust_notes: "Avalonia apps run native code with user privileges; keep NuGet dependencies patched and validate inputs bound to views."
evidence:
  - {id: "ev-001", claim: "Avalonia is distributed under the MIT License in the AvaloniaUI/Avalonia repository on GitHub.", source_url: "https://github.com/AvaloniaUI/Avalonia/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Avalonia documentation describes XAML views, Skia rendering, MVVM patterns, and cross-platform targets.", source_url: "https://docs.avaloniaui.net", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official AvaloniaUI/Avalonia release 12.2.1 confirms latest stable version 12.2.1.", source_url: "https://github.com/AvaloniaUI/Avalonia/releases/tag/12.2.1", source_tier: "tier1_official_primary", version_scope: "12.2.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official AvaloniaUI/Avalonia releases page publishes the 12.x release history used for tracked majors."
    source_url: "https://github.com/AvaloniaUI/Avalonia/releases"
    source_tier: "tier1_official_primary"
    version_scope: "12.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Avalonia documentation describes Avalonia as an open-source cross-platform UI framework for building applications with .NET."
    source_url: "https://docs.avaloniaui.net/docs/welcome"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official Avalonia releases."
  - "Which advanced controls belong to commercial Avalonia Pro/Xceed offerings was not pinned in this revision."
spec:
  domain: "cross_platform_desktop"
  primary_languages: ["C#", "XAML"]
  rendering_or_execution_model: "Skia-rendered XAML retained-mode UI"
  install_command: "dotnet add package Avalonia"
  routing_model: "xaml_views_and_navigation"
  deployment_targets: ["windows", "macos", "linux", "android", "ios"]
  built_in_capabilities: ["xaml", "skia_rendering", "mvvm_support", "cross_platform_controls"]
---

# Avalonia

## Overview
Avalonia is a cross-platform .NET UI framework for desktop and mobile applications. It uses XAML views and C# code-behind or MVVM, rendering controls with Skia so one codebase targets Windows, macOS, Linux, Android, and iOS.

## When to use
- .NET desktop applications that must run unchanged on Windows, macOS, and Linux.
- Teams migrating WPF-style XAML skills to cross-platform targets without a WebView.

## When to avoid
- Web-frontend desktop apps where Tauri or Electron WebView shells are simpler.
- Products requiring true OS-native widgets and accessibility behaviour per platform.

## Installation and setup
```bash
dotnet add package Avalonia
```

Create an Avalonia application with the .NET templates and root view defined in XAML.

## Configuration and usage
Define a main window in Axaml:

```xml
<Window xmlns="https://github.com/avaloniaui"
        Title="Avalonia">
  <StackPanel Margin="20">
    <TextBlock Text="Hello from Avalonia" />
    <Button Content="Save" />
  </StackPanel>
</Window>
```

Bind view-model properties to controls following Avalonia MVVM guidance.

## Limitations and trade-offs
- Controls render through Skia, so native look, text, and accessibility details are Avalonia's, not the OS's.
- Some advanced controls and support are commercial Avalonia Pro/Xceed offerings.
- Mobile targets need platform SDKs and packaging work beyond desktop builds.

## Security and trust
- Desktop apps run with the user's privileges; audit NuGet packages and keep them patched.
- Validate and encode data bound into views from untrusted sources.
- License claims are evidenced by ev-001 and product claims by ev-002.

## Version notes
- Avalonia versions semantically on the 11.x line; read upgrade notes for XAML and rendering changes.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Avalonia is distributed under the MIT License in the AvaloniaUI/Avalonia repository on GitHub. | https://github.com/AvaloniaUI/Avalonia/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Avalonia documentation describes XAML views, Skia rendering, MVVM patterns, and cross-platform targets. | https://docs.avaloniaui.net | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Avalonia releases. Which advanced controls belong to commercial Avalonia Pro/Xceed offerings was not pinned in this revision.
