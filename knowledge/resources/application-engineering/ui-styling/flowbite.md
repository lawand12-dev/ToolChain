---
schema_version: "2.0.0"
id: "tech:flowbite"
record_revision: 1
kind: "library"
name: "Flowbite"
aliases: []
summary: "Open-source Tailwind CSS component library providing accessible interactive UI components, dark-mode support, and JavaScript behaviours for dropdowns, modals, and navigation."
primary_category: "application-engineering"
subcategory: "ui-styling"
tags: ["open-source", "css", "tailwindcss", "frontend", "components", "accessibility", "javascript"]
maintainer: {name: "Flowbite contributors", type: "community", url: "https://flowbite.com"}
external_ids: {npm_package: "flowbite", purl: "pkg:npm/flowbite", github_repo: "themesberg/flowbite"}
links: {official_site: "https://flowbite.com", documentation: "https://flowbite.com/docs/getting-started/introduction/", repository: "https://github.com/themesberg/flowbite", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source component library; paid templates and Figma kits are separate products."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["browser"]
languages: ["JavaScript", "TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Flowbite core components are open source; templates, blocks, and Figma kits are paid extras."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "5.0.0"
  lts: null
  tracked_majors:
    - major: '1'
      status: eol
      released_at: '2022-02-02'
    - major: '2'
      status: unknown
      released_at: '2023-10-26'
    - major: '3'
      status: unknown
      released_at: '2025-01-23'
    - major: '4'
      status: unknown
      released_at: '2025-11-12'
    - major: '5'
      status: current
      released_at: '2026-12-05'
fit:
  use_when:
    - {statement: "You build with Tailwind CSS and want ready interactive components with data-attribute behaviours.", evidence_ids: ["ev-002"]}
    - {statement: "Your pages need dropdowns, modals, navbars, and dark mode without writing each widget from scratch.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You do not use Tailwind CSS; Flowbite components assume its utility classes.", evidence_ids: ["ev-002"]}
    - {statement: "You need a React/Vue component API rather than HTML plus Flowbite JS behaviours.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Flowbite gives polished Tailwind components quickly, traded against generated class markup and JS behaviour wiring in HTML.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:tailwindcss", relation: "works_with", status: "verified", conditions: "Flowbite components are styled with Tailwind CSS utility classes.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:bootstrap", relation: "alternative_to", status: "conditional", conditions: "Bootstrap ships its own CSS system; Flowbite builds on Tailwind CSS utilities.", evidence_ids: ["ev-002"]}
  - target_id: tech:postcss
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["browser_dom_access"]
  trust_notes: "Flowbite runs in the browser: keep user-generated HTML sanitized before inserting it into components, and pin the flowbite package version."
evidence:
  - {id: "ev-001", claim: "The themesberg/flowbite repository distributes Flowbite under the MIT License.", source_url: "https://github.com/themesberg/flowbite", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Flowbite documentation covers Tailwind CSS components, dark mode, and JavaScript behaviours.", source_url: "https://flowbite.com/docs/getting-started/introduction/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"npm registry confirms flowbite latest stable version 5.0.0 (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/flowbite","source_tier":"tier2_registry_advisory","version_scope":"5.0.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:flowbite: versions.tracked_majors (source: https://registry.npmjs.org/flowbite).'
    source_url: https://registry.npmjs.org/flowbite
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:postcss for tech:flowbite: npm registry dependencies of flowbite@5.0.0: ^8.5.1 (source: https://registry.npmjs.org/flowbite).'
    source_url: https://registry.npmjs.org/flowbite
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/flowbite). npm time: major 1 last published 2023-08-01; major 3 first published 2024-11-23; zero publishes since'
    source_url: https://registry.npmjs.org/flowbite
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable Flowbite version was not verified in this revision; check official Flowbite releases."
  - "Exact latest stable flowbite version was not verified in this revision; check the Flowbite releases."
spec:
  package_ecosystem: "npm"
  package_name: "flowbite"
  install_command: "npm install flowbite"
  module_formats: ["esm"]
  runtime_requirements: "Browser with Tailwind CSS configured; Flowbite JS wires data-attribute behaviours"
  typescript_types: null
  zero_dependencies: false
---
# Flowbite
## Overview
Flowbite is a Tailwind CSS component library.
Components ship as HTML markup with utility classes.
JavaScript behaviours wire dropdowns, modals, and tabs.
Dark-mode variants are built into the component set.
Paid templates and Figma kits sit on top of the open core.
## When to use
- You build with Tailwind CSS and want ready interactive components with data-attribute behaviours.
- Your pages need dropdowns, modals, navbars, and dark mode without writing each widget from scratch.
- See the fit evidence IDs in the frontmatter for the documented basis.
## When to avoid
- You do not use Tailwind CSS; Flowbite components assume its utility classes.
- You need a React/Vue component API rather than HTML plus Flowbite JS behaviours.
## Installation and setup
Install Flowbite alongside Tailwind CSS:
```bash
npm install flowbite
```
## Configuration and usage
Toggle a dropdown with Flowbite's data attributes:
```html
<button id="menuBtn" data-dropdown-toggle="menu" class="bg-blue-600 text-white px-4 py-2 rounded">Menu</button>
<div id="menu" class="hidden z-10 bg-white rounded shadow w-44">
  <ul class="py-2 text-sm text-gray-700"><li><a href="#" class="block px-4 py-2">Profile</a></li></ul>
</div>
<script type="module">import "flowbite";</script>
```
Re-run Flowbite initialisation after dynamically adding components.
## Limitations and trade-offs
- Markup carries many Tailwind classes that must be maintained.
- Framework wrappers are community-maintained separately.
- Paid templates are not covered by the MIT core licence.
- Dynamic content needs re-initialisation of behaviours.
## Security and trust
- Flowbite runs in the browser: keep user-generated HTML sanitized before inserting it into components, and pin the flowbite package version.
- License and pricing claims are evidenced by ev-001; product claims by ev-002.
## Version notes
- Pin flowbite with your Tailwind CSS major version.
- Framework adapters publish separately; pin them with core.
- Exact latest-stable versions are not pinned where unverified; see Unknowns.
## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | The themesberg/flowbite repository distributes Flowbite under the MIT License. | https://github.com/themesberg/flowbite | 2026-12-11 |
| `ev-002` | Official Flowbite documentation covers Tailwind CSS components, dark mode, and JavaScript behaviours. | https://flowbite.com/docs/getting-started/introduction/ | 2026-12-11 |
**Unknowns:** Exact latest stable Flowbite version was not verified in this revision; check official Flowbite releases. Exact latest stable flowbite version was not verified in this revision; check the Flowbite releases.
