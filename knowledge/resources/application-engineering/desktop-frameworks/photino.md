---
schema_version: "2.0.0"
id: "tech:photino"
record_revision: 2
kind: "framework"
name: "Photino"
aliases: []
summary: "Lightweight .NET desktop framework that hosts a web UI in the native OS WebView, so C# apps can reuse HTML, CSS, and JavaScript front ends on Windows, macOS, and Linux."
primary_category: "application-engineering"
subcategory: "desktop-frameworks"
tags: ["desktop", "cross-platform", "frontend", "open-source"]
maintainer: {name: "Photino contributors", type: "community", url: "https://www.photino.io"}
external_ids: {github_repo: "Photino/Photino"}
links: {official_site: "https://www.photino.io", documentation: "https://github.com/Photino/Photino/blob/HEAD/README.md", repository: "https://github.com/Photino/Photino", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project in the Photino/Photino repository."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["windows", "macos", "linux"]
languages: ["C#"]
software_status:
  state: "active"
  replaced_by: null
  note: "Photino publishes Blazor and vanilla variants; pin the Photino package matching your UI model."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: 4.0.16
  lts: null
  tracked_majors: [{"major": "4", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You write .NET and want a lightweight desktop window hosting your existing web UI.", evidence_ids: ["ev-002"]}
    - {statement: "Your desktop app should reuse HTML/CSS/JS in the OS WebView instead of a bundled Chromium.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need pixel-identical rendering across desktops; OS WebViews differ per platform.", evidence_ids: ["ev-002"]}
    - {statement: "You want a full XAML retained-mode UI toolkit; Avalonia fits that model.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Photino keeps desktop apps small by using the OS WebView, traded against per-platform WebView behaviour differences.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:dotnet-runtime", relation: "requires", status: "verified", conditions: "Photino applications are .NET apps built with the .NET SDK.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:avalonia", relation: "alternative_to", status: "conditional", conditions: "Avalonia renders XAML UI with Skia; Photino hosts a web UI in the native WebView.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:electron", relation: "alternative_to", status: "conditional", conditions: "Electron bundles Chromium with Node; Photino uses the OS WebView from a .NET host.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "NuGet"
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Photino hosts web content in a native window: load only trusted local or remote content, treat the JS bridge as privileged, and patch .NET dependencies."
evidence:
  - {id: "ev-001", claim: "The Photino/Photino repository distributes Photino under the MIT License.", source_url: "https://github.com/Photino/Photino", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official Photino site presents Photino as a lightweight .NET framework for desktop apps with web UIs.", source_url: "https://www.photino.io", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official tryphotino/photino.NET release v4.0.16 publishes Photino .NET version 4.0.16."
    source_url: "https://github.com/tryphotino/photino.NET/releases/tag/v4.0.16"
    source_tier: "tier1_official_primary"
    version_scope: "4.0.16"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable Photino version was not verified in this revision; check official Photino releases."
  - "Exact current Photino.Blazor versus Photino.NET package guidance was not pinned; follow the current Photino documentation."
spec:
  domain: "cross_platform_desktop"
  primary_languages: ["C#"]
  rendering_or_execution_model: "Native OS WebView window hosting HTML/CSS/JS with a C# host and two-way messaging bridge"
  install_command: "dotnet add package Photino.NET"
  routing_model: "web_assets"
  deployment_targets: ["windows", "macos", "linux"]
  built_in_capabilities: ["native_webview", "two_way_bridge", "lightweight_window", "blazor_option"]
  starter_cli: null
---
# Photino
## Overview
Photino is a lightweight .NET desktop framework.
A small C# host opens a native window backed by the OS WebView.
The UI is ordinary HTML, CSS, and JavaScript, or Blazor.
C# and JavaScript communicate through a messaging bridge.
No bundled Chromium keeps app size and memory low.
## When to use
- You write .NET and want a lightweight desktop window hosting your existing web UI.
- Your desktop app should reuse HTML/CSS/JS in the OS WebView instead of a bundled Chromium.
- See the fit evidence IDs in the frontmatter for the documented basis.
## When to avoid
- You need pixel-identical rendering across desktops; OS WebViews differ per platform.
- You want a full XAML retained-mode UI toolkit; Avalonia fits that model.
## Installation and setup
Add the Photino package to a .NET console project:
```bash
dotnet new console -n MyPhotinoApp
cd MyPhotinoApp
dotnet add package Photino.NET
```
## Configuration and usage
Open a window serving a local HTML string:
```csharp
using Photino.NET;
var appWindow = new PhotinoWindow()
    .SetTitle("Photino")
    .LoadString("<h1>Hello Photino</h1>");
await appWindow.WaitForClose();
```
Serve files from disk with `Load` instead of an inline string for real apps.
## Limitations and trade-offs
- Each OS ships a different WebView engine and capability set.
- The JS-to-C# bridge is privileged surface that must be scoped.
- Blazor and vanilla variants publish on separate package trains.
- Web content must be treated as untrusted unless you control it.
## Security and trust
- Photino hosts web content in a native window: load only trusted local or remote content, treat the JS bridge as privileged, and patch .NET dependencies.
- License and pricing claims are evidenced by ev-001; product claims by ev-002.
## Version notes
- Pin Photino.NET (or Photino.Blazor) with the .NET SDK version.
- Test on every OS WebView after framework upgrades.
- Exact latest-stable versions are not pinned where unverified; see Unknowns.
## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | The Photino/Photino repository distributes Photino under the MIT License. | https://github.com/Photino/Photino | 2026-12-11 |
| `ev-002` | The official Photino site presents Photino as a lightweight .NET framework for desktop apps with web UIs. | https://www.photino.io | 2026-12-11 |
**Unknowns:** Exact latest stable Photino version was not verified in this revision; check official Photino releases. Exact current Photino.Blazor versus Photino.NET package guidance was not pinned; follow the current Photino documentation.
