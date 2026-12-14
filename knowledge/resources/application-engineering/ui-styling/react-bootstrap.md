---
schema_version: "2.0.0"
id: "tech:react-bootstrap"
record_revision: 1
kind: "library"
name: "React Bootstrap"
aliases: []
summary: "Bootstrap-powered React component library rebuilding Bootstrap components as true React components with controlled props and accessibility handling."
primary_category: "application-engineering"
subcategory: "ui-styling"
tags: ["open-source", "react", "javascript", "typescript", "components", "css", "frontend", "accessibility"]
maintainer: {name: "React Bootstrap contributors", type: "community", url: "https://react-bootstrap.github.io"}
external_ids: {npm_package: "react-bootstrap", purl: "pkg:npm/react-bootstrap", github_repo: "react-bootstrap/react-bootstrap"}
links: {official_site: "https://react-bootstrap.github.io", documentation: "https://react-bootstrap.github.io/getting-started/introduction", repository: "https://github.com/react-bootstrap/react-bootstrap", changelog: null, pricing: null, security_advisories: null}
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
  latest_stable: "2.10.10"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2014-01-26'
    - major: '1'
      status: unknown
      released_at: '2020-03-23'
    - major: '2'
      status: current
      released_at: '2021-10-21'
    - major: '3'
      status: unknown
      released_at: '2025-05-24'
fit:
  use_when:
    - {statement: "You are building a React app and want Bootstrap's grid and components as controlled React components instead of jQuery plugins.", evidence_ids: ["ev-002"]}
    - {statement: "Your team already uses Bootstrap CSS and wants the same look with React props and state.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You prefer utility-first styling with Tailwind CSS or a design system such as MUI or Chakra UI.", evidence_ids: ["ev-002"]}
    - {statement: "You need server components or non-React rendering; React Bootstrap targets client React components.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "React Bootstrap removes jQuery but keeps Bootstrap's visual language and Sass/CSS dependency.", evidence_ids: ["ev-002"]}
    - {statement: "Component APIs mirror Bootstrap markup concepts, which can feel verbose beside modern design-system libraries.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:bootstrap", relation: "works_with", status: "verified", conditions: "React Bootstrap requires Bootstrap CSS and rebuilds Bootstrap components as React components.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:react", relation: "requires", status: "verified", conditions: "React Bootstrap components are consumed inside React applications.", evidence_ids: ["ev-002"]}
  - target_id: tech:classnames
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "React Bootstrap escapes children by default; validate props fed from untrusted data and keep react-bootstrap and bootstrap patched."
evidence:
  - {id: "ev-001", claim: "React Bootstrap is distributed under the MIT License in the react-bootstrap/react-bootstrap repository on GitHub.", source_url: "https://github.com/react-bootstrap/react-bootstrap/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official React Bootstrap documentation describes installing Bootstrap CSS and using React components such as Button and Navbar.", source_url: "https://react-bootstrap.github.io/getting-started/introduction", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"npm registry confirms react-bootstrap latest stable version 2.10.10 (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/react-bootstrap","source_tier":"tier2_registry_advisory","version_scope":"2.10.10","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:react-bootstrap: versions.tracked_majors (source: https://registry.npmjs.org/react-bootstrap).'
    source_url: https://registry.npmjs.org/react-bootstrap
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:classnames for tech:react-bootstrap: npm registry dependencies of react-bootstrap@2.10.10: ^2.3.2 (source: https://registry.npmjs.org/react-bootstrap).'
    source_url: https://registry.npmjs.org/react-bootstrap
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/react-bootstrap). npm time: major 0 last published 2019-11-27; major 2 first published 2021-03-13; zero publishes since'
    source_url: https://registry.npmjs.org/react-bootstrap
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official React Bootstrap releases."
  - "Bootstrap major-version pairing for each React Bootstrap release was not pinned in this revision."
spec:
  package_ecosystem: "npm"
  package_name: "react-bootstrap"
  install_command: "npm install react-bootstrap bootstrap"
  module_formats: ["esm", "cjs"]
  typescript_types: "bundled"
---

# React Bootstrap

## Overview
React Bootstrap is a React component library that rebuilds Bootstrap's components as true React components. It removes Bootstrap's jQuery dependency while keeping Bootstrap CSS, the grid, and familiar component names such as Button, Navbar, Modal, and Dropdown.

## When to use
- React applications that already use Bootstrap CSS and want controlled components with React state.
- Teams migrating Bootstrap markup to React without changing their visual design system.

## When to avoid
- Products that want utility-first styling or a design system unlike Bootstrap's visual language.
- Server-component architectures, where client-heavy Bootstrap components add bundle weight.

## Installation and setup
```bash
npm install react-bootstrap bootstrap
```

## Configuration and usage
Compose React Bootstrap components with props:

```tsx
import { Button, Card } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

export function SaveCard() {
  return (
    <Card>
      <Card.Body>
        <Card.Title>Draft</Card.Title>
        <Button variant="primary">Save</Button>
      </Card.Body>
    </Card>
  );
}
```

## Limitations and trade-offs
- Bootstrap CSS remains a required dependency; theming is Sass/CSS based rather than token components.
- Visual identity is Bootstrap's by default, so deep rebranding needs CSS overrides.
- Some interactive patterns differ from Bootstrap JS, so behaviour must be verified per component.

## Security and trust
- React escapes interpolated values; avoid dangerouslySetInnerHTML with untrusted content.
- Keep react-bootstrap and bootstrap patched together; their versions are paired.
- License claims are evidenced by ev-001 and product claims by ev-002.

## Version notes
- React Bootstrap majors track Bootstrap majors; upgrade both packages together and read migration notes.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | React Bootstrap is distributed under the MIT License in the react-bootstrap/react-bootstrap repository on GitHub. | https://github.com/react-bootstrap/react-bootstrap/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official React Bootstrap documentation describes installing Bootstrap CSS and using React components such as Button and Navbar. | https://react-bootstrap.github.io/getting-started/introduction | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official React Bootstrap releases. Bootstrap major-version pairing for each React Bootstrap release was not pinned in this revision.
