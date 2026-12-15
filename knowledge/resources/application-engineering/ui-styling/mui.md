---
schema_version: "2.0.0"
id: "tech:mui"
record_revision: 2
kind: "library"
name: "MUI (Material UI)"
aliases: ["Material UI", "@mui/material"]
summary: "Comprehensive React component library implementing Google Material Design with theming, accessibility, and an enterprise-grade design system."
primary_category: "application-engineering"
subcategory: "ui-styling"
tags: ["open-source", "react", "typescript", "javascript", "components", "accessibility"]
maintainer:
  name: "MUI"
  type: "company"
  url: "https://mui.com"
external_ids:
  npm_package: "@mui/material"
  github_repo: "mui/material-ui"
  context7_id: "/mui/material-ui"
links:
  official_site: "https://mui.com/material-ui/"
  documentation: "https://mui.com/material-ui/getting-started/installation/"
  repository: "https://github.com/mui/material-ui"
  changelog: null
  pricing: null
  security_advisories: null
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
  latest_stable: "9.6.0"
  tracked_majors: [{"major": "9", "status": "current", "released_at": "2026-04-07"}]
  lts: null
fit:
  use_when:
    - {statement: "You are building a React product that wants a complete Material Design component set with theming out of the box.", evidence_ids: ["ev-002"]}
    - {statement: "Your team values accessible, documented components such as data grids, pickers, and dialogs without assembling primitives.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a fully custom visual identity and find Material Design defaults fight your brand system.", evidence_ids: ["ev-002"]}
    - {statement: "Your bundle budget is tight and you only need a few headless primitives such as Radix or React Aria provides.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Rich components speed delivery but bring a larger dependency and styling surface than headless primitives.", evidence_ids: ["ev-002"]}
    - {statement: "Premium MUI X features such as advanced data grid tiers are commercial, beyond the MIT core.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:react", relation: "requires", status: "verified", conditions: "Built for React applications and consumed through React components.", evidence_ids: ["ev-002"]}
  - target_id: tech:clsx
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: "tech:chakra-ui"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both provide React component libraries; MUI implements Google Material Design while Chakra UI uses a composable styled-system approach."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Style props accept user input in some APIs; validate dynamic style values before passing them to sx props."
evidence:
  - {id: "ev-001", claim: "MUI (Material UI) is distributed under the MIT License in the mui/material-ui repository on GitHub.", source_url: "https://github.com/mui/material-ui/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official documentation for MUI (Material UI) describes its purpose, installation, and core APIs at the official site.", source_url: "https://mui.com/material-ui/getting-started/installation/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official mui/material-ui release v9.6.0 confirms latest stable version 9.6.0.", source_url: "https://github.com/mui/material-ui/releases/tag/v9.6.0", source_tier: "tier1_official_primary", version_scope: "9.6.0", observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official mui/material-ui releases page publishes the 9.x release history used for tracked majors.", source_url: "https://github.com/mui/material-ui/releases", source_tier: "tier1_official_primary", version_scope: "9.x", observed_at: "2026-12-15"}
  - {id: "ev-005", claim: "Official mui/material-ui repository presents MUI as a React component library implementing Google Material Design.", source_url: "https://github.com/mui/material-ui", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-006"
    claim: "Official mui/material-ui LICENSE file contains MIT License terms for Material UI."
    source_url: "https://raw.githubusercontent.com/mui/material-ui/HEAD/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable exact patch version was not pinned in this record: Exact latest stable patch version at review time."
spec:
  package_ecosystem: "npm"
  package_name: "@mui/material"
  install_command: "npm install @mui/material @emotion/react @emotion/styled"
  module_formats: ["esm", "cjs"]
  typescript_types: "bundled"
---

# MUI (Material UI)

## Overview
MUI Material UI is a React component library implementing the Material Design specification with customizable themes built on Emotion. It provides buttons, forms, navigation, data display, and feedback components plus layout utilities.

## When to use
- You are building a React product that wants a complete Material Design component set with theming out of the box.
- Your team values accessible, documented components such as data grids, pickers, and dialogs without assembling primitives.
- See the fit evidence IDs in the frontmatter for the documented basis of these conditions.

## When to avoid
- You need a fully custom visual identity and find Material Design defaults fight your brand system.
- Your bundle budget is tight and you only need a few headless primitives such as Radix or React Aria provides.

## Installation and setup
```bash
npm install @mui/material @emotion/react @emotion/styled
```

## Configuration and usage
```tsx
import Button from "@mui/material/Button";

export function SaveButton() {
  return <Button variant="contained">Save</Button>;
}
```

## Limitations and trade-offs
- Rich components speed delivery but bring a larger dependency and styling surface than headless primitives.
- Premium MUI X features such as advanced data grid tiers are commercial, beyond the MIT core.
- Material Design opinions are strong; deep rebranding requires systematic theme overrides.
- Some advanced components live in paid MUI X tiers instead of the free MIT core library.

## Security and trust
- Style props accept user input in some APIs; validate dynamic style values before passing them to sx props.
- Keep @mui/material and its Emotion dependencies patched via npm audit and GitHub Security Advisories.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Latest stable patch was not pinned in this record; MUI versions Material UI semantically and publishes releases on GitHub.
- Exact latest-stable patch versions are not pinned in this record where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | MIT license in official repository | mui/material-ui LICENSE | 2026-12-11 |
| `ev-002` | Official documentation and core API description | https://mui.com/material-ui/getting-started/installation/ | 2026-12-11 |

**Unknowns:** Latest stable exact patch version was not pinned in this record: Exact latest stable patch version at review time.
