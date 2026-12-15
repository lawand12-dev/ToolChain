---
schema_version: "2.0.0"
id: "tech:uikit"
record_revision: 2
kind: "library"
name: "UIkit"
aliases: []
summary: "Lightweight modular front-end framework from YOOtheme providing HTML and JavaScript components for responsive websites and web interfaces."
primary_category: "application-engineering"
subcategory: "ui-styling"
tags: ["open-source", "css", "frontend", "components", "accessibility"]
maintainer: {name: "YOOtheme", type: "company", url: "https://yootheme.com"}
external_ids: {context7_id: "/uikit/uikit", npm_package: "uikit", purl: "pkg:npm/uikit", github_repo: "uikit/uikit"}
links: {official_site: "https://getuikit.com", documentation: "https://getuikit.com/docs/", repository: "https://github.com/uikit/uikit", changelog: null, pricing: null, security_advisories: null}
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
languages: ["JavaScript", "CSS", "HTML"]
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
  latest_stable: "3.25.33"
  lts: null
  tracked_majors:
    - major: '2'
      status: unknown
      released_at: "2015-03-31"
    - major: '3'
      status: current
      released_at: "2019-01-14"
fit:
  use_when:
    - {statement: "You build responsive pages and want data-attribute-driven UIkit components without adopting a component framework.", evidence_ids: ["ev-002"]}
    - {statement: "You need modal, slideshow, filter, and notification components styled consistently across server-rendered pages.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your stack is React-first and you want unstyled headless primitives with a component API.", evidence_ids: ["ev-002"]}
    - {statement: "Your design system is built on Tailwind utilities or bespoke tokens that UIkit styles would fight.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "UIkit gives polished components with plain HTML/JS attributes, traded against its opinionated class and theme system.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:bootstrap", relation: "alternative_to", status: "conditional", conditions: "Bootstrap provides a large CSS and JavaScript component set; UIkit provides modular components driven by uk- attributes.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:tailwindcss", relation: "alternative_to", status: "conditional", conditions: "Tailwind composes low-level utilities in markup; UIkit provides ready-made styled components and behaviours.", evidence_ids: ["ev-002"]}
  - target_id: "tech:bulma"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are open-source CSS frameworks; UIkit provides ready-made components and JavaScript behaviours, while Bulma provides a Flexbox-based CSS framework."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "UIkit JavaScript runs in the browser: initialise it only on trusted markup, keep the uikit package patched, and avoid unsafe HTML injection options."
evidence:
  - {id: "ev-001", claim: "UIkit is distributed under the MIT License in the uikit/uikit repository.", source_url: "https://github.com/uikit/uikit", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official UIkit documentation covers installation, layout, components, JavaScript options, and theming.", source_url: "https://getuikit.com/docs/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official uikit/uikit release tag v3.25.33 confirms latest stable version 3.25.33.", source_url: "https://github.com/uikit/uikit/releases/tag/v3.25.33", source_tier: "tier1_official_primary", version_scope: "3.25.33", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official uikit/uikit releases page publishes the 3.x release history used for tracked majors."
    source_url: "https://github.com/uikit/uikit/releases"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Bulma site describes Bulma as a free, open source, and modern CSS framework based on Flexbox."
    source_url: "https://bulma.io/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official UIkit releases."
  - "UIkit major-version migration specifics were not pinned in this revision."
spec:
  package_ecosystem: "npm"
  package_name: "uikit"
  install_command: "npm install uikit"
  module_formats: ["esm", "cjs"]
  typescript_types: "definitely_typed"
---

# UIkit

## Overview
UIkit is a lightweight, modular front-end framework developed by YOOtheme. Components such as buttons, cards, navigation, modals, slideshows, and filters are declared with uk- attributes in HTML and configured through JavaScript options.

It suits responsive websites and web interfaces built with any templating stack, without requiring a JavaScript component framework.

## When to use
- You build responsive pages and want data-attribute-driven UIkit components without adopting a component framework.
- You need modal, slideshow, filter, and notification components styled consistently across server-rendered pages.

## When to avoid
- Your stack is React-first and you want unstyled headless primitives with a component API.
- Your design system is built on Tailwind utilities or bespoke tokens that UIkit styles would fight.

## Installation and setup
```bash
npm install uikit
```

## Configuration and usage
Include UIkit CSS and JS, then drive components with uk- attributes:

```html
<link rel="stylesheet" href="node_modules/uikit/dist/css/uikit.min.css" />
<script src="node_modules/uikit/dist/js/uikit.min.js"></script>
<button class="uk-button uk-button-primary" uk-toggle="target: #modal">Open</button>
<div id="modal" uk-modal><div class="uk-modal-dialog"><p>Hello UIkit</p></div></div>
```

## Limitations and trade-offs
- Opinionated component styles can fight a bespoke brand system built on custom tokens.
- Attribute-driven components are harder to type-check than component-framework APIs.
- Major versions change classes and JavaScript options; theme overrides need migration review.

## Security and trust
- UIkit JavaScript runs in the browser: initialise it only on trusted markup, keep the uikit package patched, and avoid unsafe HTML injection options.
- Treat template content rendered into UIkit components as untrusted HTML and escape user data.
- License claims are evidenced by ev-001 and product claims are evidenced by ev-002.

## Version notes
- UIkit versions semantically on the 3.x line; pin a minor because component classes and options shift between majors.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | UIkit is distributed under the MIT License in the uikit/uikit repository. | https://github.com/uikit/uikit | 2026-12-11 |
| `ev-002` | Official UIkit documentation covers installation, layout, components, JavaScript options, and theming. | https://getuikit.com/docs/ | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official UIkit releases. UIkit major-version migration specifics were not pinned in this revision.
