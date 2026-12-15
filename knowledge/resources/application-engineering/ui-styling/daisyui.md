---
schema_version: "2.0.0"
id: "tech:daisyui"
record_revision: 2
kind: "library"
name: "daisyUI"
aliases: ["daisyUI"]
summary: "Tailwind CSS plugin component library providing ready-made semantic classes like btn and card so markup stays readable without hand-writing utility soup."
primary_category: "application-engineering"
subcategory: "ui-styling"
tags: ["open-source", "css", "tailwindcss", "frontend", "components", "accessibility"]
maintainer: {name: "daisyUI contributors", type: "community", url: "https://daisyui.com"}
external_ids: {npm_package: "daisyui", purl: "pkg:npm/daisyui", github_repo: "saadeghi/daisyui"}
links: {official_site: "https://daisyui.com", documentation: "https://daisyui.com/docs/install/", repository: "https://github.com/saadeghi/daisyui", changelog: null, pricing: null, security_advisories: null}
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
  latest_stable: "5.8.3"
  lts: null
  tracked_majors: [{"major": "5", "status": "current", "released_at": "2025-02-28"}]
fit:
  use_when:
    - {statement: "You already use Tailwind CSS and want opinionated component classes to shorten markup in templates.", evidence_ids: ["ev-002"]}
    - {statement: "You prototype or ship content/admin UIs faster with themes instead of designing every component from utilities.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need headless accessible primitives with full ARIA control rather than styled semantic classes.", evidence_ids: ["ev-002"]}
    - {statement: "Your design system forbids opinionated component styling and requires utility-only composition.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "daisyUI trades Tailwind purity for speed: semantic classes read well but layer a plugin theme system over utilities.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:tailwindcss", relation: "requires", status: "verified", conditions: "daisyUI is a Tailwind CSS plugin and needs Tailwind configured in the project.", evidence_ids: ["ev-002"]}
  - target_id: "tech:postcss"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "daisyUI documents a PostCSS setup installing PostCSS, Tailwind CSS, and daisyUI and building CSS with postcss-cli."
    status: "verified"
    evidence_ids: ["ev-005"]
  - target_id: "tech:react"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "daisyUI documents a React project setup installing Tailwind CSS and daisyUI in a Vite React project."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "daisyUI is build-time CSS; most risk is stale Tailwind/PostCSS tooling, so keep the CSS pipeline patched."
evidence:
  - {id: "ev-001", claim: "daisyUI is distributed under the MIT License in the saadeghi/daisyui repository on GitHub.", source_url: "https://github.com/saadeghi/daisyui/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official daisyUI documentation covers installation as a Tailwind plugin, themes, and component classes.", source_url: "https://daisyui.com/docs/install/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official saadeghi/daisyui release v5.8.3 confirms latest stable version 5.8.3.", source_url: "https://github.com/saadeghi/daisyui/releases/tag/v5.8.3", source_tier: "tier1_official_primary", version_scope: "5.8.3", observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official saadeghi/daisyui releases page publishes daisyUI releases used for tracked majors.", source_url: "https://github.com/saadeghi/daisyui/releases", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-005", claim: "Official daisyUI PostCSS install documentation describes installing and building Tailwind CSS and daisyUI with PostCSS (postcss-cli).", source_url: "https://daisyui.com/docs/install/postcss/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-15"}
  - {id: "ev-006", claim: "Official daisyUI React install documentation describes installing Tailwind CSS and daisyUI in a React project.", source_url: "https://daisyui.com/docs/install/react/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-15"}
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official daisyUI releases."
  - "Compatibility pinning between daisyUI majors and Tailwind majors was not verified in this revision."
spec:
  package_ecosystem: "npm"
  package_name: "daisyui"
  install_command: "npm install -D daisyui@latest"
  module_formats: ["esm", "cjs"]
  typescript_types: "none"
---

# daisyUI

## Overview
daisyUI is a Tailwind CSS plugin that adds semantic component classes and themes on top of utility CSS. Instead of repeating long utility strings, markup uses classes such as `btn`, `card`, and `input` while Tailwind still generates the underlying styles.

## When to use
- Tailwind projects that want component-level classes and built-in themes.
- Fast prototypes and admin/content UIs where utility soup hurts readability.

## When to avoid
- Headless-primitive architectures that require unstyled components with custom ARIA wiring.
- Strict utility-only design systems.

## Installation and setup
Install daisyUI as a Tailwind plugin:

```bash
npm install -D daisyui@latest
```

## Configuration and usage
Semantic classes in markup:

```html
<button class="btn btn-primary">Save</button>
<div class="card bg-base-200 shadow">
  <div class="card-body">Hello</div>
</div>
```

## Limitations and trade-offs
- daisyUI trades Tailwind purity for speed: semantic classes read well but layer a plugin theme system over utilities.
- Opinionated component styles can fight a bespoke brand system.
- Major versions track Tailwind majors; upgrade both together.

## Security and trust
- daisyUI is build-time CSS; most risk is stale Tailwind/PostCSS tooling, so keep the CSS pipeline patched.
- Keep Tailwind, PostCSS, and daisyui patched; the plugin itself ships CSS, not runtime code.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- daisyUI majors align with Tailwind majors; check the upgrade guide before jumping versions.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | daisyUI is distributed under the MIT License in the saadeghi/daisyui repository on GitHub. | https://github.com/saadeghi/daisyui/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official daisyUI documentation covers installation as a Tailwind plugin, themes, and component classes. | https://daisyui.com/docs/install/ | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official daisyUI releases. Compatibility pinning between daisyUI majors and Tailwind majors was not verified in this revision.
