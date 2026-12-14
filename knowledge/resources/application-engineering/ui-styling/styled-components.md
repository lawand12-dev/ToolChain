---
schema_version: "2.0.0"
id: "tech:styled-components"
record_revision: 1
kind: "library"
name: "styled-components"
aliases: ["styled components"]
summary: "CSS-in-JS library for React and React Native that attaches scoped styles to components with tagged templates, theming, and dynamic props."
primary_category: "application-engineering"
subcategory: "ui-styling"
tags: ["open-source", "react", "javascript", "typescript", "css", "components"]
maintainer:
  name: "styled-components Team"
  type: "community"
  url: "https://styled-components.com"
external_ids:
  npm_package: "styled-components"
  purl: "pkg:npm/styled-components"
  github_repo: "styled-components/styled-components"
links:
  official_site: "https://styled-components.com"
  documentation: "https://styled-components.com/docs"
  repository: "https://github.com/styled-components/styled-components"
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
platforms: ["browser", "ios", "android"]
languages: ["JavaScript", "TypeScript"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "Project entered maintenance mode in March 2025 according to the official styled-components blog."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "6.7.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2016-08-16'
    - major: '1'
      status: eol
      released_at: '2016-10-13'
      snapshot_path: "knowledge/versions/tech-styled-components/1.md"
      migration_url: "https://registry.npmjs.org/styled-components"
    - major: '2'
      status: eol
      released_at: '2017-05-25'
      snapshot_path: "knowledge/versions/tech-styled-components/2.md"
      migration_url: "https://registry.npmjs.org/styled-components"
    - major: '3'
      status: eol
      released_at: '2018-01-22'
      snapshot_path: "knowledge/versions/tech-styled-components/3.md"
      migration_url: "https://registry.npmjs.org/styled-components"
    - major: '4'
      status: eol
      released_at: '2018-10-15'
      snapshot_path: "knowledge/versions/tech-styled-components/4.md"
      migration_url: "https://registry.npmjs.org/styled-components"
    - major: '5'
      status: eol
      released_at: '2020-01-13'
      snapshot_path: "knowledge/versions/tech-styled-components/5.md"
      migration_url: "https://registry.npmjs.org/styled-components"
    - major: '6'
      status: current
      released_at: '2023-06-28'
    - major: '7'
      status: unknown
      released_at: '2026-05-11'
fit:
  use_when:
    - {statement: "You are maintaining an existing React codebase built around styled-components and its component-scoped styling model.", evidence_ids: ["ev-002"]}
    - {statement: "Your team wants styles co-located with components using familiar tagged-template CSS syntax.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You are starting a greenfield design system and can choose actively developed styling approaches instead.", evidence_ids: ["ev-002"]}
    - {statement: "You render heavily on the server and want to avoid runtime CSS-in-JS extraction complexity.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Component-scoped styles are expressive, but runtime injection adds server and performance considerations.", evidence_ids: ["ev-002"]}
    - {statement: "The project announced a maintenance-mode posture in March 2025, so new adoption carries longevity risk.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:react", relation: "requires", status: "verified", conditions: "Styled-components targets React (and React Native) component styling.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Never interpolate untrusted strings into style templates; CSS injection is possible if values are not controlled."
evidence:
  - {id: "ev-001", claim: "styled-components is distributed under the MIT License in the styled-components/styled-components repository on GitHub.", source_url: "https://github.com/styled-components/styled-components/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official documentation for styled-components describes its purpose, installation, and core APIs at the official site.", source_url: "https://styled-components.com/docs", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"npm registry confirms styled-components latest stable version 6.7.0 (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/styled-components","source_tier":"tier2_registry_advisory","version_scope":"6.7.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:styled-components: versions.tracked_majors (source: https://registry.npmjs.org/styled-components).'
    source_url: https://registry.npmjs.org/styled-components
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/styled-components). npm time: major 0 last published 2016-10-13; major 3 first published 2018-01-22; zero publishes since || npm time: major 1 la…'
    source_url: https://registry.npmjs.org/styled-components
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Latest stable exact patch version was not pinned in this record: Exact latest stable patch version at review time."
spec:
  package_ecosystem: "npm"
  package_name: "styled-components"
  install_command: "npm install styled-components"
  module_formats: ["esm", "cjs"]
  typescript_types: "bundled"
---

# styled-components

## Overview
styled-components lets developers write CSS inside JavaScript tagged templates attached to components, with theming through ThemeProvider and dynamic styles derived from props. It also supports React Native through its native integration.

## When to use
- You are maintaining an existing React codebase built around styled-components and its component-scoped styling model.
- Your team wants styles co-located with components using familiar tagged-template CSS syntax.
- See the fit evidence IDs in the frontmatter for the documented basis of these conditions.

## When to avoid
- You are starting a greenfield design system and can choose actively developed styling approaches instead.
- You render heavily on the server and want to avoid runtime CSS-in-JS extraction complexity.

## Installation and setup
```bash
npm install styled-components
```

## Configuration and usage
```tsx
import styled from "styled-components";

const Button = styled.button`
  background: papayawhip;
  border-radius: 8px;
  padding: 6px 12px;
`;

export function SaveButton() {
  return <Button>Save</Button>;
}
```

## Limitations and trade-offs
- Component-scoped styles are expressive, but runtime injection adds server and performance considerations.
- The project announced a maintenance-mode posture in March 2025, so new adoption carries longevity risk.
- New projects should weigh the March 2025 maintenance-mode announcement and ecosystem momentum elsewhere.
- Runtime style generation can complicate SSR, caching, and Content Security Policy setup.

## Security and trust
- Never interpolate untrusted strings into style templates; CSS injection is possible if values are not controlled.
- Audit style injection against your CSP and keep styled-components patched for parser issues.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Latest stable patch was not pinned in this record; official release notes document v7-era changes for modern React versions.
- Exact latest-stable patch versions are not pinned in this record where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | MIT license in official repository | styled-components/styled-components LICENSE | 2026-12-11 |
| `ev-002` | Official documentation and core API description | https://styled-components.com/docs | 2026-12-11 |

**Unknowns:** Latest stable exact patch version was not pinned in this record: Exact latest stable patch version at review time.
