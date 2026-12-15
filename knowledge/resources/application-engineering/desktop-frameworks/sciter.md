---
schema_version: "2.0.0"
id: "tech:sciter"
record_revision: 2
kind: "framework"
name: "Sciter"
aliases: ["Sciter SDK", "Sciter.JS"]
summary: "Embeddable HTML/CSS scripting engine for building lightweight cross-platform desktop UIs in C++, Rust, Go, and other host languages."
primary_category: "application-engineering"
subcategory: "desktop-frameworks"
tags: ["desktop", "cross-platform", "frontend", "components"]
maintainer: {name: "Terra Informatica Software", type: "company", url: "https://sciter.com"}
external_ids: {github_repo: "c-smile/sciter-sdk"}
links: {official_site: "https://sciter.com", documentation: "https://github.com/c-smile/sciter-sdk/blob/HEAD/README.md", repository: "https://github.com/c-smile/sciter-sdk", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Free binary-form tier plus paid lifetime Indie ($310, Windows) and Indie+ ($620, all platforms) licenses; Business/OEM terms also on the page with prices not captured in fetched highlights."
  status: "unknown"
  evidence_ids: ["ev-001","ev-004"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Use Sciter in binary form as published on the site, no warranties.
    - name: Indie
      price_usd_month: null
      summary: $310 one-time lifetime license (not monthly) with sources access for 1 year, Windows only.
    - name: Indie+
      price_usd_month: null
      summary: $620 one-time lifetime license (not monthly) with sources and email support for 1 year, all platforms.
platforms: ["linux", "macos", "windows"]
languages: ["C++", "HTML", "CSS", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: 6.0.5.8
  lts: null
  tracked_majors: [{"major": "6", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You embed a lightweight HTML/CSS UI engine inside a native C++, Rust, or Go desktop application.", evidence_ids: ["ev-002"]}
    - {statement: "You want small desktop binaries with declarative UI instead of bundling Chromium.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You want a fully open-source desktop runtime with permissive licensing (Tauri/Electron territory).", evidence_ids: ["ev-002"]}
    - {statement: "Your UI needs the full browser platform and extension ecosystem of Chromium.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Sciter gives tiny native desktop UIs with HTML/CSS, but proprietary EULA terms and a smaller ecosystem must be accepted.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:electron", relation: "alternative_to", status: "conditional", conditions: "Electron bundles Chromium and Node.js; Sciter embeds its own lightweight HTML/CSS engine in native apps.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:tauri", relation: "alternative_to", status: "conditional", conditions: "Tauri uses OS WebViews with a Rust backend; Sciter embeds its own engine across C++, Rust, and Go hosts.", evidence_ids: ["ev-002"]}
  - target_id: "tech:qt"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Sciter embeds a lightweight HTML and CSS engine in native apps, while Qt provides a general C++ GUI framework."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_read", "network_access"]
  trust_notes: "Sciter loads HTML/CSS/JS locally; treat embedded documents as code, restrict host API exposure, and confirm EULA redistribution terms."
evidence:
  - {id: "ev-001", claim: "Sciter is offered under its own end-user license agreement in the c-smile/sciter-sdk repository, so no single SPDX identifier is claimed here.", source_url: "https://github.com/c-smile/sciter-sdk/blob/HEAD/license.htm", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Sciter site presents Sciter as an embeddable HTML/CSS/scripting engine for desktop and mobile user interfaces.", source_url: "https://sciter.com", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official c-smile/sciter-sdk license.htm sets the end-user licence terms under which Sciter is offered."
    source_url: "https://github.com/c-smile/sciter-sdk/blob/HEAD/license.htm"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: pricing model set to freemium from official pricing page (source: https://sciter.com/prices/). Sciter''s official Licensing & Prices page lists a Free tier (binary form as published), Indie at $310 lifetime, and Indie+ at $620 lifetime.'
    source_url: https://sciter.com/prices/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-005"
    claim: "Official sciter-engine/sciter-js-sdk GitLab tag 6.0.5.8 confirms Sciter JS SDK version 6.0.5.8."
    source_url: "https://gitlab.com/sciter-engine/sciter-js-sdk/-/tags/6.0.5.8"
    source_tier: "tier1_official_primary"
    version_scope: "6.0.5.8"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Qt site presents Qt as a cross-platform software development framework for GUI applications."
    source_url: "https://www.qt.io/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable SDK version was not verified in this revision; check the official Sciter downloads."
  - "Current commercial pricing and redistribution terms were not verified in this revision."
spec:
  domain: "desktop_ui"
  primary_languages: ["C++", "HTML", "CSS", "JavaScript"]
  rendering_or_execution_model: "Embedded Sciter engine rendering HTML/CSS in a native host window"
  install_command: "Download the Sciter SDK from sciter.com and link sciter in your host build"
  routing_model: null
  deployment_targets: ["windows", "macos", "linux"]
  built_in_capabilities: ["html_css_rendering", "native_host_embedding", "tiscript_and_js"]
  starter_cli: null
---

# Sciter

## Overview
Sciter is an embeddable HTML/CSS/scripting engine for building desktop user interfaces inside native applications written in C++, Rust, Go, and other languages. Host apps embed Sciter to render declarative HTML/CSS UI without bundling a full Chromium browser.

## When to use
- Native desktop apps wanting small binaries and HTML/CSS-defined windows.
- C++/Rust/Go tools that need a lightweight embedded UI engine.

## When to avoid
- Projects requiring permissive open-source desktop runtimes or full Chromium compatibility.
- Teams unwilling to accept Sciter's commercial EULA and pricing.

## Installation and setup
Download the Sciter SDK for your platform from sciter.com, then link it into your host build:
```bash
# Download Sciter SDK from https://sciter.com and add sciter to your build
# Then load a document into a native window from host code.
```

## Configuration and usage
A minimal Sciter document with styled content:
```html
<html><head><style>
  body { font-family: system; margin: 16px; }
  button { padding: 6px 12px; border-radius: 6px; }
</style></head>
<body><h1>Hello Sciter</h1><button id="ok">OK</button></body></html>
```

## Limitations and trade-offs
- Proprietary EULA: confirm pricing, redistribution, and support terms before shipping.
- Smaller ecosystem and hiring pool than Electron/Tauri; APIs are Sciter-specific.
- Not a full browser: web platform gaps versus Chromium must be designed around.

## Security and trust
- Sciter loads HTML/CSS/JS locally; treat embedded documents as code, restrict host API exposure, and confirm EULA redistribution terms.
- Only load trusted HTML/JS into Sciter windows and gate host APIs behind explicit native callbacks.
- License status is unknown in SPDX terms (see ev-001); product claims are evidenced by ev-002.

## Version notes
- Sciter SDK versions advance on its own release train; pin an SDK version and re-test host integration per upgrade.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Sciter is offered under its own end-user license agreement in the c-smile/sciter-sdk repository, so no single SPDX identifier is claimed here. | https://github.com/c-smile/sciter-sdk/blob/HEAD/license.htm | 2026-12-11 |
| `ev-002` | Official Sciter site presents Sciter as an embeddable HTML/CSS/scripting engine for desktop and mobile user interfaces. | https://sciter.com | 2026-12-11 |

**Unknowns:** Exact latest stable SDK version was not verified in this revision; check the official Sciter downloads. Current commercial pricing and redistribution terms were not verified in this revision.
