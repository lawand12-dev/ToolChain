---
schema_version: "2.0.0"
id: "tech:onsen-ui"
record_revision: 2
kind: "library"
name: "Onsen UI"
aliases: ["Onsen"]
summary: "Onsen UI is a mobile UI component library providing Web Components and framework bindings for building hybrid iOS/Android app interfaces from HTML/JavaScript."
primary_category: "application-engineering"
subcategory: "mobile-frameworks"
tags: ["open-source", "javascript", "mobile", "frontend", "components", "cross-platform"]
maintainer: {name: "Onsen UI community", type: "community", url: "https://onsen.io"}
external_ids: {npm_package: "onsenui", purl: "pkg:npm/onsenui", github_repo: "OnsenUI/OnsenUI"}
links: {official_site: "https://onsen.io", documentation: "https://onsen.io/v2/guide/index.html", repository: "https://github.com/OnsenUI/OnsenUI", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["ios", "android", "browser"]
languages: ["JavaScript", "TypeScript"]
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
  latest_stable: "2.12.9"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2015-10-22"
    - major: '1'
      status: unknown
      released_at: "2015-10-22"
    - major: '2'
      status: current
      released_at: "2016-09-15"
fit:
  use_when:
    - {statement: "You are building a hybrid mobile web app and want mobile-first components (navigation, tab bars, lists) as Web Components.", evidence_ids: ["ev-002"]}
    - {statement: "Your team wants Onsen UI inside Cordova/Capacitor-style shells or React/Vue wrappers.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need fully native rendering (SwiftUI/Kotlin Compose/Flutter); Onsen UI renders web components in a WebView/browser.", evidence_ids: ["ev-002"]}
    - {statement: "You are building desktop-only UI; Onsen targets mobile interfaces.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Onsen UI speeds hybrid mobile UI with ready mobile components, but the app still inherits WebView rendering and behaviour differences.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:ionic-framework", relation: "alternative_to", status: "conditional", conditions: "Ionic Framework is the alternative hybrid mobile UI framework with its own component/action-sheet system.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:capacitor", relation: "works_with", status: "conditional", conditions: "Onsen UI web components can be packaged inside a Capacitor WebView shell.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:cordova", relation: "works_with", status: "conditional", conditions: "Onsen UI hybrid apps can be packaged with Cordova for device access.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Onsen UI components run in the browser/WebView; sanitize user content rendered inside ons-* components and keep wrappers patched."
evidence:
  - {id: "ev-001", claim: "Onsen UI is distributed under the Apache-2.0 License in the OnsenUI/OnsenUI repository on GitHub.", source_url: "https://github.com/OnsenUI/OnsenUI/blob/master/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Onsen UI site describes its mobile components, framework bindings (React/Vue/Angular), and hybrid-app usage.", source_url: "https://onsen.io/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"Official OnsenUI/OnsenUI releases page lists published Onsen UI releases; recorded version 2.12.9 is the npm onsenui version and no matching GitHub tag is asserted.","source_url":"https://github.com/OnsenUI/OnsenUI/releases","source_tier":"tier1_official_primary","version_scope":null,"observed_at":"2026-12-15"}
  - id: ev-004
    claim: 'Official Onsen UI v2 guide getting-started page provides getting-started documentation for the framework.'
    source_url: https://onsen.io/v2/guide/index.html
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check official Onsen UI releases."
  - "Which framework bindings are actively maintained for current React/Vue/Angular majors was not pinned here."
spec:
  package_ecosystem: "npm"
  package_name: "onsenui"
  install_command: "npm install onsenui"
  module_formats: ["esm", "cjs"]
  runtime_requirements: "Browser or WebView-hosted hybrid app"
  typescript_types: "bundled"
---

# Onsen UI

## Overview
Onsen UI is a mobile UI component library originally built around Web Components for hybrid apps. It provides navigation stacks, tab bars, toolbars, lists, forms, and dialogs styled for iOS and Android, usable as plain web components or through React, Vue, and Angular bindings.

## When to use
- You are building a hybrid mobile web app and want mobile-first components (navigation, tab bars, lists) as Web Components.
- Your team wants Onsen UI inside Cordova/Capacitor-style shells or React/Vue wrappers.
- See the fit evidence IDs in the frontmatter for the documented basis of these conditions.

## When to avoid
- You need fully native rendering (SwiftUI/Kotlin Compose/Flutter); Onsen UI renders web components in a WebView/browser.
- You are building desktop-only UI; Onsen targets mobile interfaces.

## Installation and setup
Install the Onsen UI package:

```bash
npm install onsenui
```

## Configuration and usage
```html
<ons-page>
  <ons-toolbar>
    <div class="center">Onsen UI</div>
  </ons-toolbar>
  <p>Hello from a hybrid mobile app.</p>
</ons-page>
```

## Limitations and trade-offs
- Onsen UI speeds hybrid mobile UI with ready mobile components, but the app still inherits WebView rendering and behaviour differences.
- WebView-hosted components inherit browser/WebView performance and platform quirks on iOS and Android.
- Binding maintenance can lag framework majors; verify the wrapper for your React/Vue/Angular version.

## Security and trust
- Onsen UI components run in the browser/WebView; sanitize user content rendered inside ons-* components and keep wrappers patched.
- Sanitize user HTML rendered in components, audit hybrid-shell plugins Onsen apps load, and patch onsenui via npm audit.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Onsen UI follows semantic versioning for the onsenui package; check binding packages for your framework major.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Onsen UI is distributed under the Apache-2.0 License in the OnsenUI/OnsenUI repository on GitHub. | https://github.com/OnsenUI/OnsenUI/blob/master/LICENSE | 2026-12-11 |
| `ev-002` | Official Onsen UI site describes its mobile components, framework bindings (React/Vue/Angular), and hybrid-app usage. | https://onsen.io/ | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check official Onsen UI releases. Which framework bindings are actively maintained for current React/Vue/Angular majors was not pinned here.
