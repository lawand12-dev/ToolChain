---
schema_version: "2.0.0"
id: "tech:uswds"
record_revision: 2
kind: "library"
name: "USWDS"
aliases: ["U.S. Web Design System"]
summary: "United States federal design system providing accessible HTML, CSS, and JavaScript components, design tokens, and implementation guidance for government websites."
primary_category: "application-engineering"
subcategory: "ui-styling"
tags: ["open-source", "javascript", "css", "frontend", "components", "accessibility"]
maintainer: {name: "USWDS team", type: "community", url: "https://designsystem.digital.gov"}
external_ids: {context7_id: "/uswds/uswds", npm_package: "uswds", purl: "pkg:npm/uswds", github_repo: "uswds/uswds"}
links: {official_site: "https://designsystem.digital.gov", documentation: "https://designsystem.digital.gov/documentation/", repository: "https://github.com/uswds/uswds", changelog: null, pricing: null, security_advisories: null}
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
languages: ["HTML", "CSS", "JavaScript"]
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
  latest_stable: "2.14.0"
  lts: null
  tracked_majors: [{"major": "2", "status": "current", "released_at": "2019-04-04"}]
fit:
  use_when:
    - {statement: "You are building a US federal website or application that should follow USWDS components, tokens, and accessibility guidance.", evidence_ids: ["ev-002"]}
    - {statement: "You want framework-agnostic HTML, CSS, and JavaScript components for a government service.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your product is not a US government service or must not look like one.", evidence_ids: ["ev-002"]}
    - {statement: "You require a React-only component API rather than markup, Sass/CSS, and vanilla JavaScript.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "USWDS supplies tested federal patterns and tokens, traded against a recognisably governmental visual language.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:govuk-frontend", relation: "alternative_to", status: "conditional", conditions: "GOV.UK Frontend serves UK government services; USWDS serves United States federal websites and applications.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:bootstrap", relation: "alternative_to", status: "conditional", conditions: "Bootstrap is a generic framework; USWDS adds federal design tokens, content guidance, and accessibility patterns.", evidence_ids: ["ev-002"]}
  - target_id: "tech:tailwindcss"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both style web interfaces; USWDS provides federal design-system components and tokens, while Tailwind composes low-level utility classes in markup."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "USWDS is frontend CSS and JavaScript: escape user content in pages, initialise components as documented, and keep the uswds package patched."
evidence:
  - {id: "ev-001", claim: "USWDS is distributed under the MIT License in the uswds/uswds repository on GitHub.", source_url: "https://github.com/uswds/uswds/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official USWDS documentation covers components, design tokens, utilities, settings, and implementation guidance for the design system.", source_url: "https://designsystem.digital.gov/documentation/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official uswds/uswds release tag v2.14.0 confirms latest stable version 2.14.0.", source_url: "https://github.com/uswds/uswds/releases/tag/v2.14.0", source_tier: "tier1_official_primary", version_scope: "2.14.0", observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official uswds/uswds releases page publishes the 2.x release history used for tracked majors.", source_url: "https://github.com/uswds/uswds/releases", source_tier: "tier1_official_primary", version_scope: "2.x", observed_at: "2026-12-15"}
  - {id: "ev-005", claim: "Official Tailwind CSS site describes Tailwind as a utility-first CSS framework packed with classes that can be composed in markup.", source_url: "https://tailwindcss.com/", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check official USWDS releases."
  - "USWDS 3.x migration specifics were not pinned in this revision."
spec:
  package_ecosystem: "npm"
  package_name: "uswds"
  install_command: "npm install uswds"
  module_formats: ["esm"]
---

# USWDS

## Overview
USWDS is the United States Web Design System for federal websites and applications. It provides accessible components, design tokens, utilities, and UX guidance as HTML, CSS/Sass, and JavaScript that can be used from any server-rendered or bundled stack.

Agencies adopt it to share consistent, tested patterns rather than designing each federal service in isolation.

## When to use
- US federal websites and digital services that must follow USWDS standards.
- Teams wanting accessible components and tokens without a framework-specific library.

## When to avoid
- Non-government products that should not carry US federal branding.
- React-only stacks that prefer JSX components over stylesheet and markup integration.

## Installation and setup
```bash
npm install uswds
```

## Configuration and usage
Import the compiled USWDS stylesheet in a bundled entry:

```css
@import "uswds/dist/css/uswds.min.css";
/* markup: <button class="usa-button">Save</button> */
```

## Limitations and trade-offs
- Federal look and content guidance are purpose-built for US government services.
- Framework-agnostic markup means interactive behaviours need USWDS JavaScript initialisation.
- Major versions change tokens and component markup, requiring regression review.

## Security and trust
- Escape user content in server templates feeding USWDS components.
- Keep uswds patched and initialise only documented component scripts.
- License claims are evidenced by ev-001 and product claims are evidenced by ev-002.

## Version notes
- USWDS versions semantically on major lines such as 3.x; pin a version and review token and component changes.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | USWDS is distributed under the MIT License in the uswds/uswds repository on GitHub. | https://github.com/uswds/uswds/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official USWDS documentation covers components, design tokens, utilities, settings, and implementation guidance for the design system. | https://designsystem.digital.gov/documentation/ | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check official USWDS releases. USWDS 3.x migration specifics were not pinned in this revision.
