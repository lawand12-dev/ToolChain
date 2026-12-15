---
schema_version: "2.0.0"
id: "tech:bootstrap"
record_revision: 2
kind: "library"
name: "Bootstrap"
aliases: ["Bootstrap CSS"]
summary: "Popular HTML, CSS, and JavaScript toolkit providing a responsive grid, prebuilt components, and utilities for getting consistent layouts quickly."
primary_category: "application-engineering"
subcategory: "ui-styling"
tags: ["open-source", "css", "javascript", "components", "frontend"]
maintainer:
  name: "Bootstrap Team"
  type: "community"
  url: "https://getbootstrap.com"
external_ids:
  npm_package: "bootstrap"
  purl: "pkg:npm/bootstrap"
  github_repo: "twbs/bootstrap"
  context7_id: "/twbs/bootstrap"
links:
  official_site: "https://getbootstrap.com"
  documentation: "https://getbootstrap.com/docs/5.3/getting-started/introduction/"
  repository: "https://github.com/twbs/bootstrap"
  changelog: null
  pricing: null
  security_advisories: null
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
languages: ["CSS", "JavaScript", "SCSS"]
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
  latest_stable: "5.3.9"
  tracked_majors: [{"major": "5", "status": "current", "released_at": "2021-05-05"}]
  lts: null
fit:
  use_when:
    - {statement: "You need a reliable responsive grid and common components fast in server-rendered or multi-framework pages.", evidence_ids: ["ev-002"]}
    - {statement: "Your team wants predictable, widely known utility classes and components without a build-heavy design system.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You require a distinctive brand identity that Bootstrap defaults would make every site resemble.", evidence_ids: ["ev-002"]}
    - {statement: "You prefer utility-first styling with Tailwind or headless primitives you fully control.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Bootstrap speeds layouts but ships more CSS than utility-only approaches for small custom designs.", evidence_ids: ["ev-002"]}
    - {statement: "Defaults are recognizable across the web, making visual differentiation a deliberate override effort.", evidence_ids: ["ev-002"]}
relationships:
  - {"target_id": "tech:tailwindcss", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Bootstrap provides a responsive grid and prebuilt components as a component toolkit, whereas Tailwind CSS is the utility-first alternative for building custom layouts.", "status": "verified", "evidence_ids": ["ev-004"]}
  - target_id: "tech:webpack"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The official Bootstrap Webpack guide bundles Bootstrap CSS and JavaScript with Webpack."
    status: "verified"
    evidence_ids: ["ev-007"]
  - target_id: "tech:foundation-sites"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Bootstrap and Foundation are both responsive front-end frameworks with grids and components; Bootstrap ships its own CSS and JS toolkit while Foundation emphasises a customisable grid, Sass mixins, and plugins."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-008"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Bootstrap JavaScript plugins require sanitization when injecting tooltips or popovers with user HTML; use the sanitize options."
evidence:
  - {id: "ev-001", claim: "Bootstrap is distributed under the MIT License in the twbs/bootstrap repository on GitHub.", source_url: "https://github.com/twbs/bootstrap/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official documentation for Bootstrap describes its purpose, installation, and core APIs at the official site.", source_url: "https://getbootstrap.com/docs/5.3/getting-started/introduction/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official twbs/bootstrap release v5.3.9 publishes Bootstrap version 5.3.9.", source_url: "https://github.com/twbs/bootstrap/releases/tag/v5.3.9", source_tier: "tier1_official_primary", version_scope: "5.3.9", observed_at: "2026-12-15"}
  - {"id": "ev-004", "claim": "alternative_to tie to tech:tailwindcss documented: Bootstrap provides a responsive grid and prebuilt components as a component toolkit, whereas Tailwind CSS is the utility-first alternative for building custom layouts.", "source_url": "https://getbootstrap.com/docs/5.3/getting-started/introduction/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-005", claim: "Official twbs/bootstrap releases page publishes the Bootstrap release history used for tracked majors.", source_url: "https://github.com/twbs/bootstrap/releases", source_tier: "tier1_official_primary", version_scope: "5.x", observed_at: "2026-12-15"}
  - {id: "ev-006", claim: "Official twbs/bootstrap releases page lists Bootstrap releases with their publication dates.", source_url: "https://github.com/twbs/bootstrap/releases", source_tier: "tier1_official_primary", version_scope: "5.x", observed_at: "2026-12-15"}
  - {id: "ev-007", claim: "Official Bootstrap Webpack guide describes including and bundling Bootstrap CSS and JavaScript using Webpack.", source_url: "https://getbootstrap.com/docs/5.3/getting-started/webpack/", source_tier: "tier1_official_primary", version_scope: "5.3", observed_at: "2026-12-15"}
  - {id: "ev-008", claim: "Official Foundation for Sites repository describes Foundation as a responsive front-end framework with a customizable grid and JavaScript plugins.", source_url: "https://raw.githubusercontent.com/foundation/foundation-sites/master/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
unknowns:
  - "Latest stable exact patch version was not pinned in this record: Exact latest stable patch version at review time."
spec:
  package_ecosystem: "npm"
  package_name: "bootstrap"
  install_command: "npm install bootstrap"
  module_formats: ["esm", "cjs"]
---

# Bootstrap

## Overview
Bootstrap is a frontend toolkit with a responsive grid, prebuilt components such as navbars, cards, modals, and forms, plus utility classes. It works with plain HTML/JS or through framework wrappers and Sass customization.

## When to use
- You need a reliable responsive grid and common components fast in server-rendered or multi-framework pages.
- Your team wants predictable, widely known utility classes and components without a build-heavy design system.
- See the fit evidence IDs in the frontmatter for the documented basis of these conditions.

## When to avoid
- You require a distinctive brand identity that Bootstrap defaults would make every site resemble.
- You prefer utility-first styling with Tailwind or headless primitives you fully control.

## Installation and setup
```bash
npm install bootstrap
```

## Configuration and usage
```tsx
import "bootstrap/dist/css/bootstrap.min.css";

export function SaveButton() {
  return <button className="btn btn-primary">Save</button>;
}
```

## Limitations and trade-offs
- Bootstrap speeds layouts but ships more CSS than utility-only approaches for small custom designs.
- Defaults are recognizable across the web, making visual differentiation a deliberate override effort.
- Much of the default stylesheet ships even when a page uses a small subset of components.
- Its visual defaults are widely recognized, so differentiation needs intentional theming.

## Security and trust
- Bootstrap JavaScript plugins require sanitization when injecting tooltips or popovers with user HTML; use the sanitize options.
- Include Bootstrap via npm or SRI-protected CDN files and keep versions patched.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- The stable 5.3 documentation line is the current broadly deployed series; the exact latest patch was not pinned in this record.
- Exact latest-stable patch versions are not pinned in this record where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | MIT license in official repository | twbs/bootstrap LICENSE | 2026-12-11 |
| `ev-002` | Official documentation and core API description | https://getbootstrap.com/docs/5.3/getting-started/introduction/ | 2026-12-11 |

**Unknowns:** Latest stable exact patch version was not pinned in this record: Exact latest stable patch version at review time.
