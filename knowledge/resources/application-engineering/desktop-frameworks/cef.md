---
schema_version: "2.0.0"
id: "tech:cef"
record_revision: 2
kind: "framework"
name: "Chromium Embedded Framework"
aliases: ["CEF"]
summary: "Framework for embedding a Chromium-based browser in native applications, providing C++/C APIs, off-screen rendering, and production release branches tracking Chromium."
primary_category: "application-engineering"
subcategory: "desktop-frameworks"
tags: ["desktop", "cross-platform", "open-source", "frontend"]
maintainer: {name: "Chromium Embedded Framework contributors", type: "community", url: "https://chromiumembedded.github.io/cef/"}
external_ids: {github_repo: "chromiumembedded/cef"}
links: {official_site: "https://chromiumembedded.github.io/cef/", documentation: "https://chromiumembedded.github.io/cef/general_usage.html", repository: "https://github.com/chromiumembedded/cef", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "BSD-3-Clause"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "BSD-3-Clause open-source framework; confirm binary distribution terms for your release branch."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["C++", "C"]
software_status:
  state: "active"
  replaced_by: null
  note: "CEF release branches track Chromium versions; keeping CEF current is part of your security update duty."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "158.0.7+g8900448+chromium-158.0.8127.108"
  lts: null
  tracked_majors: [{"major": "158", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You embed Chromium in a native app and need full browser control beyond a simple webview control.", evidence_ids: ["ev-002"]}
    - {statement: "Your app needs off-screen rendering, resource handlers, or custom browser processes.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You only need to display web content in a desktop shell; Electron, Tauri, or WebView2 may be simpler.", evidence_ids: ["ev-002"]}
    - {statement: "Your team cannot operate Chromium-sized builds and security updates.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "CEF gives deep Chromium embedding control, traded against large builds and frequent Chromium security updates.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:cpp", relation: "requires", status: "verified", conditions: "CEF exposes C and C++ programming interfaces for host applications.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:electron", relation: "alternative_to", status: "conditional", conditions: "Electron bundles Chromium with Node.js desktop APIs; CEF embeds Chromium in native applications directly.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:tauri", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "Both CEF and Tauri embed a webview in native applications, with CEF embedding Chromium through C++ APIs and Tauri using the operating system webview.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "filesystem_access"]
  trust_notes: "CEF embeds a full browser: keep Chromium patched, sandbox web content, validate navigation and JavaScript bridges, and treat rendered content as untrusted."
evidence:
  - {id: "ev-001", claim: "The chromiumembedded/cef repository distributes CEF under BSD-3-Clause terms.", source_url: "https://github.com/chromiumembedded/cef", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official CEF documentation describes CEF as a framework for embedding Chromium-based browsers in other applications.", source_url: "https://chromiumembedded.github.io/cef/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 158.0.7+g8900448+chromium-158.0.8127.108 confirmed via Official CEF Automated Builds index (index.json data): highest channel='stable' cef_version is 158.0.7+g8900448+chromium-158.0.8127.108 (2026-12-03 files). The…", "source_url": "https://cef-builds.spotifycdn.com/index.html", "source_tier": "tier1_official_primary", "version_scope": "158.0.7+g8900448+chromium-158.0.8127.108", "observed_at": "2026-12-12"}
unknowns:
  - "Exact latest CEF release branch and Chromium version were not pinned here; check official CEF releases."
  - "Exact binary distribution terms per branch were not pinned in this revision."
spec:
  domain: "embedded_browser"
  primary_languages: ["C++", "C"]
  rendering_or_execution_model: "Embedded Chromium browser and renderer processes, windowed or off-screen rendering in the host app"
  install_command: "Download a CEF Binary Distribution or build CEF with depot_tools (see body)"
  routing_model: null
  deployment_targets: ["linux", "macos", "windows"]
  built_in_capabilities: ["chromium_embedding", "off_screen_rendering", "javascript_bridge", "devtools"]
  starter_cli: null
---
# Chromium Embedded Framework

## Overview
CEF embeds Chromium-based browsers in native applications.
Production branches track specific Chromium releases.
APIs are exposed in C and C++ over native libraries.
Content can render windowed or off-screen into the host.
JavaScript integration connects web content to the host app.
Binary distributions avoid building all of Chromium locally.

For evaluation, compare Chromium Embedded Framework against the fit, licence, and platform conditions recorded in the frontmatter.
Recorded platforms are ["linux", "macos", "windows"], with languages ["C++", "C"].
The decision usually turns on fit and operating cost rather than feature lists alone.

## When to use
- Native apps needing a full embedded Chromium browser.
- Products requiring off-screen rendering into custom surfaces.
- Apps exposing controlled JavaScript bridges to web content.
- Desktop tools needing Chromium DevTools workflows.
- See the fit evidence IDs in the frontmatter for the documented basis.

- Recorded licence position: spdx: "BSD-3-Clause" (see the licence evidence in the frontmatter).
- Platform fit: ["linux", "macos", "windows"] environments matching the languages listed above.

## When to avoid
- Simple webview shells where Electron or WebView2 suffices.
- Teams unable to track Chromium security releases.
- Mobile apps targeting platform webviews instead.
- Web-only products with no native host application.

- Environments outside the recorded platforms need a different record or companion tooling.
- Teams that cannot accept the unknowns listed at the end of this record should verify them first.

## Installation and setup
Download a prebuilt CEF Binary Distribution for your platform
and Chromium branch, or build CEF from source with depot_tools:

```bash
# Download the CEF Binary Distribution for your platform + branch
# from the official CEF downloads, then link your app against it.
ls cef_binary_<version>_windows64
```

Pin the exact version you deploy and record it with your lockfile or deployment manifest.
Verify downloads or packages come from the official source linked in the frontmatter.
Test the pinned build in staging before promoting it to production.
- Record the installation source and version in your project documentation.
- Keep a clean-environment reinstall in your release checklist.

## Configuration and usage
Shape of a CEF client render handler:

```cpp
class Client : public CefClient {
 public:
  CefRefPtr<CefRenderHandler> GetRenderHandler() override {
    return this;
  }
  IMPLEMENT_REFCOUNTING(Client);
};
```
Create the browser with CefBrowserHost in your host window.
Keep the CEF branch current for Chromium security fixes.

- Keep secrets and credentials out of examples copied into production configuration.
- Re-test the pinned version after framework or runtime upgrades.
- Document the local setup so a second operator can reproduce the build.
Keep this example aligned with the pinned major documented in Version notes.

## Limitations and trade-offs
- Chromium code and builds are very large.
- Security updates arrive on Chromium’s cadence.
- APIs span browser and renderer processes to master.
- Binary distribution terms must be checked per branch.

- Exact latest CEF release branch and Chromium version were not pinned here; check official CEF releases.
- Exact binary distribution terms per branch were not pinned in this revision.

## Security and trust
- CEF embeds a full browser engine inside your native app.
- Patch CEF promptly when Chromium vulnerabilities are disclosed.
- Validate navigation, downloads, and JavaScript bridges.
- License claims are evidenced by ev-001; product claims by ev-002.

- Review the evidence links in the frontmatter before trusting licence or pricing claims.
- Re-check upstream advisories for the pinned version before each release.
- Treat the unknowns below as open checks, not as confirmed negatives.

## Version notes
- Release branches pin Chromium versions per CEF branch.
- Pin CEF, Chromium version, and host toolchain together.
- Exact latest branches are not pinned where unverified; see Unknowns.
- Plan recurring Chromium upgrades as routine maintenance.

- Review this record before the 180-day verification interval elapses.
- Major migrations should be rehearsed on a copy of real configuration first.
- Exact latest-stable versions are intentionally not invented where unverified.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | CEF is BSD-3-Clause software in chromiumembedded/cef. | https://github.com/chromiumembedded/cef | 2026-12-11 |
| `ev-002` | CEF embeds Chromium-based browsers in other applications. | https://chromiumembedded.github.io/cef/ | 2026-12-11 |

**Unknowns:** Exact latest CEF release branch and Chromium version were not pinned here; check official CEF releases.
Exact binary distribution terms per branch were not pinned in this revision.
