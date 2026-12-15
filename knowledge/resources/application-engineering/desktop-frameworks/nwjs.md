---
schema_version: "2.0.0"
id: "tech:nwjs"
record_revision: 2
kind: "framework"
name: "NW.js"
aliases: ["nw.js", "node-webkit (historical)"]
summary: "NW.js is a desktop app framework that runs HTML/JavaScript with direct Node.js access by combining a Chromium browser window with a Node.js runtime."
primary_category: "application-engineering"
subcategory: "desktop-frameworks"
tags: ["open-source", "javascript", "desktop", "cross-platform", "frontend"]
maintainer: {name: "NW.js community", type: "community", url: "https://nwjs.io"}
external_ids: {npm_package: "nw", purl: "pkg:npm/nw", github_repo: "nwjs/nw.js"}
links: {official_site: "https://nwjs.io", documentation: "https://nwjs.io/documentation", repository: "https://github.com/nwjs/nw.js", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["JavaScript"]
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
  latest_stable: "0.121.0"
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You are building a small desktop utility and want a direct HTML app plus unrestricted Node.js APIs in one window.", evidence_ids: ["ev-002"]}
    - {statement: "Your team prefers NW.js single-window model over Electron's main/renderer split for a trusted local app.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You load untrusted web content or need Electron's mature packaging/auto-update ecosystem; NW.js gives web content Node access.", evidence_ids: ["ev-002"]}
    - {statement: "You need a tiny installer or minimal memory footprint; NW.js ships Chromium plus Node per app.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "NW.js is simpler than Electron for trusted local tools, but direct Node access from the web context demands a stricter trust boundary.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:electron", relation: "alternative_to", status: "conditional", conditions: "Electron is the multi-process desktop framework alternative; NW.js uses a single Chromium/Node window model.", evidence_ids: ["ev-002"]}
  - target_id: tech:commander
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:semver
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["filesystem_access", "node_api_access"]
  trust_notes: "NW.js apps have direct Node.js access from the renderer context; treat all loaded web content as trusted local code and apply a strict CSP."
evidence:
  - {id: "ev-001", claim: "NW.js is distributed under the MIT License in the nwjs/nw.js repository on GitHub.", source_url: "https://github.com/nwjs/nw.js/blob/main/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official NW.js site describes building desktop apps with HTML/JavaScript and Node.js APIs in a Chromium window.", source_url: "https://nwjs.io/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official nwjs/nw.js release nw-v0.121.0 publishes NW.js version 0.121.0.", "source_url": "https://github.com/nwjs/nw.js/releases/tag/nw-v0.121.0", "source_tier": "tier1_official_primary", "version_scope": "0.121.0", "observed_at": "2026-12-15"}
  - id: "ev-004"
    claim: "The official nwjs/nw.js tree at tag nw-v0.121.0 publishes the NW.js source code for that release."
    source_url: "https://github.com/nwjs/nw.js/tree/nw-v0.121.0"
    source_tier: "tier1_official_primary"
    version_scope: "0.121.0"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official NW.js documentation at nwjs.io/documentation describes building desktop apps with NW.js APIs."
    source_url: "https://nwjs.io/documentation"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check official NW.js releases."
spec:
  domain: "cross_platform_desktop"
  primary_languages: ["JavaScript"]
  rendering_or_execution_model: "Chromium window with integrated Node.js runtime (single-process model)"
  install_command: "npm install nw"
  routing_model: "web_app_routing_inside_window"
  deployment_targets: ["linux", "macos", "windows"]
  built_in_capabilities: ["node_api_access", "chromium_window", "native_menus_tray"]
  starter_cli: null
---

# NW.js

## Overview
NW.js (formerly node-webkit) is a desktop application framework that combines a Chromium browser window with a Node.js runtime. A package.json manifest launches the HTML app, and JavaScript in the window can call Node.js APIs directly, unlike Electron's sandboxed renderer by default.

## When to use
- You are building a small desktop utility and want a direct HTML app plus unrestricted Node.js APIs in one window.
- Your team prefers NW.js single-window model over Electron's main/renderer split for a trusted local app.
- See the fit evidence IDs in the frontmatter for the documented basis of these conditions.

## When to avoid
- You load untrusted web content or need Electron's mature packaging/auto-update ecosystem; NW.js gives web content Node access.
- You need a tiny installer or minimal memory footprint; NW.js ships Chromium plus Node per app.

## Installation and setup
Run a local NW.js app from an app directory containing package.json:

```bash
npm install nw
```

## Configuration and usage
```json
{
  "name": "my-nw-app",
  "main": "index.html",
  "window": {
    "title": "My NW.js App",
    "width": 800,
    "height": 600
  },
  "dependencies": {}
}
```

## Limitations and trade-offs
- NW.js is simpler than Electron for trusted local tools, but direct Node access from the web context demands a stricter trust boundary.
- Shipping Chromium plus Node keeps installers large, as with other bundled-browser desktop frameworks.
- Direct Node access means any XSS in loaded content becomes local-code execution risk.

## Security and trust
- NW.js apps have direct Node.js access from the renderer context; treat all loaded web content as trusted local code and apply a strict CSP.
- Load only trusted local content, set a strict Content-Security-Policy, disable devtools in production, and patch NW.js/Chromium with releases.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- NW.js versions track Chromium/Node releases; check nwjs.io downloads and changelog before upgrading packaged apps.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | NW.js is distributed under the MIT License in the nwjs/nw.js repository on GitHub. | https://github.com/nwjs/nw.js/blob/main/LICENSE | 2026-12-11 |
| `ev-002` | Official NW.js site describes building desktop apps with HTML/JavaScript and Node.js APIs in a Chromium window. | https://nwjs.io/ | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check official NW.js releases.
