---
schema_version: "2.0.0"
id: "tech:heroui"
record_revision: 1
kind: "library"
name: "HeroUI (NextUI)"
aliases: ["HeroUI", "NextUI"]
summary: "React component library formerly called NextUI that combines React Aria accessibility with Tailwind styling for production-ready components and themes."
primary_category: "application-engineering"
subcategory: "ui-styling"
tags: ["open-source", "react", "typescript", "frontend", "components", "accessibility", "tailwindcss"]
maintainer: {name: "HeroUI contributors", type: "community", url: "https://heroui.com"}
external_ids: {npm_package: "@heroui/react", purl: "pkg:npm/%40heroui/react", github_repo: "heroui-inc/heroui"}
links: {official_site: "https://heroui.com", documentation: "https://heroui.com/docs", repository: "https://github.com/heroui-inc/heroui", changelog: null, pricing: null, security_advisories: null}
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
languages: ["TypeScript", "JavaScript"]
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
  latest_stable: "3.2.9"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2025-01-09"
    - major: '2'
      status: unknown
      released_at: "2025-01-16"
    - major: '3'
      status: current
      released_at: "2026-03-21"
fit:
  use_when:
    - {statement: "Building React or Next.js applications that want styled, accessible components with Tailwind-based theming out of the box.", evidence_ids: ["ev-002"]}
    - {statement: "Teams that prefer a batteries-included component set (buttons, inputs, tables, modals) over assembling headless primitives.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Headless design-system architectures that need unstyled primitives and their own visual language layer.", evidence_ids: ["ev-002"]}
    - {statement: "Non-React frontends, where Vue/Svelte component libraries fit the stack instead.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "HeroUI removes component styling and accessibility wiring, traded against its opinionated visual theme and React/Tailwind version alignment.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:react", relation: "requires", status: "verified", conditions: "HeroUI components are React components used in React applications.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:tailwindcss", relation: "works_with", status: "conditional", conditions: "HeroUI styling is built with Tailwind CSS utilities and themes configured in the consuming app.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:chakra-ui", relation: "alternative_to", status: "conditional", conditions: "Chakra UI provides themed accessible React components with its own styling system; HeroUI combines React Aria behavior with Tailwind styling.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "HeroUI runs as React component code in the browser: keep @heroui/react, React, and Tailwind patched, and pass it sanitized data like any component library."
evidence:
  - {id: "ev-001", claim: "HeroUI is distributed under the MIT License in the heroui-inc/heroui repository on GitHub.", source_url: "https://github.com/heroui-inc/heroui/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official HeroUI documentation covers installation, theming, Tailwind setup, accessibility foundations, and the component catalog.", source_url: "https://heroui.com/docs", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"npm registry confirms @heroui/react latest stable version 3.2.9 (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/@heroui%2freact","source_tier":"tier2_registry_advisory","version_scope":"3.2.9","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:heroui: versions.tracked_majors (source: https://registry.npmjs.org/%40heroui%2Freact).'
    source_url: https://registry.npmjs.org/%40heroui%2Freact
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check official HeroUI releases."
  - "HeroUI major-version alignment with React and Tailwind majors was not pinned here."
spec:
  package_ecosystem: "npm"
  package_name: "@heroui/react"
  install_command: "npm install @heroui/react"
  module_formats: ["esm", "cjs"]
  typescript_types: "bundled"
---

# HeroUI (NextUI)

## Overview
HeroUI, formerly NextUI, is a production-ready React component library. It combines the accessibility behavior of React Aria with Tailwind CSS styling, providing themed components such as buttons, inputs, selects, tables, modals, and tabs for React and Next.js applications.

## When to use
- React/Next.js products wanting a complete styled component set quickly.
- Tailwind-based teams that want accessible behavior without wiring primitives by hand.

## When to avoid
- Headless primitive systems where your own design language must own all styling.
- Vue, Svelte, or Angular applications without a React subtree.

## Installation and setup
Install HeroUI from npm:
```bash
npm install @heroui/react
```

## Configuration and usage
Render a themed HeroUI button in React:

```tsx
import { Button } from "@heroui/react";

export function SaveButton() {
  return <Button color="primary">Save</Button>;
}
```

## Limitations and trade-offs
- Opinionated HeroUI theming must be reconciled with bespoke brand systems.
- You stay aligned with React, Tailwind, and HeroUI majors and their peer ranges.
- Bundle weight grows if many rarely used components are imported without tree-shaking discipline.

## Security and trust
- HeroUI is client component code; keep @heroui/react and its React/Tailwind peers patched.
- Do not interpolate untrusted HTML into HeroUI content props without sanitization.
- License claims are evidenced by ev-001 and product claims are evidenced by ev-002.

## Version notes
- HeroUI (formerly NextUI) versions semantically; major upgrades can rename packages from @nextui-org to @heroui, so pin imports carefully.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | HeroUI is distributed under the MIT License in the heroui-inc/heroui repository on GitHub. | https://github.com/heroui-inc/heroui/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official HeroUI documentation covers installation, theming, Tailwind setup, accessibility foundations, and the component catalog. | https://heroui.com/docs | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check official HeroUI releases. HeroUI major-version alignment with React and Tailwind majors was not pinned here.
