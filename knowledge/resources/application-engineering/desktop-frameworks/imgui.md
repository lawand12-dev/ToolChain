---
schema_version: "2.0.0"
id: "tech:imgui"
record_revision: 2
kind: "library"
name: "Dear ImGui"
aliases: ["ImGui"]
summary: "Bloat-free immediate-mode C++ graphical user interface library for tooling, debug panels, and applications, built around simple concatenation-based widget calls."
primary_category: "application-engineering"
subcategory: "desktop-frameworks"
tags: ["open-source", "desktop", "cross-platform", "components"]
maintainer: {name: "Omar Cornut", type: "individual", url: "https://github.com/ocornut/imgui"}
external_ids: {github_repo: "ocornut/imgui"}
links: {official_site: null, documentation: "https://github.com/ocornut/imgui/blob/HEAD/docs/README.md", repository: "https://github.com/ocornut/imgui", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source C++ library."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["C++"]
software_status:
  state: "active"
  replaced_by: null
  note: "Dear ImGui is a library you vendor into your app; the host application provides windowing, graphics, and input backends."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.93.1"
  lts: null
  tracked_majors:
    - major: '1'
      status: current
      released_at: "2014-08-11"
fit:
  use_when:
    - {statement: "You build developer tools, debug panels, or internal editors in C++ and want immediate-mode UI widgets.", evidence_ids: ["ev-002"]}
    - {statement: "Your app already owns a window and renderer and needs fast tooling interfaces on top.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a retained-mode desktop framework with accessibility-platform widgets by default.", evidence_ids: ["ev-002"]}
    - {statement: "Your UI is a document-style consumer app rather than tooling or debug panels.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Dear ImGui makes tool UIs extremely fast to write, traded against immediate-mode accessibility and styling limits.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:cpp", relation: "requires", status: "verified", conditions: "Dear ImGui is a C++ library vendored into the host application.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:nuklear", relation: "alternative_to", status: "conditional", conditions: "Both are immediate-mode GUI libraries; Dear ImGui targets C++ tooling interfaces while Nuklear is a single-header C library.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:qt", relation: "alternative_to", status: "conditional", conditions: "Qt is a retained-mode application framework while Dear ImGui is an immediate-mode widget library for tooling interfaces.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_access"]
  trust_notes: "Dear ImGui runs in-process with your app: treat demo and tool code as trusted local code, keep secrets out of debug panels, and pin the vendored version."
evidence:
  - {id: "ev-001", claim: "The ocornut/imgui repository distributes Dear ImGui under the MIT License.", source_url: "https://github.com/ocornut/imgui", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official Dear ImGui repository describes Dear ImGui as a bloat-free immediate-mode GUI library for C++ tooling and applications.", source_url: "https://github.com/ocornut/imgui", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"Official ocornut/imgui release v1.93.1 confirms latest stable version 1.93.1.","source_url":"https://github.com/ocornut/imgui/releases/tag/v1.93.1","source_tier":"tier1_official_primary","version_scope":"1.93.1","observed_at":"2026-12-15"}
  - id: ev-004
    claim: 'Official ocornut/imgui releases page publishes the 1.x release history used for tracked majors.'
    source_url: https://github.com/ocornut/imgui/releases
    source_tier: tier1_official_primary
    version_scope: 1.x
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable Dear ImGui version was not pinned in this revision; check official releases."
  - "Exact backend pairing for your renderer was not pinned; check the example backend you use."
spec:
  package_ecosystem: "source"
  package_name: "imgui"
  install_command: "git clone https://github.com/ocornut/imgui.git"
  module_formats: ["source", "cpp-library"]
  runtime_requirements: "C++ application with a host windowing and graphics backend"
  typescript_types: null
---
# Dear ImGui

## Overview
Dear ImGui is an immediate-mode GUI library for C++.
Widgets are declared every frame in application code.
It targets tools, debug panels, and internal editors.
The host app supplies windowing, rendering, and input.
You vendor the source into your own build.
Backend examples cover common graphics APIs.

For evaluation, compare Dear ImGui against the fit, licence, and platform conditions recorded in the frontmatter.
Recorded platforms are ["linux", "macos", "windows"], with languages ["C++"].
The decision usually turns on fit and operating cost rather than feature lists alone.

## When to use
- C++ developer tools and editor panels.
- Debug overlays and internal dashboards in games or engines.
- Prototypes needing many controls with minimal UI code.
- Apps already owning a window and GPU renderer.
- See the fit evidence IDs in the frontmatter for the documented basis.

- Recorded licence position: spdx: "MIT" (see the licence evidence in the frontmatter).
- Platform fit: ["linux", "macos", "windows"] environments matching the languages listed above.

## When to avoid
- Consumer document UIs needing platform accessibility widgets.
- Web frontends that should use DOM components instead.
- Apps with no existing C++ windowing or rendering host.
- Long-lived forms products needing retained-mode state.

- Environments outside the recorded platforms need a different record or companion tooling.
- Teams that cannot accept the unknowns listed at the end of this record should verify them first.

## Installation and setup
Vendor Dear ImGui from source:

```bash
git clone https://github.com/ocornut/imgui.git
```

Pin the exact version you deploy and record it with your lockfile or deployment manifest.
Verify downloads or packages come from the official source linked in the frontmatter.
Test the pinned build in staging before promoting it to production.
- Record the installation source and version in your project documentation.
- Keep a clean-environment reinstall in your release checklist.

## Configuration and usage
Declare widgets immediately each frame:

```cpp
ImGui::Begin("Example");
ImGui::Text("Hello, Dear ImGui");
if (ImGui::Button("Save")) {
  // Save application data here.
}
ImGui::End();
```
Initialize a backend for your window and graphics API.
Call the frame functions every render loop iteration.

- Keep secrets and credentials out of examples copied into production configuration.
- Re-test the pinned version after framework or runtime upgrades.
- Document the local setup so a second operator can reproduce the build.
Keep this example aligned with the pinned major documented in Version notes.

## Limitations and trade-offs
- Immediate mode trades platform accessibility for speed.
- Styling a polished consumer look takes custom work.
- You own backend integration and font rendering setup.
- Vendored upgrades are manual cherry-picks or bumps.

- Exact latest stable Dear ImGui version was not pinned in this revision; check official releases.
- Exact backend pairing for your renderer was not pinned; check the example backend you use.

## Security and trust
- Dear ImGui executes in-process as part of your binary.
- Debug panels can expose sensitive runtime state; gate them.
- Do not ship tool-only panels exposing secrets to end users.
- License claims are evidenced by ev-001; product claims by ev-002.

- Review the evidence links in the frontmatter before trusting licence or pricing claims.
- Re-check upstream advisories for the pinned version before each release.
- Treat the unknowns below as open checks, not as confirmed negatives.

## Version notes
- Dear ImGui versions track API additions between releases.
- Pin the vendored commit used by your build.
- Exact latest-stable versions are not pinned where unverified; see Unknowns.
- Check backend examples after upgrading graphics APIs.

- Review this record before the 180-day verification interval elapses.
- Major migrations should be rehearsed on a copy of real configuration first.
- Exact latest-stable versions are intentionally not invented where unverified.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Dear ImGui is MIT-licensed in ocornut/imgui. | https://github.com/ocornut/imgui | 2026-12-11 |
| `ev-002` | Dear ImGui is an immediate-mode C++ GUI library for tooling. | https://github.com/ocornut/imgui | 2026-12-11 |

**Unknowns:** Exact latest stable Dear ImGui version was not pinned in this revision; check official releases.
Exact backend pairing for your renderer was not pinned; check the example backend you use.
