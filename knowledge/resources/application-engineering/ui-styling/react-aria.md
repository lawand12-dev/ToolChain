---
schema_version: "2.0.0"
id: "tech:react-aria"
record_revision: 2
kind: "library"
name: "React Aria"
aliases: ["Adobe React Aria", "React Spectrum Aria"]
summary: "Adobe's library of unstyled, accessible React hooks implementing WAI-ARIA behaviour patterns for buttons, dialogs, lists, and complex widgets."
primary_category: "application-engineering"
subcategory: "ui-styling"
tags: ["open-source", "react", "typescript", "accessibility", "components"]
maintainer:
  name: "Adobe"
  type: "company"
  url: "https://react-spectrum.adobe.com"
external_ids:
  npm_package: "react-aria"
  purl: "pkg:npm/react-aria"
  github_repo: "adobe/react-spectrum"
links:
  official_site: "https://react-spectrum.adobe.com/react-aria/"
  documentation: "https://react-spectrum.adobe.com/react-aria/getting-started.html"
  repository: "https://github.com/adobe/react-spectrum"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0-licensed open-source project."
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
  latest_stable: "3.54.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2016-07-04'
    - major: '3'
      status: current
      released_at: '2020-10-01'
fit:
  use_when:
    - {statement: "You need complex accessible widgets whose keyboard, focus, and ARIA behaviour must be correct by construction.", evidence_ids: ["ev-002"]}
    - {statement: "Your design system wants unstyled behaviour primitives while owning all visual styling itself.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You want fully styled components immediately; React Aria supplies behaviour, not visuals.", evidence_ids: ["ev-002"]}
    - {statement: "Your interface is simple forms and buttons where native HTML semantics already suffice.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Correct interaction semantics are delegated to well-tested hooks, at the cost of learning any Aria's API surface.", evidence_ids: ["ev-002"]}
    - {statement: "Unstyled output keeps design control but requires you to supply complete visual states yourself.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:react", relation: "requires", status: "verified", conditions: "React Aria hooks are React hooks used inside React components.", evidence_ids: ["ev-002"]}
  - target_id: tech:clsx
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: "tech:radix-ui"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both provide accessible unstyled React primitives; Radix UI focuses on low-level components while React Aria focuses on hooks implementing ARIA patterns."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Hooks manage accessibility attributes, not content trust; sanitize any user HTML rendered inside components."
evidence:
  - {id: "ev-001", claim: "React Aria is distributed under the Apache-2.0 License in the adobe/react-spectrum repository on GitHub.", source_url: "https://github.com/adobe/react-spectrum/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official documentation for React Aria describes its purpose, installation, and core APIs at the official site.", source_url: "https://react-spectrum.adobe.com/react-aria/getting-started.html", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official adobe/react-spectrum release react-aria@3.54.0 confirms latest stable version 3.54.0.", source_url: "https://github.com/adobe/react-spectrum/releases/tag/react-aria%403.54.0", source_tier: "tier1_official_primary", version_scope: "3.54.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official adobe/react-spectrum releases page publishes the 3.x release history used for tracked majors."
    source_url: "https://github.com/adobe/react-spectrum/releases"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official adobe/react-spectrum LICENSE file contains Apache License Version 2.0 terms for React Spectrum and React Aria."
    source_url: "https://raw.githubusercontent.com/adobe/react-spectrum/HEAD/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official adobe/react-spectrum releases page lists versioned React Aria releases."
    source_url: "https://github.com/adobe/react-spectrum/releases"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable exact patch version was not pinned in this record: Exact latest stable patch version at review time."
spec:
  package_ecosystem: "npm"
  package_name: "react-aria"
  install_command: "npm install react-aria"
  module_formats: ["esm", "cjs"]
  typescript_types: "bundled"
---

# React Aria

## Overview
React Aria is a collection of hooks implementing accessibility behaviours for complex widgets, from buttons and dialogs to grids and multi-select lists. It pairs with your own CSS or styling library and is part of Adobe's React Spectrum project.

## When to use
- You need complex accessible widgets whose keyboard, focus, and ARIA behaviour must be correct by construction.
- Your design system wants unstyled behaviour primitives while owning all visual styling itself.
- See the fit evidence IDs in the frontmatter for the documented basis of these conditions.

## When to avoid
- You want fully styled components immediately; React Aria supplies behaviour, not visuals.
- Your interface is simple forms and buttons where native HTML semantics already suffice.

## Installation and setup
```bash
npm install react-aria
```

## Configuration and usage
```tsx
import { useButton } from "react-aria";

export function SaveButton() {
  const { buttonProps } = useButton({
    onPress: () => console.log("saved"),
  });
  return <button {...buttonProps}>Save</button>;
}
```

## Limitations and trade-offs
- Correct interaction semantics are delegated to well-tested hooks, at the cost of learning any Aria's API surface.
- Unstyled output keeps design control but requires you to supply complete visual states yourself.
- Visual design is entirely your responsibility, including every hover, focus, and disabled state.
- Some advanced patterns require learning prop-getter conventions specific to the hooks.

## Security and trust
- Hooks manage accessibility attributes, not content trust; sanitize any user HTML rendered inside components.
- Keep react-aria and react-stately patched alongside your React dependency updates.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- React Aria is versioned within Adobe's React Spectrum releases; the exact latest patch was not pinned in this record.
- Exact latest-stable patch versions are not pinned in this record where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Apache-2.0 license in official repository | adobe/react-spectrum LICENSE | 2026-12-11 |
| `ev-002` | Official documentation and core API description | https://react-spectrum.adobe.com/react-aria/getting-started.html | 2026-12-11 |

**Unknowns:** Latest stable exact patch version was not pinned in this record: Exact latest stable patch version at review time.
