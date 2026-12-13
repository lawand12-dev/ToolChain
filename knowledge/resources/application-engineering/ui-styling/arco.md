---
schema_version: "2.0.0"
id: "tech:arco"
record_revision: 1
kind: "library"
name: "Arco Design"
aliases: ["Arco Design React", "@arco-design/web-react"]
summary: "ByteDance enterprise UI library with a broad React component set, design tokens, and form and data components; a separate Vue variant also exists."
primary_category: "application-engineering"
subcategory: "ui-styling"
tags: ["open-source", "typescript", "javascript", "react", "frontend", "components"]
maintainer: {name: "ByteDance (Arco Design list)", type: "company", url: "https://arco.design/"}
external_ids: {npm_package: "@arco-design/web-react", github_repo: "arco-design/arco-design"}
links: {official_site: "https://arco.design/", documentation: "https://arco.design/react/docs/start", repository: "https://github.com/arco-design/arco-design", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source React component library."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["browser"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "The React and Vue variants are separate packages with separate versions; pin the variant you use."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.66.19"
  lts: null
  tracked_majors: [{"major": "2", "status": "current", "released_at": "2021-10-25"}]
fit:
  use_when:
    - {statement: "You are building an enterprise React admin app and want Arco components, tokens, and form/data patterns out of the box.", evidence_ids: ["ev-002"]}
    - {statement: "Your design system follows Arco Design guidance or your team already standardizes on ByteDance frontend libraries.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your app is Vue-only and your team wants the Vue variant; this record covers the React package @arco-design/web-react.", evidence_ids: ["ev-002"]}
    - {statement: "You need a fully unstyled headless primitive set rather than opinionated enterprise components.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Arco speeds enterprise React delivery with tokens and components, but its design language and React/Vue split must fit your stack.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:react", relation: "requires", status: "verified", conditions: "This record covers @arco-design/web-react, the React variant of Arco Design.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:ant-design", relation: "alternative_to", status: "conditional", conditions: "Ant Design is another enterprise React component library with a different design language and token system.", evidence_ids: ["ev-002"]}
  - target_id: tech:dayjs
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:lodash
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Arco components render in the browser: sanitize user-supplied HTML, pin @arco-design/web-react in the lockfile, and patch it via npm audit."
evidence:
  - {id: "ev-001", claim: "The arco-design/arco-design repository distributes Arco Design React under the MIT License.", source_url: "https://github.com/arco-design/arco-design", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official Arco Design site documents enterprise React components, tokens, and installation of @arco-design/web-react.", source_url: "https://arco.design/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"npm registry confirms @arco-design/web-react latest stable version 2.66.19 (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/@arco-design%2fweb-react","source_tier":"tier2_registry_advisory","version_scope":"2.66.19","observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "Tracked majors (2) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://registry.npmjs.org/%40arco-design%2Fweb-react", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:dayjs for tech:arco: npm registry dependencies of @arco-design/web-react@2.66.19: ^1.10.5 (source: https://registry.npmjs.org/%40arco-design%2Fweb-react).'
    source_url: https://registry.npmjs.org/%40arco-design%2Fweb-react
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:lodash for tech:arco: npm registry dependencies of @arco-design/web-react@2.66.19: ^4.17.21 (source: https://registry.npmjs.org/%40arco-design%2Fweb-react).'
    source_url: https://registry.npmjs.org/%40arco-design%2Fweb-react
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable @arco-design/web-react version was not verified in this revision; check official Arco releases."
  - "Vue variant versioning and feature parity were not pinned in this revision; this record covers the React package."
spec:
  package_ecosystem: "npm"
  package_name: "@arco-design/web-react"
  install_command: "npm install @arco-design/web-react"
  module_formats: ["esm"]
  runtime_requirements: "React application"
  typescript_types: "bundled"
---

# Arco Design

## Overview
Arco Design is an enterprise UI library originated by ByteDance.
This record covers its React variant, `@arco-design/web-react`.
It provides form controls, data display, navigation, and feedback components.
Design tokens drive theming, density, and dark-mode variants.
A separate `@arco-design/web-vue` package serves Vue applications.
Both variants follow the same Arco design guidance.

## When to use
- Enterprise React admin consoles with tables, forms, and navigation.
- ByteDance-aligned design systems using Arco tokens and guidance.
- Teams wanting opinionated components instead of headless primitives.
- Products that may later share design language with a Vue sibling app.
- See the fit evidence IDs in the frontmatter for the documented basis.

## When to avoid
- Vue-only codebases; install the Vue variant instead.
- Unstyled primitive needs, where Radix UI or Headless UI fits better.
- Non-enterprise marketing sites needing minimal component weight.
- Stacks already standardized on Ant Design or Material UI.

## Installation and setup
Add the React package to a React project:

```bash
npm install @arco-design/web-react
```

Import the Arco stylesheet in your app entry:

```typescript
import "@arco-design/web-react/dist/css/arco.css";
```

## Configuration and usage
Render a card with a primary action:

```tsx
import { Button, Card, Typography } from "@arco-design/web-react";

export function ProjectCard({ title }: { title: string }) {
  return (
    <Card title={title}>
      <Typography.Paragraph>Project summary goes here.</Typography.Paragraph>
      <Button type="primary">Open</Button>
    </Card>
  );
}
```

## Limitations and trade-offs
- Arco components are opinionated; custom design languages need token work.
- React and Vue variants version independently of each other.
- Full enterprise CSS adds weight to small public pages.
- Token and component APIs evolve between majors; pin versions.

## Security and trust
- Arco components execute browser UI code from the npm package.
- Sanitize user HTML rendered inside cards, tooltips, and messages.
- Pin `@arco-design/web-react` and patch it through npm audit.
- License and pricing claims are evidenced by ev-001; product claims by ev-002.

## Version notes
- Arco publishes the React and Vue packages on separate release trains.
- Pin the CSS and JS package versions together.
- Exact latest-stable patch versions are not pinned where unverified; see Unknowns.
- Check token and component migration notes before major upgrades.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Arco Design React is MIT-licensed in arco-design/arco-design. | https://github.com/arco-design/arco-design | 2026-12-11 |
| `ev-002` | Arco Design documents enterprise React components and tokens. | https://arco.design/ | 2026-12-11 |

**Unknowns:** Exact latest stable @arco-design/web-react version was not verified in this revision; check official Arco releases. Vue variant versioning and feature parity were not pinned in this revision; this record covers the React package.
