---
schema_version: "2.0.0"
id: "tech:foundation-sites"
record_revision: 2
kind: "library"
name: "Foundation Sites"
aliases: ["Foundation", "Foundation for Sites"]
summary: "Responsive front-end framework from ZURB providing a grid, components, JavaScript plugins, and accessibility patterns for mobile-first websites."
primary_category: "application-engineering"
subcategory: "ui-styling"
tags: ["open-source", "javascript", "css", "frontend", "components", "accessibility"]
maintainer: {name: "ZURB", type: "company", url: "https://get.foundation"}
external_ids: {npm_package: "foundation-sites", purl: "pkg:npm/foundation-sites", github_repo: "zurb/foundation-sites"}
links: {official_site: "https://get.foundation", documentation: "https://get.foundation/sites/docs", repository: "https://github.com/zurb/foundation-sites", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["browser"]
languages: ["JavaScript"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "Foundation Sites is in maintenance; evaluate actively developed alternatives before committing new projects to it."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "6.9.0"
  lts: null
  tracked_majors:
    - major: '5'
      status: unknown
      released_at: "2015-04-30"
    - major: '6'
      status: current
      released_at: "2015-11-19"
fit:
  use_when:
    - {statement: "You maintain an existing Foundation Sites project and need its grid, Sass settings, and jQuery plugin behaviour preserved.", evidence_ids: ["ev-002"]}
    - {statement: "You need a mobile-first HTML/CSS/JS framework with documented responsive navigation, reveal, and accessibility patterns.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You are starting a new project and can use an actively developed CSS framework or component library instead.", evidence_ids: ["ev-002"]}
    - {statement: "Your stack is React-first and you would fight Foundation's jQuery plugins for every component.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Foundation's mature grid and plugins speed legacy work, but maintenance-mode status increases long-term upgrade risk.", evidence_ids: ["ev-002"]}
    - {statement: "The Sass-based theming and jQuery plugin model differ sharply from modern utility CSS and component libraries.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:bootstrap", relation: "alternative_to", status: "conditional", conditions: "Bootstrap is a directly competitive CSS/JS framework; Foundation leans more on Sass customisation and mobile-first patterns.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:tailwindcss", relation: "alternative_to", status: "conditional", conditions: "Tailwind builds utility-first styles in markup; Foundation ships prebuilt components and JavaScript plugins.", evidence_ids: ["ev-002"]}
  - target_id: "tech:sass"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Foundation Sites documentation states Foundation is written in Sass."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Foundation's JavaScript plugins attach handlers to the DOM; keep foundation-sites and jQuery patched and validate dynamic content."
evidence:
  - {id: "ev-001", claim: "Foundation Sites is distributed under the MIT License in the zurb/foundation-sites repository on GitHub.", source_url: "https://github.com/zurb/foundation-sites/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Foundation Sites documentation describes the grid, components, JavaScript plugins, and Sass customisation.", source_url: "https://get.foundation/sites/docs", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official foundation/yeti release v6.9.0 confirms version 6.9.0 exists as a published GitHub release; foundation/yeti is the canonical repository reached from zurb/foundation-sites.", source_url: "https://github.com/foundation/yeti/releases/tag/v6.9.0", source_tier: "tier1_official_primary", version_scope: "6.9.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official foundation/yeti releases page publishes the 6.x release history used for tracked majors; foundation/yeti is the canonical repository reached from zurb/foundation-sites."
    source_url: "https://github.com/foundation/yeti/releases"
    source_tier: "tier1_official_primary"
    version_scope: "6.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Foundation Sites Sass documentation states Foundation is written in Sass, which allows the codebase to be customizable and flexible."
    source_url: "https://get.foundation/sites/docs/sass.html"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official Foundation Sites releases."
  - "The maintenance release cadence and support horizon for Foundation Sites were not pinned in this revision."
spec:
  package_ecosystem: "npm"
  package_name: "foundation-sites"
  install_command: "npm install foundation-sites"
  module_formats: ["esm", "cjs"]
---

# Foundation Sites

## Overview
Foundation Sites is ZURB's responsive front-end framework. It provides a mobile-first grid, typography, buttons, navigation, forms, and JavaScript plugins such as Reveal, Off-canvas, and Orbit, customised through Sass variables and settings.

## When to use
- Maintaining or extending existing Foundation Sites applications and their Sass/plugin behaviour.
- Content and marketing sites that want a complete prebuilt framework rather than utility classes.

## When to avoid
- New projects that can adopt an actively developed framework such as Bootstrap or Tailwind CSS.
- React-first applications where component libraries integrate more naturally than jQuery plugins.

## Installation and setup
```bash
npm install foundation-sites
```

## Configuration and usage
Use the XY grid classes in markup after loading Foundation CSS and JS:

```html
<div class="grid-x grid-margin-x">
  <div class="cell small-12 medium-6">Left</div>
  <div class="cell small-12 medium-6">Right</div>
</div>
```

Initialise JavaScript plugins after the DOM is ready, following the official documentation for your version.

## Limitations and trade-offs
- Maintenance-mode status means new features and fixes arrive slowly compared with Bootstrap or Tailwind.
- Sass theming requires a Sass build pipeline, and jQuery is a runtime dependency for plugins.
- Migrating away later means replacing grid classes, plugins, and settings across templates.

## Security and trust
- Keep foundation-sites and jQuery patched; plugins manipulate the DOM and can amplify XSS if content is unsanitised.
- Never inject untrusted HTML into Foundation components without escaping or sanitising first.
- License claims are evidenced by ev-001 and product claims by ev-002.

## Version notes
- Foundation Sites 6 is the long-lived major line; Sass settings and plugin APIs are stable but ageing.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Foundation Sites is distributed under the MIT License in the zurb/foundation-sites repository on GitHub. | https://github.com/zurb/foundation-sites/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Foundation Sites documentation describes the grid, components, JavaScript plugins, and Sass customisation. | https://get.foundation/sites/docs | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Foundation Sites releases. The maintenance release cadence and support horizon for Foundation Sites were not pinned in this revision.
