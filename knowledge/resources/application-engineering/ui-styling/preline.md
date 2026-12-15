---
schema_version: "2.0.0"
id: "tech:preline"
record_revision: 2
kind: "library"
name: "Preline UI"
aliases: []
summary: "Open-source Tailwind CSS UI component and template library with JavaScript interactions, dark mode, and framework integrations for React, Vue, and Angular projects."
primary_category: "application-engineering"
subcategory: "ui-styling"
tags: ["open-source", "css", "tailwindcss", "frontend", "components", "accessibility", "javascript"]
maintainer: {name: "Preline contributors", type: "community", url: "https://preline.co"}
external_ids: {npm_package: "preline", purl: "pkg:npm/preline", github_repo: "htmlstreamofficial/preline"}
links: {official_site: "https://preline.co", documentation: "https://preline.co/docs", repository: "https://github.com/htmlstreamofficial/preline", changelog: null, pricing: "https://preline.co/pricing", security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "MIT-licensed open-source core components; Pro blocks, templates, and plugins are paid under a separate licence."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Open Source
      price_usd_month: 0
      summary: Free access for unlimited projects and developers; no account required.
    - name: Pro
      price_usd_month: null
      summary: $249 one-time purchase with lifetime access; unlimited projects for one developer, including 780+ blocks, 21 premium templates with 207 pages, and 100 animated icons.
    - name: Team
      price_usd_month: null
      summary: $459 one-time purchase with lifetime access; unlimited projects for up to 15 developers, including 780+ blocks, 21 premium templates with 207 pages, and 100 animated icons.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing; lifetime access for one project and unlimited developers, with redistribution subject to custom license terms; includes Preline MCP with Enterprise deployment.
platforms: ["browser"]
languages: ["JavaScript", "TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Preline core is open source under MIT; Pro products use the Preline UI Fair Use licence."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "5.1.0"
  lts: null
  tracked_majors:
    - major: '1'
      status: eol
      released_at: '2022-05-17'
    - major: '2'
      status: unknown
      released_at: '2023-11-06'
    - major: '3'
      status: unknown
      released_at: '2025-03-04'
    - major: '4'
      status: unknown
      released_at: '2026-01-28'
    - major: '5'
      status: current
      released_at: '2026-08-21'
fit:
  use_when:
    - {statement: "You build with Tailwind CSS and want Preline components with hs-* JavaScript behaviours.", evidence_ids: ["ev-002"]}
    - {statement: "Your app needs accordions, selects, overlays, or data tables assembled from Preline blocks.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You do not use Tailwind CSS; Preline markup assumes its utilities.", evidence_ids: ["ev-002"]}
    - {statement: "You rely on Pro blocks but cannot accept the Fair Use licence terms for them.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Preline provides a large Tailwind component set with framework guides, traded against HTML behaviour wiring and a paid Pro tier.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:tailwindcss", relation: "works_with", status: "verified", conditions: "Preline components are styled with Tailwind CSS utility classes.", evidence_ids: ["ev-002"]}
  - target_id: tech:culori
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: "tech:daisyui"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both provide components built on Tailwind CSS; Preline ships interactive JavaScript components while daisyUI is a class-based Tailwind styling library."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["browser_dom_access"]
  trust_notes: "Preline runs in the browser: sanitize user HTML before injection, pin the preline package, and keep Pro assets under their licence terms."
evidence:
  - {id: "ev-001", claim: "The htmlstreamofficial/preline repository distributes Preline core under the MIT License.", source_url: "https://github.com/htmlstreamofficial/preline", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official Preline site presents a free Tailwind CSS component library with Pro blocks, templates, and framework guides.", source_url: "https://preline.co", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official htmlstreamofficial/preline release v5.1.0 confirms latest stable version 5.1.0.", source_url: "https://github.com/htmlstreamofficial/preline/releases/tag/v5.1.0", source_tier: "tier1_official_primary", version_scope: "5.1.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official htmlstreamofficial/preline releases page publishes the 5.x release history used for tracked majors."
    source_url: "https://github.com/htmlstreamofficial/preline/releases"
    source_tier: "tier1_official_primary"
    version_scope: "5.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official htmlstreamofficial/preline LICENSE file states Preline UI is released under dual MIT and Preline UI Fair Use License terms."
    source_url: "https://raw.githubusercontent.com/htmlstreamofficial/preline/HEAD/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: context draft applied to tech:preline: pricing.tiers (source: https://preline.co/pricing/).'
    source_url: https://preline.co/pricing/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
  - id: "ev-007"
    claim: "Official htmlstreamofficial/preline releases page lists versioned Preline releases."
    source_url: "https://github.com/htmlstreamofficial/preline/releases"
    source_tier: "tier1_official_primary"
    version_scope: "5.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable Preline UI version was not verified in this revision; check official Preline UI releases."
  - "Exact Preline Pro pricing and Fair Use licence limits were not verified in this revision."
spec:
  package_ecosystem: "npm"
  package_name: "preline"
  install_command: "npm install preline"
  module_formats: ["esm"]
  runtime_requirements: "Browser with Tailwind CSS configured; Preline JS initialises hs-* components"
  typescript_types: "bundled"
  zero_dependencies: false
---
# Preline UI
## Overview
Preline UI is a Tailwind CSS component library.
Components use `hs-*` data attributes for JavaScript behaviours.
The library covers accordions, selects, overlays, and tables.
Open-source core components sit under an MIT licence.
Pro blocks and templates use a separate Fair Use licence.
## When to use
- You build with Tailwind CSS and want Preline components with hs-* JavaScript behaviours.
- Your app needs accordions, selects, overlays, or data tables assembled from Preline blocks.
- See the fit evidence IDs in the frontmatter for the documented basis.
## When to avoid
- You do not use Tailwind CSS; Preline markup assumes its utilities.
- You rely on Pro blocks but cannot accept the Fair Use licence terms for them.
## Installation and setup
Install Preline alongside Tailwind CSS:
```bash
npm install preline
```
## Configuration and usage
An accordion controlled by Preline's data attributes:
```html
<div class="hs-accordion-group">
  <div class="hs-accordion" id="hs-accordion-1">
    <button class="hs-accordion-toggle flex justify-between w-full py-3">Section 1</button>
    <div class="hs-accordion-content hidden"><p>Panel content</p></div>
  </div>
</div>
```
Initialise Preline once on page load; re-initialise after dynamic DOM changes.
## Limitations and trade-offs
- Behaviour wiring lives in HTML attributes across many components.
- Pro content is not MIT-licensed; check Fair Use terms before shipping.
- Framework wrappers publish separately from the core package.
- Dynamic content must be re-initialised after render.
## Security and trust
- Preline runs in the browser: sanitize user HTML before injection, pin the preline package, and keep Pro assets under their licence terms.
- License and pricing claims are evidenced by ev-001; product claims by ev-002.
## Version notes
- Pin preline with your Tailwind CSS major version.
- Pin framework wrappers with the core package version.
- Exact latest-stable versions are not pinned where unverified; see Unknowns.
## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | The htmlstreamofficial/preline repository distributes Preline core under the MIT License. | https://github.com/htmlstreamofficial/preline | 2026-12-11 |
| `ev-002` | The official Preline site presents a free Tailwind CSS component library with Pro blocks, templates, and framework guides. | https://preline.co | 2026-12-11 |
**Unknowns:** Exact latest stable Preline UI version was not verified in this revision; check official Preline UI releases. Exact Preline Pro pricing and Fair Use licence limits were not verified in this revision.
