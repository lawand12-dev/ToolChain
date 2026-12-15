---
schema_version: "2.0.0"
id: "tech:ark-ui"
record_revision: 2
kind: "library"
name: "Ark UI"
aliases: []
summary: "Headless UI component library with state machines and accessible behaviors for React, Solid, Vue, and Svelte design-system components without preset styles."
primary_category: "application-engineering"
subcategory: "ui-styling"
tags: ["open-source", "typescript", "frontend", "components", "accessibility", "state-management"]
maintainer: {name: "Ark UI contributors", type: "community", url: "https://ark-ui.com"}
external_ids: {npm_package: "@ark-ui/react", purl: "pkg:npm/%40ark-ui/react", github_repo: "chakra-ui/ark"}
links: {official_site: "https://ark-ui.com", documentation: "https://ark-ui.com/docs", repository: "https://github.com/chakra-ui/ark", changelog: null, pricing: null, security_advisories: null}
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
languages: ["TypeScript"]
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
  latest_stable: "5.40.3"
  lts: null
  tracked_majors: [{"major": "5", "status": "current", "released_at": "2025-03-06"}]
fit:
  use_when:
    - {statement: "Building a reusable design system that needs accessible behavior and state machines while your team owns all visual styling.", evidence_ids: ["ev-002"]}
    - {statement: "Multi-framework component libraries that want the same headless interaction model in React, Solid, Vue, or Svelte.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Applications that want a finished visual theme and styled components out of the box rather than headless parts.", evidence_ids: ["ev-002"]}
    - {statement: "One-off pages where plain HTML and CSS controls are simpler than compound headless components.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Ark UI supplies tested interaction logic, traded against styling every part yourself and learning compound-component APIs per framework.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:radix-ui", relation: "alternative_to", status: "conditional", conditions: "Radix UI provides unstyled React primitives composed from parts; Ark UI provides headless components driven by state machines across several frameworks.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:headless-ui", relation: "alternative_to", status: "conditional", conditions: "Headless UI provides unstyled React/Vue components with a smaller catalog; Ark UI targets broader design-system component sets and frameworks.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:react", relation: "works_with", status: "conditional", conditions: "The @ark-ui/react package provides Ark UI components for React applications.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Ark UI runs as client component code: style and label every part accessibly, keep @ark-ui packages patched, and test keyboard/focus behavior in your own theme."
evidence:
  - {id: "ev-001", claim: "Ark UI is distributed under the MIT License in the chakra-ui/ark repository on GitHub.", source_url: "https://github.com/chakra-ui/ark/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Ark UI documentation covers installation per framework, headless components, state machines, styling parts, and accessibility guides.", source_url: "https://ark-ui.com/docs", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official chakra-ui/ark release @ark-ui/react@5.40.3 confirms @ark-ui/react version 5.40.3.", source_url: "https://github.com/chakra-ui/ark/releases/tag/%40ark-ui%2Freact%405.40.3", source_tier: "tier1_official_primary", version_scope: "5.40.3", observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official chakra-ui/ark releases page lists versioned releases with publication dates, supporting the tracked-major release dates (5.x).", source_url: "https://github.com/chakra-ui/ark/releases", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check official Ark UI releases."
  - "Ark UI framework-package version alignment across React, Solid, Vue, and Svelte was not pinned here."
spec:
  package_ecosystem: "npm"
  package_name: "@ark-ui/react"
  install_command: "npm install @ark-ui/react"
  module_formats: ["esm"]
  typescript_types: "bundled"
---

# Ark UI

## Overview
Ark UI is a headless component library from the Chakra UI team. It ships logic, state machines, and accessibility wiring (focus management, keyboard interaction, ARIA attributes) without preset styles, so teams build their own design system on top of tested behavior for React, Solid, Vue, and Svelte.

## When to use
- Design-system teams owning visual styling but not interaction/accessibility logic.
- Component libraries spanning more than one front-end framework.

## When to avoid
- Products that want styled components immediately (compare HeroUI, MUI, or Chakra UI).
- Very small interfaces where native elements already meet the need.

## Installation and setup
Install the Ark UI package for your framework (React shown):
```bash
npm install @ark-ui/react
```

## Configuration and usage
Compose a headless dialog from Ark UI parts and style each part yourself:

```tsx
import { Dialog } from "@ark-ui/react";

<Dialog.Root>
  <Dialog.Trigger>Open</Dialog.Trigger>
  <Dialog.Positioner>
    <Dialog.Content>
      <Dialog.Title>Settings</Dialog.Title>
    </Dialog.Content>
  </Dialog.Positioner>
</Dialog.Root>
```

## Limitations and trade-offs
- No visual theme is included; CSS for every part is your responsibility.
- Compound APIs and data attributes require design-system discipline to keep consistent.
- Framework packages version separately and must be aligned per consumer framework.

## Security and trust
- Ark UI is client component code; keep the framework package patched.
- Verify your own styling preserves visible focus and accessible names on every part.
- License claims are evidenced by ev-001 and product claims are evidenced by ev-002.

## Version notes
- Ark UI versions semantically per framework package; pin the package for your framework and test behavior upgrades.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Ark UI is distributed under the MIT License in the chakra-ui/ark repository on GitHub. | https://github.com/chakra-ui/ark/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Ark UI documentation covers installation per framework, headless components, state machines, styling parts, and accessibility guides. | https://ark-ui.com/docs | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check official Ark UI releases. Ark UI framework-package version alignment across React, Solid, Vue, and Svelte was not pinned here.
