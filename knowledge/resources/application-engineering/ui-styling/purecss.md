---
schema_version: "2.0.0"
id: "tech:purecss"
record_revision: 2
kind: "library"
name: "Pure CSS"
aliases: ["Pure", "Pure.css"]
summary: "Yahoo-originated CSS library of small responsive modules for grids, forms, tables, menus, and buttons that can be used stand-alone or combined."
primary_category: "application-engineering"
subcategory: "ui-styling"
tags: ["open-source", "css", "frontend", "components", "accessibility"]
maintainer: {name: "Pure CSS contributors", type: "community", url: "https://purecss.io"}
external_ids: {npm_package: "purecss", purl: "pkg:npm/purecss", github_repo: "pure-css/pure"}
links: {official_site: "https://purecss.io", documentation: "https://purecss.io/start/", repository: "https://github.com/pure-css/pure", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "BSD-3-Clause"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "BSD-3-Clause licensed open-source project."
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
  latest_stable: "3.1.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2014-08-12'
    - major: '1'
      status: eol
      released_at: '2017-06-05'
      snapshot_path: "knowledge/versions/tech-purecss/1.md"
      migration_url: "https://registry.npmjs.org/purecss"
    - major: '2'
      status: unknown
      released_at: '2020-05-05'
    - major: '3'
      status: current
      released_at: '2022-10-26'
fit:
  use_when:
    - {statement: "You want small, optional CSS modules for grids, forms, and buttons without a JavaScript component framework.", evidence_ids: ["ev-002"]}
    - {statement: "You are styling server-rendered pages and prefer minimal, class-based responsive layouts.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need interactive components such as modals, tabs, and dropdowns with behaviour included.", evidence_ids: ["ev-002"]}
    - {statement: "Your design system is utility-first (Tailwind) or React-component based rather than plain CSS classes.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Pure is tiny and framework-agnostic, traded against hand-wiring every interactive widget yourself.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:bootstrap", relation: "alternative_to", status: "conditional", conditions: "Bootstrap ships CSS plus JavaScript components; Pure provides only small CSS modules with no required JavaScript.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:bulma", relation: "alternative_to", status: "conditional", conditions: "Bulma provides a larger Flexbox component set; Pure provides smaller stand-alone modules you opt into.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:tailwindcss", relation: "alternative_to", conditions: "Pure provides small composable CSS modules while Tailwind CSS generates utility classes from the classes used in markup.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Pure ships build-time CSS: most risk is stale npm, Sass, or bundler tooling, so keep the purecss package and your CSS pipeline patched."
evidence:
  - {id: "ev-001", claim: "Pure CSS is distributed under the BSD 3-Clause License in the pure-css/pure repository.", source_url: "https://github.com/pure-css/pure", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official Pure CSS site introduces its modules for base, grids, forms, buttons, tables, menus, and customization.", source_url: "https://purecss.io", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official pure-css/pure release v3.1.0 confirms Pure CSS version 3.1.0.", "source_url": "https://github.com/pure-css/pure/releases/tag/v3.1.0", "source_tier": "tier1_official_primary", "version_scope": "3.1.0", "observed_at": "2026-12-15"}
  - id: "ev-004"
    claim: "Official pure-css/pure releases page publishes the 3.x release history used for tracked majors."
    source_url: "https://github.com/pure-css/pure/releases"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official pure-css/pure releases page lists versioned Pure CSS releases."
    source_url: "https://github.com/pure-css/pure/releases"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official Pure CSS releases."
  - "Current release cadence of the pure-css/pure repository was not pinned in this revision."
spec:
  package_ecosystem: "npm"
  package_name: "purecss"
  install_command: "npm install purecss"
  module_formats: ["css"]
  typescript_types: "none"
---

# Pure CSS

## Overview
Pure CSS is a set of small, responsive CSS modules originally from Yahoo. Base normalises defaults, while grids, forms, buttons, tables, menus, and rollup files can be included individually or together.

It is intentionally minimal: no JavaScript is required, so Pure fits any server-rendered or framework-templated stack that wants lightweight styling.

## When to use
- You want small, optional CSS modules for grids, forms, and buttons without a JavaScript component framework.
- You are styling server-rendered pages and prefer minimal, class-based responsive layouts.

## When to avoid
- You need interactive components such as modals, tabs, and dropdowns with behaviour included.
- Your design system is utility-first (Tailwind) or React-component based rather than plain CSS classes.

## Installation and setup
```bash
npm install purecss
```

## Configuration and usage
Import the rollup stylesheet and apply Pure module classes in markup:

```css
@import "purecss/build/pure-min.css";
/* markup: <button class="pure-button pure-button-primary">Save</button>
   layout: <form class="pure-form">...</form> */
```

## Limitations and trade-offs
- CSS-only means interactive widgets need your own JavaScript and accessibility wiring.
- The module set is deliberately small, so rich components must come from elsewhere.
- Releases are infrequent; check compatibility with modern bundlers before adopting in a new stack.

## Security and trust
- Pure ships build-time CSS: most risk is stale npm, Sass, or bundler tooling, so keep the purecss package and your CSS pipeline patched.
- Keep build-time CSS tooling patched; Pure itself ships stylesheets, not runtime code.
- License claims are evidenced by ev-001 and product claims are evidenced by ev-002.

## Version notes
- Pure versions its stylesheet releases semantically; pin the npm package because module class names and grids shift between majors.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Pure CSS is distributed under the BSD 3-Clause License in the pure-css/pure repository. | https://github.com/pure-css/pure | 2026-12-11 |
| `ev-002` | The official Pure CSS site introduces its modules for base, grids, forms, buttons, tables, menus, and customization. | https://purecss.io | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Pure CSS releases. Current release cadence of the pure-css/pure repository was not pinned in this revision.
