---
schema_version: "2.0.0"
id: "tech:spectre"
record_revision: 2
kind: "library"
name: "Spectre.css"
aliases: ["Spectre"]
summary: "Lightweight CSS-only framework providing typography, flexbox layout, components, and utilities for responsive interfaces without bundled JavaScript."
primary_category: "application-engineering"
subcategory: "ui-styling"
tags: ["open-source", "css", "frontend", "components"]
maintainer: {name: "Yan Zhu (Spectre.css contributors)", type: "community", url: "https://github.com/picturepan2/spectre"}
external_ids: {npm_package: "spectre.css", purl: "pkg:npm/spectre.css", github_repo: "picturepan2/spectre"}
links: {official_site: "https://picturepan2.github.io/spectre/", documentation: "https://picturepan2.github.io/spectre/getting-started.html", repository: "https://github.com/picturepan2/spectre", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source CSS framework."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["browser"]
languages: ["CSS"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "Spectre.css is in maintenance-era maturity with infrequent releases; verify current activity before adopting for new long-lived products."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.5.9"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2016-04-08"
fit:
  use_when:
    - {statement: "You need a small CSS-only component and layout set for server-rendered or template-driven pages without a JS framework opinion.", evidence_ids: ["ev-002"]}
    - {statement: "Your pages want semantic Spectre classes for typography, grid, forms, buttons, and cards from a lightweight stylesheet.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need React, Vue, or other framework component APIs, headless primitives, or JS-driven interactive components.", evidence_ids: ["ev-002"]}
    - {statement: "You are starting a large design system needing active releases, theme tooling, and a broad maintainer ecosystem.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Spectre.css is tiny and CSS-only, traded against maintenance-era release cadence and no bundled JavaScript components.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:bulma", relation: "alternative_to", status: "conditional", conditions: "Bulma is a CSS-only Flexbox component framework; Spectre.css is a lighter CSS-only alternative with a smaller component set.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:bootstrap", relation: "alternative_to", status: "conditional", conditions: "Bootstrap ships CSS plus optional JavaScript components; Spectre.css is CSS-only and ships no JavaScript.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:purecss", relation: "alternative_to", status: "conditional", conditions: "Spectre.css and Pure.css are lightweight CSS frameworks, with Spectre providing pure CSS components and utilities.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Spectre.css is build-time CSS with no runtime code: most risk is stale or typosquatted packages, so pin spectre.css exactly and audit the CSS build pipeline."
evidence:
  - {id: "ev-001", claim: "Spectre.css is distributed under the MIT License in the picturepan2/spectre repository on GitHub.", source_url: "https://github.com/picturepan2/spectre", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Spectre.css documentation describes a lightweight, responsive, modern CSS framework with typography, flexbox layout, pure CSS components, and utilities.", source_url: "https://picturepan2.github.io/spectre/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"Official picturepan2/spectre release v0.5.9 confirms latest stable version 0.5.9.","source_url":"https://github.com/picturepan2/spectre/releases/tag/v0.5.9","source_tier":"tier1_official_primary","version_scope":"0.5.9","observed_at":"2026-12-15"}
  - id: ev-004
    claim: 'Official picturepan2/spectre releases page publishes the 0.x release history used for tracked majors.'
    source_url: https://github.com/picturepan2/spectre/releases
    source_tier: tier1_official_primary
    version_scope: 0.x
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable spectre.css patch version was not verified in this revision; check official Spectre.css releases."
  - "Current release cadence and maintainer activity level were not pinned beyond the maintenance-era status."
spec:
  package_ecosystem: "npm"
  package_name: "spectre.css"
  install_command: "npm install spectre.css"
  module_formats: ["css"]
  typescript_types: "none"
---

# Spectre.css

## Overview
Spectre.css is a lightweight, responsive CSS framework.
It provides basic styles for typography and elements.
It adds a flexbox-based responsive layout system.
Pure CSS components and utilities follow a consistent design language.
Spectre.css ships no JavaScript of its own.

## When to use
- Server-rendered or template-driven pages wanting ready CSS components.
- Small marketing, docs, or dashboard pages with a minimal stylesheet.
- Teams preferring semantic classes over utility-only markup.
- See the fit evidence IDs in the frontmatter for the documented basis.

## When to avoid
- Framework component APIs in React, Vue, or similar toolkits.
- Interactive widgets that need bundled JavaScript behaviour.
- Large design systems needing active, frequent framework releases.
- Utility-first styling pipelines built around Tailwind classes.

## Installation and setup
Install the npm package, or link the built stylesheet directly:

```bash
npm install spectre.css
```

```html
<link rel="stylesheet" href="https://unpkg.com/spectre.css/dist/spectre.min.css" />
```

## Configuration and usage
Use Spectre layout and component classes in markup:

```html
<div class="container">
  <div class="columns">
    <div class="column col-6 col-xs-12">
      <button class="btn btn-primary">Save</button>
    </div>
  </div>
</div>
```

Import only the Spectre parts your build needs when bundling Sass sources.

## Limitations and trade-offs
- Maintenance-era cadence; do not assume frequent new releases.
- No JavaScript components for modals, dropdowns, or other behaviour.
- Component coverage is smaller than Bootstrap or Bulma ecosystems.
- Custom theming means editing variables or overriding classes yourself.

## Security and trust
- Spectre.css is static CSS; risk sits in package and CDN supply chain.
- Pin `spectre.css` exactly and prefer self-hosted built CSS in production.
- Review any third-party Spectre themes or add-ons before use.
- License claims are evidenced by ev-001; product claims by ev-002.

## Version notes
- Spectre.css versions semantically with infrequent minor releases.
- Pin the stylesheet version used by your templates and snapshots.
- Exact latest-stable versions are not pinned where unverified; see Unknowns.
- Check the changelog before moving layout class majors.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Spectre.css is MIT-licensed in picturepan2/spectre. | https://github.com/picturepan2/spectre | 2026-12-11 |
| `ev-002` | Spectre.css is a lightweight responsive CSS framework. | https://picturepan2.github.io/spectre/ | 2026-12-11 |

**Unknowns:** Exact latest stable spectre.css patch version was not verified in this revision; check official Spectre.css releases. Current release cadence and maintainer activity level were not pinned beyond the maintenance-era status.
