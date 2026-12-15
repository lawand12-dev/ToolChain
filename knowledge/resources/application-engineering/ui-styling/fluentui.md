---
schema_version: "2.0.0"
id: "tech:fluentui"
record_revision: 2
kind: "library"
name: "Fluent UI"
aliases: ["Fluent UI Web", "@fluentui/react-components"]
summary: "Microsoft's collection of UX frameworks and React/Web Component libraries implementing the Fluent design system for cross-platform apps."
primary_category: "application-engineering"
subcategory: "ui-styling"
tags: ["open-source", "javascript", "typescript", "react", "frontend", "components", "accessibility"]
maintainer: {name: "Microsoft Fluent UI team", type: "company", url: "https://fluentui.microsoft.com"}
external_ids: {npm_package: "@fluentui/react-components", purl: "pkg:npm/%40fluentui/react-components", github_repo: "microsoft/fluentui"}
links: {official_site: "https://fluentui.microsoft.com", documentation: "https://developer.microsoft.com/en-us/fluentui", repository: "https://github.com/microsoft/fluentui", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project; fonts and icons have separate terms noted in the repository."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["browser"]
languages: ["TypeScript", "JavaScript"]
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
  latest_stable: "9.75.3"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2022-06-28"
    - major: '9'
      status: current
      released_at: "2022-06-28"
fit:
  use_when:
    - {statement: "You build React or web-component apps that should follow Microsoft's Fluent design system.", evidence_ids: ["ev-002"]}
    - {statement: "You need Microsoft 365-style components, theming, and accessibility patterns from @fluentui/react-components.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a framework-agnostic CSS-only kit (Bulma/Primer CSS territory) rather than React/Web Components.", evidence_ids: ["ev-002"]}
    - {statement: "Your product deliberately avoids Microsoft's Fluent visual language and token system.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Fluent UI v9 React components are the forward-looking line, while v8 remains mature; choosing the wrong generation doubles migration work.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:react", relation: "works_with", status: "verified", conditions: "Fluent UI React Components v9 are React components using Fluent tokens and CSS-in-JS theming.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:typescript", relation: "works_with", status: "verified", conditions: "@fluentui/react-components ships TypeScript definitions for authored components.", evidence_ids: ["ev-002"]}
  - target_id: "tech:npm"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Fluent UI Web Components README instructs installing @fluentui/web-components with npm."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Fluent UI renders React/web components; sanitize user content rendered inside components and keep @fluentui/* packages patched."
evidence:
  - {id: "ev-001", claim: "Fluent UI web components are distributed under the MIT License in the microsoft/fluentui repository on GitHub.", source_url: "https://github.com/microsoft/fluentui/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Fluent UI site and Microsoft developer pages describe Fluent UI React (v9), React v8, and Web Components packages.", source_url: "https://developer.microsoft.com/en-us/fluentui", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official microsoft/fluentui releases page publishes versioned Fluent UI releases.", source_url: "https://github.com/microsoft/fluentui/releases", source_tier: "tier1_official_primary", version_scope: "9.x", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official microsoft/fluentui releases page lists versioned releases used for tracked majors."
    source_url: "https://github.com/microsoft/fluentui/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Fluent UI Web Components README shows installing @fluentui/web-components with npm i @fluentui/web-components."
    source_url: "https://raw.githubusercontent.com/microsoft/fluentui/master/packages/web-components/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch versions per Fluent generation (v8 vs v9) were not verified in this revision."
  - "Font and icon licensing boundaries beyond the MIT code license were not pinned in this revision."
spec:
  package_ecosystem: "npm"
  package_name: "@fluentui/react-components"
  install_command: "npm install @fluentui/react-components"
  module_formats: ["esm", "cjs"]
  typescript_types: "bundled"
---

# Fluent UI

## Overview
Fluent UI is Microsoft's collection of UX frameworks implementing the Fluent design system. The forward-looking line is Fluent UI React Components v9 (@fluentui/react-components), alongside mature v8 React and Web Components packages, providing themed, accessible components used across Microsoft 365.

## When to use
- React apps that need Fluent tokens, themes, and Microsoft 365-style components.
- Cross-platform products standardising on Microsoft's design system.

## When to avoid
- CSS-only or non-React stacks where Bulma/Primer CSS fits better.
- Products with a bespoke brand system that Fluent theming would fight.

## Installation and setup
Install the current React components package:
```bash
npm install @fluentui/react-components
```

## Configuration and usage
Wrap the app in FluentProvider and render a themed Button:
```tsx
import { FluentProvider, Button, webLightTheme } from "@fluentui/react-components";

export function App() {
  return (
    <FluentProvider theme={webLightTheme}>
      <Button appearance="primary">Save</Button>
    </FluentProvider>
  );
}
```

## Limitations and trade-offs
- v8 and v9 coexist with different APIs; pick one generation per app.
- FluentProvider theming and token customization are a learning investment.
- Bundle size and CSS-in-JS runtime need tree-shaking discipline in large apps.

## Security and trust
- Fluent UI renders React/web components; sanitize user content rendered inside components and keep @fluentui/* packages patched.
- Render untrusted strings as text children, not injected HTML, inside Fluent components.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Fluent UI packages version semantically per generation; pin @fluentui/react-components and follow v9 migration notes.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Fluent UI web components are distributed under the MIT License in the microsoft/fluentui repository on GitHub. | https://github.com/microsoft/fluentui/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Fluent UI site and Microsoft developer pages describe Fluent UI React (v9), React v8, and Web Components packages. | https://developer.microsoft.com/en-us/fluentui | 2026-12-11 |

**Unknowns:** Exact latest stable patch versions per Fluent generation (v8 vs v9) were not verified in this revision. Font and icon licensing boundaries beyond the MIT code license were not pinned in this revision.
