---
schema_version: "2.0.0"
id: "tech:ultralight"
record_revision: 1
kind: "framework"
name: "Ultralight"
aliases: ["Ultralight SDK", "Ultralight.js"]
summary: "Lightweight high-performance HTML renderer SDK for embedding web UI in games and native desktop applications with a small footprint."
primary_category: "application-engineering"
subcategory: "desktop-frameworks"
tags: ["desktop", "cross-platform", "frontend", "embedded"]
maintainer: {name: "Ultralight", type: "company", url: "https://ultralightjs.com"}
external_ids: {github_repo: "ultralight-ux/Ultralight"}
links: {official_site: "https://ultralightjs.com", documentation: "https://ultralig.ht", repository: "https://github.com/ultralight-ux/Ultralight", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: LicenseRef-Ultralight-Free-License-Agreement-V1
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Commercial SDK licensing applies; confirm current Ultralight pricing before budgeting."
  status: "unknown"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["C++", "HTML", "CSS", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.3.0"
  lts: null
  tracked_majors: []
fit:
  use_when:
    - {statement: "You embed HTML/CSS UI in a game or native desktop app and need a renderer far lighter than Chromium.", evidence_ids: ["ev-002"]}
    - {statement: "You build C++ applications that render HTML pages, overlays, or tools in-engine.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You want a permissive open-source desktop framework (Tauri/Electron) or a full app runtime with Node.", evidence_ids: ["ev-002"]}
    - {statement: "Your product cannot accept Ultralight's commercial SDK terms.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Ultralight gives a tiny HTML renderer for games/apps, but commercial terms and a narrower web platform than Chromium are the cost.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:electron", relation: "alternative_to", status: "conditional", conditions: "Electron is a full Chromium+Node app runtime; Ultralight is only an embeddable HTML renderer SDK.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:tauri", relation: "alternative_to", status: "conditional", conditions: "Tauri builds desktop apps on OS WebViews; Ultralight embeds its own renderer in native/game engines.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_read", "network_access"]
  trust_notes: "Ultralight loads HTML/JS into native windows; treat loaded documents as code, sandbox untrusted pages, and confirm SDK redistribution terms."
evidence:
  - {id: "ev-001", claim: "Ultralight is offered as a commercial SDK on ultralightjs.com, so no single SPDX identifier is claimed in this record.", source_url: "https://ultralightjs.com", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Ultralight site presents Ultralight as a lightweight, high-performance HTML renderer built for game and app developers.", source_url: "https://ultralightjs.com", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 1.3.0 confirmed via Official GitHub ultralight-ux/Ultralight tags: highest release tag v1.3.0 (no GitHub Releases published; ultralightjs.com exposes no version string to curl). (accessed 2026-12-12).", "source_url": "https://github.com/ultralight-ux/Ultralight/tags", "source_tier": "tier1_official_primary", "version_scope": "1.3.0", "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "Official pricing page states: Licensing table: Free License for non-commercial use and commercial use by indie companies (<$100K annual revenue); paid Commercial License and Enterprise custom contracts available, per official repo page. (accessed 2026-12-12).", "source_url": "https://github.com/ultralight-ux/Ultralight", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:ultralight: links.documentation (source: https://github.com/ultralight-ux/Ultralight).'
    source_url: https://github.com/ultralight-ux/Ultralight
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:ultralight: license.spdx (source: https://raw.githubusercontent.com/ultralight-ux/Ultralight/HEAD/license/LICENSE.txt).'
    source_url: https://raw.githubusercontent.com/ultralight-ux/Ultralight/HEAD/license/LICENSE.txt
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable SDK version was not verified in this revision; check the official Ultralight downloads."
  - "Current commercial pricing and license tiers were not verified in this revision."
spec:
  domain: "embedded_html_renderer"
  primary_languages: ["C++", "HTML", "CSS", "JavaScript"]
  rendering_or_execution_model: "Embedded Ultralight renderer producing textures/windows in a native host"
  install_command: "Download the Ultralight SDK from ultralightjs.com and link ultralight in your host build"
  routing_model: null
  deployment_targets: ["windows", "macos", "linux"]
  built_in_capabilities: ["html_rendering", "css_rendering", "native_embedding", "gpu_textures"]
  starter_cli: null
---

# Ultralight

## Overview
Ultralight is a lightweight, high-performance HTML renderer SDK for game and app developers. Native C++ applications embed Ultralight to render HTML/CSS/JS interfaces as windows or GPU textures, without bundling Chromium or a full browser runtime.

## When to use
- Games and native apps needing embedded HTML UI overlays, menus, or tools.
- C++ products where a full Chromium footprint (Electron) is unacceptable.

## When to avoid
- Full desktop application runtimes wanting Node, auto-update, and packaging (Electron/Tauri).
- Products that cannot accept commercial SDK licensing.

## Installation and setup
Download the Ultralight SDK for your platform from ultralightjs.com and link it into your host build:
```bash
# Download Ultralight SDK from https://ultralightjs.com
# Add ultralight.lib / libultralight to your CMake or IDE project.
```

## Configuration and usage
Create a window from C++ host code and load HTML:
```cpp
#include <AppCore/App.h>
using namespace ultralight;
auto app = App::Create();
app->set_window_flags(WINDOW_FLAGS_RESIZABLE);
Ref<Window> window = app->CreateWindow(800, 600, false, WINDOW_FLAGS_TITLED);
window->set_title("Ultralight");
window->LoadHTML("<h1>Hello Ultralight</h1>");
app->Run();
```

## Limitations and trade-offs
- Commercial SDK: pricing and licence tiers must be confirmed before shipping.
- Renderer is not full Chromium; some modern web platform features are absent.
- Integration is C++-host centric compared with Tauri/Electron ecosystems.

## Security and trust
- Ultralight loads HTML/JS into native windows; treat loaded documents as code, sandbox untrusted pages, and confirm SDK redistribution terms.
- Load only trusted HTML/JS by default; validate any remote content before rendering it.
- License status is unknown in SPDX terms; product claims are evidenced by ev-002 (official site).

## Version notes
- Ultralight SDK versions advance independently of Chromium; pin an SDK version and re-test rendering per upgrade.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Ultralight is offered as a commercial SDK on ultralightjs.com, so no single SPDX identifier is claimed in this record. | https://ultralightjs.com | 2026-12-11 |
| `ev-002` | Official Ultralight site presents Ultralight as a lightweight, high-performance HTML renderer built for game and app developers. | https://ultralightjs.com | 2026-12-11 |

**Unknowns:** Exact latest stable SDK version was not verified in this revision; check the official Ultralight downloads. Current commercial pricing and license tiers were not verified in this revision.
