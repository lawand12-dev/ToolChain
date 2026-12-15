---
schema_version: "2.0.0"
id: "tech:evergreen"
record_revision: 2
kind: "library"
name: "Evergreen UI"
aliases: ["Evergreen"]
summary: "Segment's React UI component library providing accessible buttons, forms, tables, dialogs, and theming primitives for product interfaces."
primary_category: "application-engineering"
subcategory: "ui-styling"
tags: ["open-source", "react", "javascript", "typescript", "components", "accessibility", "frontend"]
maintainer: {name: "Segment", type: "company", url: "https://evergreen.segment.com"}
external_ids: {npm_package: "evergreen-ui", purl: "pkg:npm/evergreen-ui", github_repo: "segmentio/evergreen"}
links: {official_site: "https://evergreen.segment.com", documentation: "https://evergreen.segment.com/introduction/getting-started", repository: "https://github.com/segmentio/evergreen", changelog: null, pricing: null, security_advisories: null}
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
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "7.1.9"
  lts: null
  tracked_majors:
    - major: '1'
      status: eol
      released_at: '2018-02-06'
    - major: '2'
      status: eol
      released_at: '2018-02-20'
      snapshot_path: "knowledge/versions/tech-evergreen/2.md"
      migration_url: "https://registry.npmjs.org/evergreen-ui"
    - major: '3'
      status: eol
      released_at: '2018-03-28'
      snapshot_path: "knowledge/versions/tech-evergreen/3.md"
      migration_url: "https://registry.npmjs.org/evergreen-ui"
    - major: '4'
      status: eol
      released_at: '2018-10-16'
      snapshot_path: "knowledge/versions/tech-evergreen/4.md"
      migration_url: "https://registry.npmjs.org/evergreen-ui"
    - major: '5'
      status: eol
      released_at: '2020-08-03'
      snapshot_path: "knowledge/versions/tech-evergreen/5.md"
      migration_url: "https://registry.npmjs.org/evergreen-ui"
    - major: '6'
      status: unknown
      released_at: '2021-05-12'
    - major: '7'
      status: current
      released_at: '2023-01-17'
fit:
  use_when:
    - {statement: "You are building a React product interface and want Segment's accessible component set with theming primitives.", evidence_ids: ["ev-002"]}
    - {statement: "You need forms, tables, dialogs, and toasts with consistent spacing and interaction patterns out of the box.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You prefer headless primitives and want to bring your own styling system such as Tailwind CSS.", evidence_ids: ["ev-002"]}
    - {statement: "Your application is not React-based or you need Material Design language specifically.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Evergreen speeds product UI delivery but its visual opinions and theme API differ from MUI or Chakra.", evidence_ids: ["ev-002"]}
    - {statement: "The component set is narrower than MUI's, so niche data components may need custom builds.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:react", relation: "requires", status: "verified", conditions: "Evergreen UI components are React components consumed in React applications.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:mui", relation: "alternative_to", status: "conditional", conditions: "MUI implements Material Design with a larger component set; Evergreen offers Segment's design language.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:chakra-ui", relation: "alternative_to", status: "conditional", conditions: "Both are React component libraries; Evergreen provides Segment design-system components while Chakra UI provides themeable accessible primitives.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Evergreen style props accept dynamic values; validate user-controlled style or class input before passing it to components."
evidence:
  - {id: "ev-001", claim: "Evergreen UI is distributed under the MIT License in the segmentio/evergreen repository on GitHub.", source_url: "https://github.com/segmentio/evergreen/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official Evergreen site presents the component library, theming, and getting-started guidance for React apps.", source_url: "https://evergreen.segment.com", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"Official segmentio/evergreen release v7.1.9 confirms latest stable version 7.1.9.","source_url":"https://github.com/segmentio/evergreen/releases/tag/v7.1.9","source_tier":"tier1_official_primary","version_scope":"7.1.9","observed_at":"2026-12-15"}
  - id: ev-004
    claim: 'Official segmentio/evergreen releases page publishes the 7.x release history used for tracked majors.'
    source_url: https://github.com/segmentio/evergreen/releases
    source_tier: tier1_official_primary
    version_scope: 7.x
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Official Evergreen documentation covers getting started with the React component library.'
    source_url: https://evergreen.segment.com/introduction/getting-started
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-15'
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official Evergreen releases."
  - "Documentation lives on the official site root, so links.documentation is intentionally null in this record."
spec:
  package_ecosystem: "npm"
  package_name: "evergreen-ui"
  install_command: "npm install evergreen-ui"
  module_formats: ["esm", "cjs"]
  typescript_types: "bundled"
---

# Evergreen UI

## Overview
Evergreen UI is Segment's React component library for building product interfaces. It provides buttons, forms, tables, dialogs, popovers, toasts, and text components with a theme system for spacing, colours, and typography.

## When to use
- React product UIs that want a polished, accessible component set without assembling primitives.
- Internal tools and dashboards needing tables, dialogs, and form controls with consistent styling.

## When to avoid
- Projects that want headless primitives with their own design system, such as Radix UI or React Aria.
- Non-React stacks, or products that specifically need Material Design components from MUI.

## Installation and setup
```bash
npm install evergreen-ui
```

## Configuration and usage
Render Evergreen components inside a React application:

```tsx
import { Button, Pane, TextInput } from "evergreen-ui";

export function SearchPane() {
  return (
    <Pane display="flex" gap={8}>
      <TextInput placeholder="Search" />
      <Button intent="primary">Go</Button>
    </Pane>
  );
}
```

Wrap the app in Evergreen's theme provider when customising tokens.

## Limitations and trade-offs
- Evergreen's styling opinions require theme overrides for strongly branded products.
- The catalogue is smaller than MUI's, especially for advanced data-display components.
- Server-rendering and strict bundle budgets need the usual React tree-shaking care.

## Security and trust
- Validate dynamic style and label props sourced from user input before passing them to components.
- Keep evergreen-ui and its dependencies patched via npm audit and GitHub Security Advisories.
- License claims are evidenced by ev-001 and product claims by ev-002.

## Version notes
- Evergreen versions semantically; pin the package with your React version because peer ranges matter.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Evergreen UI is distributed under the MIT License in the segmentio/evergreen repository on GitHub. | https://github.com/segmentio/evergreen/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | The official Evergreen site presents the component library, theming, and getting-started guidance for React apps. | https://evergreen.segment.com | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Evergreen releases. Documentation lives on the official site root, so links.documentation is intentionally null in this record.
