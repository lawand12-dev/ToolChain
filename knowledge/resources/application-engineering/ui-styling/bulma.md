---
schema_version: "2.0.0"
id: "tech:bulma"
record_revision: 2
kind: "library"
name: "Bulma"
aliases: []
summary: "Modern CSS framework based on Flexbox providing ready-to-use responsive components with no JavaScript required."
primary_category: "application-engineering"
subcategory: "ui-styling"
tags: ["open-source", "css", "frontend", "components", "accessibility"]
maintainer: {name: "Jeremy Thomas", type: "individual", url: "https://bulma.io"}
external_ids: {context7_id: "/jgthms/bulma", npm_package: "bulma", purl: "pkg:npm/bulma", github_repo: "jgthms/bulma"}
links: {official_site: "https://bulma.io", documentation: "https://bulma.io/documentation/", repository: "https://github.com/jgthms/bulma", changelog: null, pricing: null, security_advisories: null}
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
languages: ["CSS", "HTML"]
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
  latest_stable: "1.0.4"
  tracked_majors: [{"major": "1", "status": "current", "released_at": "2024-03-21"}]
  lts: null
fit:
  use_when:
    - {statement: "You build responsive server-rendered or framework pages and want a clean CSS component set with no JS included.", evidence_ids: ["ev-002"]}
    - {statement: "You prefer class-based components (buttons, cards, navbars, forms) over utility-only styling.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need headless accessible primitives or a React component API rather than static CSS classes.", evidence_ids: ["ev-002"]}
    - {statement: "Your design system is built on Tailwind utilities or a bespoke token pipeline Bulma would fight.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Bulma is CSS-only and framework-agnostic, but its opinionated class names and Sass/CSS variables must coexist with your own design tokens.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:bootstrap", relation: "alternative_to", status: "conditional", conditions: "Bootstrap ships CSS plus optional JavaScript components; Bulma is CSS-only with no JavaScript required.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:tailwindcss", relation: "alternative_to", status: "conditional", conditions: "Tailwind composes utilities in markup; Bulma provides semantic component classes out of the box.", evidence_ids: ["ev-002"]}
  - target_id: "tech:sass"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Bulma sites can be customized with Sass variables through the documented Sass customization path."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Bulma is build-time CSS; most risk is stale Sass/build tooling, so keep the CSS pipeline and bulma package patched."
evidence:
  - {id: "ev-001", claim: "Bulma is distributed under the MIT License in the jgthms/bulma repository on GitHub.", source_url: "https://github.com/jgthms/bulma/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Bulma documentation covers installation, CSS variables and themes, layout, elements, components, and utilities.", source_url: "https://bulma.io/documentation/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official jgthms/bulma release 1.0.4 publishes Bulma version 1.0.4.", source_url: "https://github.com/jgthms/bulma/releases/tag/1.0.4", source_tier: "tier1_official_primary", version_scope: "1.0.4", observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official jgthms/bulma releases page publishes the Bulma release history used for tracked majors.", source_url: "https://github.com/jgthms/bulma/releases", source_tier: "tier1_official_primary", version_scope: "1.x", observed_at: "2026-12-15"}
  - {id: "ev-005", claim: "Official jgthms/bulma releases page lists Bulma releases with their publication dates.", source_url: "https://github.com/jgthms/bulma/releases", source_tier: "tier1_official_primary", version_scope: "1.x", observed_at: "2026-12-15"}
  - {id: "ev-006", claim: "Official Bulma customization documentation includes customizing Bulma with Sass variables.", source_url: "https://bulma.io/documentation/customize/", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official Bulma releases."
  - "Bulma 1.x variable and theme migration specifics were not pinned in this revision."
spec:
  package_ecosystem: "npm"
  package_name: "bulma"
  install_command: "npm install bulma"
  module_formats: ["esm"]
  typescript_types: "none"
---

# Bulma

## Overview
Bulma is a free, open-source, modern CSS framework based on Flexbox. It provides ready-to-use frontend components such as buttons, cards, navbars, forms, and columns that combine into responsive interfaces, with no JavaScript included so it integrates into any stack.

## When to use
- Responsive marketing, docs, and app pages wanting opinionated components without JS opinions.
- Server-rendered or template-driven sites where utility soup hurts readability.

## When to avoid
- Headless-primitive architectures needing unstyled components and custom ARIA wiring.
- Strict utility-only design systems (Tailwind) or JS-component libraries.

## Installation and setup
Install Bulma from npm and import the stylesheet:
```bash
npm install bulma
```

## Configuration and usage
Import Bulma in your entry stylesheet, then use component classes in markup:
```css
@import "bulma/css/bulma.css";
/* markup: <button class="button is-primary">Save</button> */
```

## Limitations and trade-offs
- Opinionated component styles can fight a bespoke brand system built on custom tokens.
- CSS-only means interactive widgets (modals, dropdowns) need your own JavaScript.
- Major versions change CSS variables and classes; theme overrides need migration review.

## Security and trust
- Bulma is build-time CSS; most risk is stale Sass/build tooling, so keep the CSS pipeline and bulma package patched.
- Keep build-time Sass/PostCSS tooling patched; Bulma itself ships CSS, not runtime code.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Bulma versions semantically on the 1.x line; pin a minor because variables and component classes shift between majors.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Bulma is distributed under the MIT License in the jgthms/bulma repository on GitHub. | https://github.com/jgthms/bulma/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Bulma documentation covers installation, CSS variables and themes, layout, elements, components, and utilities. | https://bulma.io/documentation/ | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Bulma releases. Bulma 1.x variable and theme migration specifics were not pinned in this revision.
