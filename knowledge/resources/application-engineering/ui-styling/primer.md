---
schema_version: "2.0.0"
id: "tech:primer"
record_revision: 2
kind: "library"
name: "Primer (GitHub)"
aliases: ["Primer CSS", "Primer Design System"]
summary: "GitHub's open-source design system providing CSS primitives, components, and design tokens for building GitHub-style interfaces."
primary_category: "application-engineering"
subcategory: "ui-styling"
tags: ["open-source", "css", "frontend", "components", "accessibility", "git"]
maintainer: {name: "GitHub Primer team", type: "company", url: "https://primer.style"}
external_ids: {npm_package: "@primer/css", purl: "pkg:npm/%40primer/css", github_repo: "primer/css"}
links: {official_site: "https://primer.style", documentation: "https://primer.style/css", repository: "https://github.com/primer/css", changelog: null, pricing: null, security_advisories: null}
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
  latest_stable: "22.3.4"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: '2019-02-06'
    - major: '12'
      status: eol
      released_at: '2019-02-19'
      snapshot_path: "knowledge/versions/tech-primer/12.md"
      migration_url: "https://registry.npmjs.org/%40primer%2Fcss"
    - major: '13'
      status: eol
      released_at: '2019-09-13'
      snapshot_path: "knowledge/versions/tech-primer/13.md"
      migration_url: "https://registry.npmjs.org/%40primer%2Fcss"
    - major: '14'
      status: eol
      released_at: '2019-12-04'
      snapshot_path: "knowledge/versions/tech-primer/14.md"
      migration_url: "https://registry.npmjs.org/%40primer%2Fcss"
    - major: '15'
      status: eol
      released_at: '2020-07-03'
      snapshot_path: "knowledge/versions/tech-primer/15.md"
      migration_url: "https://registry.npmjs.org/%40primer%2Fcss"
    - major: '16'
      status: eol
      released_at: '2021-03-25'
      snapshot_path: "knowledge/versions/tech-primer/16.md"
      migration_url: "https://registry.npmjs.org/%40primer%2Fcss"
    - major: '17'
      status: eol
      released_at: '2021-05-12'
      snapshot_path: "knowledge/versions/tech-primer/17.md"
      migration_url: "https://registry.npmjs.org/%40primer%2Fcss"
    - major: '18'
      status: eol
      released_at: '2021-10-08'
      snapshot_path: "knowledge/versions/tech-primer/18.md"
      migration_url: "https://registry.npmjs.org/%40primer%2Fcss"
    - major: '19'
      status: eol
      released_at: '2021-11-19'
      snapshot_path: "knowledge/versions/tech-primer/19.md"
      migration_url: "https://registry.npmjs.org/%40primer%2Fcss"
    - major: '20'
      status: eol
      released_at: '2022-04-29'
      snapshot_path: "knowledge/versions/tech-primer/20.md"
      migration_url: "https://registry.npmjs.org/%40primer%2Fcss"
    - major: '21'
      status: unknown
      released_at: '2023-03-31'
    - major: '22'
      status: current
      released_at: '2025-05-29'
fit:
  use_when:
    - {statement: "You want GitHub's own design language, components, and tokens for documentation or developer-facing products.", evidence_ids: ["ev-002"]}
    - {statement: "You build interfaces that should look and behave consistently with GitHub Primer primitives.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a framework-specific React component library rather than Primer CSS primitives (Primer React is separate).", evidence_ids: ["ev-002"]}
    - {statement: "Your product has a bespoke brand design system unrelated to GitHub's look and feel.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Primer CSS gives proven GitHub patterns and tokens, but its visual language is opinionated and packages (@primer/css, @primer/react) evolve separately.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:react", relation: "works_with", status: "conditional", conditions: "Primer React components are the React implementation of the Primer design system alongside this CSS package.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:bootstrap", relation: "alternative_to", status: "conditional", conditions: "Bootstrap is a general CSS framework; Primer CSS implements GitHub's specific design system.", evidence_ids: ["ev-002"]}
  - target_id: "tech:mui"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Primer and MUI both provide React component libraries and design systems; Primer implements the GitHub design system."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Primer CSS is build-time styling; keep @primer/* packages and the CSS pipeline patched and audit overrides of accessibility utilities."
evidence:
  - {id: "ev-001", claim: "Primer CSS is distributed under the MIT License in the primer/css repository on GitHub.", source_url: "https://github.com/primer/css/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Primer site presents Primer as GitHub's design system with CSS and React component packages and design tokens.", source_url: "https://primer.style", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official primer/css release v22.3.4 confirms latest stable version 22.3.4 of Primer CSS.", source_url: "https://github.com/primer/css/releases/tag/v22.3.4", source_tier: "tier1_official_primary", version_scope: "22.3.4", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official primer/css releases page publishes the Primer CSS release history used for tracked majors."
    source_url: "https://github.com/primer/css/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official primer/css releases page lists versioned Primer CSS releases."
    source_url: "https://github.com/primer/css/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official MUI site presents MUI as a React component library."
    source_url: "https://mui.com/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official Primer releases."
  - "Which Primer packages your stack needs (@primer/css vs @primer/react) was not pinned in this revision."
spec:
  package_ecosystem: "npm"
  package_name: "@primer/css"
  install_command: "npm install @primer/css"
  module_formats: ["esm", "cjs"]
  typescript_types: "none"
---

# Primer (GitHub)

## Overview
Primer is GitHub's design system. This record covers Primer CSS, the CSS implementation providing primitives, components such as buttons, alerts, and labels, and design tokens for color, spacing, and typography, so products can match GitHub's interface conventions.

## When to use
- Developer tools, docs, and dashboards that want GitHub's proven visual and interaction patterns.
- Teams adopting Primer tokens/components as their base design system.

## When to avoid
- Products needing a distinct brand look unrelated to GitHub, or a JS component API in this CSS record.
- Apps that require headless unstyled primitives instead of Primer's styled components.

## Installation and setup
Install the Primer CSS package from npm:
```bash
npm install @primer/css
```

## Configuration and usage
Import Primer CSS and use its component classes:
```html
<link rel="stylesheet" href="primer.css" />
<button class="btn btn-primary" type="button">Save</button>
<span class="Label Label--success">Active</span>
```

## Limitations and trade-offs
- Primer's GitHub look is opinionated; heavy theming can fight the token system.
- CSS and React Primer packages version separately; pin the combination you use.
- Some patterns assume GitHub product conventions (labels, avatars, octicons).

## Security and trust
- Primer CSS is build-time styling; keep @primer/* packages and the CSS pipeline patched and audit overrides of accessibility utilities.
- Keep @primer/css patched and do not override focus/contrast utilities in ways that break accessibility.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official site).

## Version notes
- Primer CSS versions semantically; @primer/* packages release independently, so pin exact versions in lockfiles.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Primer CSS is distributed under the MIT License in the primer/css repository on GitHub. | https://github.com/primer/css/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Primer site presents Primer as GitHub's design system with CSS and React component packages and design tokens. | https://primer.style | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Primer releases. Which Primer packages your stack needs (@primer/css vs @primer/react) was not pinned in this revision.
