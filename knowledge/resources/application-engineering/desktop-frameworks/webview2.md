---
schema_version: "2.0.0"
id: "tech:webview2"
record_revision: 2
kind: "framework"
name: "WebView2"
aliases: ["Microsoft Edge WebView2"]
summary: "Microsoft Edge WebView2 control for embedding HTML, CSS, and JavaScript in native Windows applications using the Chromium-based Edge runtime."
primary_category: "application-engineering"
subcategory: "desktop-frameworks"
tags: ["desktop", "frontend", "components"]
maintainer: {name: "Microsoft", type: "company", url: "https://developer.microsoft.com/en-us/microsoft-edge/webview2"}
links: {official_site: "https://developer.microsoft.com/en-us/microsoft-edge/webview2", documentation: "https://learn.microsoft.com/en-us/microsoft-edge/webview2/", repository: null, changelog: null, pricing: null, security_advisories: null}
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "free"
  summary: "WebView2 Runtime and SDK are distributed by Microsoft under proprietary terms; no separate licence fee is documented here."
  status: "unknown"
  evidence_ids: ["ev-001"]
platforms: ["windows"]
languages: ["C++", "C#", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "WebView2 defaults to Evergreen runtime updates; a Fixed Version runtime can be packaged for strict compatibility."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "158.0.4370.33"
  lts: null
  tracked_majors: [{"major": "158", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You build a native Windows app and want to embed web content with the Microsoft Edge runtime.", evidence_ids: ["ev-002"]}
    - {statement: "Your WinUI, WPF, or WinForms app needs HTML/CSS/JavaScript UI hosted by WebView2.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You ship on macOS or Linux; WebView2 targets Windows hosts.", evidence_ids: ["ev-002"]}
    - {statement: "You need full Chromium control and off-screen rendering beyond a webview control.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "WebView2 integrates the maintained Edge runtime into Windows apps, traded against a proprietary, Windows-only platform.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:electron", relation: "alternative_to", status: "conditional", conditions: "Electron carries its own Chromium and Node.js shell cross-platform; WebView2 hosts the Edge runtime on Windows.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:tauri", relation: "alternative_to", status: "conditional", conditions: "Tauri uses the OS webview with a Rust core; WebView2 uses the Microsoft Edge Chromium runtime on Windows.", evidence_ids: ["ev-002"]}
  - target_id: "tech:cef"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "CEF embeds a full Chromium browser in native apps while WebView2 hosts the Microsoft Edge runtime on Windows."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "filesystem_access"]
  trust_notes: "WebView2 hosts web content inside your Windows app: apply Microsoft Edge security guidance, validate navigation and host-object bridges, and keep the runtime updated."
evidence:
  - {id: "ev-001", claim: "Microsoft distributes WebView2 under proprietary terms; no SPDX licence identifier is pinned for the runtime or SDK here.", source_url: "https://developer.microsoft.com/en-us/microsoft-edge/webview2", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Microsoft Learn documentation describes WebView2 for embedding HTML, CSS, and JavaScript in native Windows applications.", source_url: "https://learn.microsoft.com/en-us/microsoft-edge/webview2/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 158.0.4370.33 confirmed via Official WebView2 Runtime release notes (Microsoft Learn): 'Runtime 158.0.4370.33 (Nov. 21, 2026)' is the newest non-preview entry; the 159.0.4402.13 entry above it is labelled Preview Runtime. (accessed…", "source_url": "https://learn.microsoft.com/en-us/microsoft-edge/webview2/release-notes/runtime/", "source_tier": "tier1_official_primary", "version_scope": "158.0.4370.33", "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official Microsoft WebView2 page presents the runtime for embedding HTML, CSS, and JavaScript in Windows applications."
    source_url: "https://developer.microsoft.com/en-us/microsoft-edge/webview2"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact WebView2 SDK and Evergreen runtime versions were not pinned here; check Microsoft Learn release notes."
  - "Exact proprietary WebView2 licence terms per distribution channel were not pinned in this revision."
spec:
  domain: "embedded_browser"
  primary_languages: ["C++", "C#"]
  rendering_or_execution_model: "Microsoft Edge (Chromium) webview hosted natively in a Windows application"
  install_command: "dotnet add package Microsoft.Web.WebView2"
  routing_model: null
  deployment_targets: ["windows"]
  built_in_capabilities: ["web_content_embedding", "devtools_protocol", "evergreen_runtime", "fixed_version_runtime"]
  starter_cli: null
---
# WebView2

## Overview
WebView2 embeds web technologies in native Windows apps.
The rendering engine is Microsoft Edge, based on Chromium.
Evergreen installs receive automatic runtime updates.
A Fixed Version runtime can ship inside your application.
APIs exist for Win32, WinUI 3, WPF, and WinForms hosts.
WebView2 is Windows-only by design.

For evaluation, compare WebView2 against the fit, licence, and platform conditions recorded in the frontmatter.
Recorded platforms are ["windows"], with languages ["C++", "C#", "JavaScript"].
The decision usually turns on fit and operating cost rather than feature lists alone.

## When to use
- Native Windows apps embedding HTML, CSS, and JavaScript.
- WinUI 3, WPF, or WinForms UIs with web content areas.
- Apps wanting the maintained Evergreen Edge runtime.
- Tools exposing host-object bridges to web content.
- See the fit evidence IDs in the frontmatter for the documented basis.

- Recorded licence position: spdx: null (see the licence evidence in the frontmatter).
- Platform fit: ["windows"] environments matching the languages listed above.

## When to avoid
- macOS or Linux desktop products needing a webview.
- Apps needing full CEF-style browser process control.
- Cross-platform shells where Electron or Tauri fits better.
- Web-only products with no native Windows host.

- Environments outside the recorded platforms need a different record or companion tooling.
- Teams that cannot accept the unknowns listed at the end of this record should verify them first.

## Installation and setup
Add the WebView2 SDK to a .NET host with NuGet:

```bash
dotnet add package Microsoft.Web.WebView2
```

Pin the exact version you deploy and record it with your lockfile or deployment manifest.
Verify downloads or packages come from the official source linked in the frontmatter.
Test the pinned build in staging before promoting it to production.
- Record the installation source and version in your project documentation.
- Keep a clean-environment reinstall in your release checklist.

## Configuration and usage
Host web content from a .NET control:

```csharp
await webView.EnsureCoreWebView2Async(null);
webView.CoreWebView2.Navigate("https://example.org");
```
Choose Evergreen or Fixed Version runtime per deployment needs.
Handle navigation and new-window events explicitly.

- Keep secrets and credentials out of examples copied into production configuration.
- Re-test the pinned version after framework or runtime upgrades.
- Document the local setup so a second operator can reproduce the build.
Keep this example aligned with the pinned major documented in Version notes.

## Limitations and trade-offs
- WebView2 targets Windows hosts only.
- Terms are proprietary rather than open-source.
- Evergreen updates can change web platform behaviour.
- Full browser control beyond the webview is limited.

- Exact WebView2 SDK and Evergreen runtime versions were not pinned here; check Microsoft Learn release notes.
- Exact proprietary WebView2 licence terms per distribution channel were not pinned in this revision.

## Security and trust
- Web content inside WebView2 must be treated as untrusted.
- Validate navigation, downloads, and host-object calls.
- Prefer Evergreen updates so the Edge runtime stays patched.
- Licence claims are evidenced by ev-001; product claims by ev-002.

- Review the evidence links in the frontmatter before trusting licence or pricing claims.
- Re-check upstream advisories for the pinned version before each release.
- Treat the unknowns below as open checks, not as confirmed negatives.

## Version notes
- Evergreen runtime versions update independently of your app.
- Fixed Version pins a runtime you must update yourself.
- Exact versions are not pinned where unverified; see Unknowns.
- Test across Edge channels before shipping host changes.

- Review this record before the 180-day verification interval elapses.
- Major migrations should be rehearsed on a copy of real configuration first.
- Exact latest-stable versions are intentionally not invented where unverified.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | WebView2 is proprietary Microsoft software with no SPDX pinned here. | https://developer.microsoft.com/en-us/microsoft-edge/webview2 | 2026-12-11 |
| `ev-002` | WebView2 embeds HTML/CSS/JavaScript in native Windows apps. | https://learn.microsoft.com/en-us/microsoft-edge/webview2/ | 2026-12-11 |

**Unknowns:** Exact WebView2 SDK and Evergreen runtime versions were not pinned here; check Microsoft Learn release notes.
Exact proprietary WebView2 licence terms per distribution channel were not pinned in this revision.
