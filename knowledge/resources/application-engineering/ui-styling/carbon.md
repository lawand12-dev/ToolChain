---
schema_version: "2.0.0"
id: "tech:carbon"
record_revision: 1
kind: "library"
name: "Carbon Design System"
aliases: ["Carbon"]
summary: "IBM open-source design system providing React and web components, design tokens, icons, and accessibility guidance for enterprise product interfaces."
primary_category: "application-engineering"
subcategory: "ui-styling"
tags: ["open-source", "typescript", "javascript", "react", "frontend", "components", "accessibility", "css"]
maintainer: {name: "Carbon Design System contributors", type: "community", url: "https://carbondesignsystem.com"}
external_ids: {npm_package: "@carbon/react", purl: "pkg:npm/%40carbon/react", github_repo: "carbon-design-system/carbon"}
links: {official_site: "https://carbondesignsystem.com", documentation: "https://react.carbondesignsystem.com", repository: "https://github.com/carbon-design-system/carbon", changelog: null, pricing: null, security_advisories: null}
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
languages: ["JavaScript", "TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.122.1"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2021-07-30'
    - major: '1'
      status: current
      released_at: '2022-03-31'
    - major: '2'
      status: unknown
      released_at: '2026-09-29'
fit:
  use_when:
    - {statement: "Your product is React-based and should follow IBM Carbon patterns, tokens, and components.", evidence_ids: ["ev-002"]}
    - {statement: "You need accessible enterprise components such as data tables, forms, and notifications with consistent theming.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your design language is Material Design, Ant Design, or a bespoke brand system Carbon would fight.", evidence_ids: ["ev-002"]}
    - {statement: "You need headless unstyled primitives and intend to supply every visual token yourself.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Carbon speeds enterprise React delivery with governed components, traded against IBM visual conventions and bundle weight.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:react", relation: "requires", status: "verified", conditions: "Carbon React components are React components consumed in React applications.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:mui", relation: "alternative_to", status: "conditional", conditions: "MUI implements Google Material Design in React; Carbon implements IBM's design language and tokens.", evidence_ids: ["ev-002"]}
  - target_id: tech:classnames
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:flatpickr
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:motion
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Carbon components render in the browser: sanitize user HTML passed to notification or table slots and keep @carbon/react patched via npm audit."
evidence:
  - {id: "ev-001", claim: "Carbon is distributed under the MIT License in the carbon-design-system/carbon repository on GitHub.", source_url: "https://github.com/carbon-design-system/carbon/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Carbon documentation covers React and web components, design tokens, icons, theming, and accessibility guidance.", source_url: "https://carbondesignsystem.com", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"npm registry confirms @carbon/react latest stable version 1.122.1 (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/@carbon%2freact","source_tier":"tier2_registry_advisory","version_scope":"1.122.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:carbon: versions.tracked_majors (source: https://registry.npmjs.org/%40carbon%2Freact).'
    source_url: https://registry.npmjs.org/%40carbon%2Freact
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:classnames for tech:carbon: npm registry dependencies of @carbon/react@1.122.1: 2.5.1 (source: https://registry.npmjs.org/%40carbon%2Freact).'
    source_url: https://registry.npmjs.org/%40carbon%2Freact
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:flatpickr for tech:carbon: npm registry dependencies of @carbon/react@1.122.1: 4.6.13 (source: https://registry.npmjs.org/%40carbon%2Freact).'
    source_url: https://registry.npmjs.org/%40carbon%2Freact
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:motion for tech:carbon: npm registry dependencies of @carbon/react@1.122.1: ^14.0.0 (source: https://registry.npmjs.org/%40carbon%2Freact).'
    source_url: https://registry.npmjs.org/%40carbon%2Freact
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/%40carbon%2Freact). npm time: major 0 last published 2022-03-25; major 2 first published 2026-09-29; zero publishes since'
    source_url: https://registry.npmjs.org/%40carbon%2Freact
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check official Carbon releases."
  - "Carbon for Salesforce and other platform-specific variants were not pinned here."
spec:
  package_ecosystem: "npm"
  package_name: "@carbon/react"
  install_command: "npm install @carbon/react"
  module_formats: ["esm"]
  typescript_types: "bundled"
  runtime_requirements: "React application"
---

# Carbon Design System

## Overview
Carbon is IBM's open-source design system for product interfaces. It provides React components such as @carbon/react, web components, design tokens, icons, illustrations, and patterns with accessibility baked into component APIs and guidance.

Teams adopt Carbon to get a governed enterprise visual language and component set instead of assembling primitives and tokens themselves.

## When to use
- React enterprise products that should look and behave like IBM Carbon.
- Design-and-engineering teams wanting shared tokens, icons, and accessible components.

## When to avoid
- Products committed to Material Design or a custom brand system unlike Carbon.
- Headless-primitive architectures that need unstyled components only.

## Installation and setup
```bash
npm install @carbon/react
```

## Configuration and usage
Render a Carbon button with the shared stylesheet imported once:

```tsx
import { Button } from "@carbon/react";
import "@carbon/styles/css/styles.css";

export const SaveButton = () => <Button>Save</Button>;
```

## Limitations and trade-offs
- Carbon visual conventions are opinionated and may clash with a non-IBM brand.
- Component and token majors require migration review when upgrading.
- Full Carbon styles add weight to small pages unless imports are scoped.

## Security and trust
- Sanitize any user HTML rendered through Carbon slots or notifications.
- Keep @carbon/react and @carbon/styles versions pinned together and patched.
- License claims are evidenced by ev-001 and product claims by ev-002.

## Version notes
- Carbon versions React components and styles semantically; align component and style majors when upgrading.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Carbon is distributed under the MIT License in the carbon-design-system/carbon repository on GitHub. | https://github.com/carbon-design-system/carbon/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Carbon documentation covers React and web components, design tokens, icons, theming, and accessibility guidance. | https://carbondesignsystem.com | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check official Carbon releases. Carbon for Salesforce and other platform-specific variants were not pinned here.
