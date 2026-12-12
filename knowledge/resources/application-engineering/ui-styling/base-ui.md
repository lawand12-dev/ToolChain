---
schema_version: "2.0.0"
id: "tech:base-ui"
record_revision: 1
kind: "library"
name: "Base UI"
aliases: ["Base UI (MUI)"]
summary: "Unstyled accessible React component primitives from the Base UI team for building custom design systems with keyboard, focus, and ARIA behavior included."
primary_category: "application-engineering"
subcategory: "ui-styling"
tags: ["open-source", "react", "typescript", "frontend", "components", "accessibility"]
maintainer: {name: "Base UI contributors", type: "community", url: "https://base-ui.com"}
external_ids: {npm_package: "@base-ui/react", purl: "pkg:npm/%40base-ui/react", github_repo: "mui/base-ui"}
links: {official_site: "https://base-ui.com", documentation: "https://base-ui.com/react/overview/quick-start", repository: "https://github.com/mui/base-ui", changelog: null, pricing: null, security_advisories: null}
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
  latest_stable: "1.9.0"
  lts: null
  tracked_majors: [{"major": "1", "status": "current", "released_at": "2025-12-11"}]
fit:
  use_when:
    - {statement: "Building a React design system that needs unstyled, accessible primitives (buttons, menus, dialogs, selects) with behavior included.", evidence_ids: ["ev-002"]}
    - {statement: "Teams replacing ad-hoc ARIA wiring with maintained primitives while keeping full visual control.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Applications that want a complete Material-styled component theme out of the box rather than primitives.", evidence_ids: ["ev-002"]}
    - {statement: "Non-React frontends that need Vue/Svelte component APIs as the primary surface.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Base UI provides tested primitive behavior, traded against styling every primitive yourself and staying on React component APIs.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:radix-ui", relation: "alternative_to", status: "conditional", conditions: "Radix UI provides unstyled React primitives with its own part APIs; Base UI provides MUI-team unstyled React primitives with similar accessibility goals.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:headless-ui", relation: "alternative_to", status: "conditional", conditions: "Headless UI provides a smaller unstyled React/Vue set; Base UI focuses on React primitives for custom design systems.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:mui", relation: "alternative_to", status: "conditional", conditions: "MUI is a complete Material-styled React component library; Base UI is the unstyled primitive layer for building your own system.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Base UI runs as React client code: keep @base-ui/react patched, preserve focus visibility in your styles, and test keyboard flows in your design system."
evidence:
  - {id: "ev-001", claim: "Base UI is distributed under the MIT License in the mui/base-ui repository on GitHub.", source_url: "https://github.com/mui/base-ui/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Base UI documentation covers quick-start installation, primitives, styling hooks, accessibility, and component guides.", source_url: "https://base-ui.com/react/overview/quick-start", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"npm registry confirms @base-ui/react latest stable version 1.9.0 (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/@base-ui%2freact","source_tier":"tier2_registry_advisory","version_scope":"1.9.0","observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "Tracked majors (1) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://registry.npmjs.org/%40base-ui%2Freact", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check official Base UI releases."
  - "Base UI migration specifics from MUI Base and Radix-style APIs were not pinned here."
spec:
  package_ecosystem: "npm"
  package_name: "@base-ui/react"
  install_command: "npm install @base-ui/react"
  module_formats: ["esm"]
  typescript_types: "bundled"
---

# Base UI

## Overview
Base UI is an unstyled React component library from the team behind MUI. It provides accessible primitives with keyboard interaction, focus management, and ARIA behavior but no visual theme, so design-system teams style the parts themselves while reusing tested component logic.

## When to use
- React design systems built on unstyled primitives.
- Products replacing hand-wired menus, dialogs, selects, and popovers.

## When to avoid
- Apps wanting Material or another finished theme immediately (compare MUI).
- Vue/Svelte-first stacks without a React component layer.

## Installation and setup
Install Base UI from npm:
```bash
npm install @base-ui/react
```

## Configuration and usage
Use a Base UI button primitive and style it yourself:

```tsx
import { Button } from "@base-ui/react/button";

export function SaveButton() {
  return <Button className="save-button">Save</Button>;
}
```

## Limitations and trade-offs
- You own all visual styling, including states such as hover, focus-visible, and disabled.
- Primitive APIs differ from Radix UI and MUI Base; migration is a component-by-component rewrite.
- React is the primary target framework for the @base-ui/react package.

## Security and trust
- Base UI is client component code; keep @base-ui/react patched.
- Your CSS must not remove focus outlines or accessible names supplied by the primitives.
- License claims are evidenced by ev-001 and product claims are evidenced by ev-002.

## Version notes
- Base UI versions semantically on the @base-ui/react package; pin it with React majors and test primitive upgrades.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Base UI is distributed under the MIT License in the mui/base-ui repository on GitHub. | https://github.com/mui/base-ui/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Base UI documentation covers quick-start installation, primitives, styling hooks, accessibility, and component guides. | https://base-ui.com/react/overview/quick-start | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check official Base UI releases. Base UI migration specifics from MUI Base and Radix-style APIs were not pinned here.
