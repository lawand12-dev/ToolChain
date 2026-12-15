---
schema_version: "2.0.0"
id: "tech:govuk-frontend"
record_revision: 2
kind: "library"
name: "GOV.UK Frontend"
aliases: ["GOV.UK Design System Frontend"]
summary: "UK government frontend toolkit providing tested GOV.UK styles, components, Nunjucks templates, and JavaScript APIs for building consistent public services."
primary_category: "application-engineering"
subcategory: "ui-styling"
tags: ["open-source", "javascript", "css", "frontend", "components", "accessibility", "ssr"]
maintainer: {name: "GOV.UK Design System team", type: "community", url: "https://frontend.design-system.service.gov.uk"}
external_ids: {npm_package: "govuk-frontend", purl: "pkg:npm/govuk-frontend", github_repo: "alphagov/govuk-frontend"}
links: {official_site: "https://frontend.design-system.service.gov.uk", documentation: "https://design-system.service.gov.uk", repository: "https://github.com/alphagov/govuk-frontend", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project; GOV.UK documentation content carries its own Crown copyright terms."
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
  latest_stable: "6.6.0"
  lts: null
  tracked_majors: [{"major": "6", "status": "current", "released_at": "2026-02-09"}]
fit:
  use_when:
    - {statement: "You are building a UK public-sector service that must follow the GOV.UK Design System styles and components.", evidence_ids: ["ev-002"]}
    - {statement: "You want tested form patterns, error summaries, and page templates for server-rendered government services.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your service is not a UK government service or must not look like GOV.UK.", evidence_ids: ["ev-002"]}
    - {statement: "You need a React component library rather than HTML, CSS, Nunjucks, and vanilla JavaScript.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "GOV.UK Frontend gives proven accessible patterns for public services, traded against a deliberately distinctive government look.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:bootstrap", relation: "alternative_to", status: "conditional", conditions: "Bootstrap is a generic CSS and JavaScript framework; GOV.UK Frontend implements the mandated UK government design system.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:uswds", relation: "alternative_to", status: "conditional", conditions: "USWDS is the United States federal design system; GOV.UK Frontend serves UK government services with different patterns and language.", evidence_ids: ["ev-002"]}
  - target_id: "tech:npm"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "GOV.UK Frontend is installed via npm (npm install govuk-frontend@6.6.0 per release notes) or copied precompiled assets."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "GOV.UK Frontend is client CSS and JavaScript: escape user content in service pages, keep govuk-frontend patched, and follow GOV.UK content and accessibility guidance."
evidence:
  - {id: "ev-001", claim: "GOV.UK Frontend codebase is released under the MIT License in the alphagov/govuk-frontend repository on GitHub.", source_url: "https://github.com/alphagov/govuk-frontend", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official GOV.UK Frontend documentation covers installing the package, Nunjucks macros, components, Sass, and the JavaScript API.", source_url: "https://frontend.design-system.service.gov.uk", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official alphagov/govuk-frontend release v6.6.0 publishes version 6.6.0.", source_url: "https://github.com/alphagov/govuk-frontend/releases/tag/v6.6.0", source_tier: "tier1_official_primary", version_scope: "6.6.0", observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official alphagov/govuk-frontend releases page publishes the 6.x release history used for tracked majors.", source_url: "https://github.com/alphagov/govuk-frontend/releases", source_tier: "tier1_official_primary", version_scope: "6.x", observed_at: "2026-12-15"}
  - {id: "ev-005", claim: "Official GOV.UK Frontend README lists using the Node.js package manager (npm) as a recommended way to start using GOV.UK Frontend in an app.", source_url: "https://github.com/alphagov/govuk-frontend/blob/main/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check official GOV.UK Frontend releases."
  - "GOV.UK Frontend major-version upgrade specifics were not pinned in this revision."
spec:
  package_ecosystem: "npm"
  package_name: "govuk-frontend"
  install_command: "npm install govuk-frontend"
  module_formats: ["esm"]
  typescript_types: "none"
---

# GOV.UK Frontend

## Overview
GOV.UK Frontend contains the styles, components, and JavaScript needed to build user interfaces for UK government platforms and services. It provides Nunjucks macros for components such as the button, character count, error summary, and notification banner, plus Sass and a small JavaScript API.

It implements the GOV.UK Design System so services research-tested patterns instead of inventing government pages locally.

## When to use
- UK government services that must use GOV.UK styles, spelling, and form patterns.
- Server-rendered services using Nunjucks templates and tested components.

## When to avoid
- Commercial products or non-UK services that must not carry GOV.UK branding.
- React applications that want JSX components rather than template macros.

## Installation and setup
```bash
npm install govuk-frontend
```

## Configuration and usage
Render a GOV.UK button through the Nunjucks macro:

```html
{% from "govuk/components/button/macro.njk" import govukButton %}
{{ govukButton({ text: "Save and continue" }) }}
```

## Limitations and trade-offs
- GOV.UK look, language, and patterns are intentionally specific to government services.
- Nunjucks-first integration needs server-template plumbing in non-Nunjucks stacks.
- Major releases refresh brand styling and components, requiring visual regression checks.

## Security and trust
- Escape user content in templates and follow GOV.UK form validation and error guidance.
- Keep govuk-frontend patched and pin its version with your service templates.
- License claims are evidenced by ev-001 and product claims are evidenced by ev-002.

## Version notes
- GOV.UK Frontend versions semantically with brand and component updates in majors; review upgrade guidance.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | GOV.UK Frontend codebase is released under the MIT License in the alphagov/govuk-frontend repository on GitHub. | https://github.com/alphagov/govuk-frontend | 2026-12-11 |
| `ev-002` | Official GOV.UK Frontend documentation covers installing the package, Nunjucks macros, components, Sass, and the JavaScript API. | https://frontend.design-system.service.gov.uk | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check official GOV.UK Frontend releases. GOV.UK Frontend major-version upgrade specifics were not pinned in this revision.
