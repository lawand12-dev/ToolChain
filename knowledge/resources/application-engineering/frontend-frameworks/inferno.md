---
schema_version: "2.0.0"
id: "tech:inferno"
record_revision: 1
kind: "library"
name: "Inferno"
aliases: ["Inferno.js"]
summary: "Fast React-like JavaScript library for building component UIs with a virtual DOM, JSX support, and a smaller, higher-performance rendering core than React."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source", "javascript", "typescript", "frontend", "performance", "components"]
maintainer: {name: "Inferno contributors", type: "community", url: "https://infernojs.org"}
external_ids: {npm_package: "inferno", purl: "pkg:npm/inferno", github_repo: "infernojs/inferno"}
links: {official_site: "https://infernojs.org", documentation: "https://infernojs.org/docs/getting-started", repository: "https://github.com/infernojs/inferno", changelog: null, pricing: null, security_advisories: null}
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
  latest_stable: "10.0.1"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2015-07-20'
    - major: '1'
      status: eol
      released_at: '2016-12-30'
      snapshot_path: "knowledge/versions/tech-inferno/1.md"
      migration_url: "https://registry.npmjs.org/inferno"
    - major: '2'
      status: eol
      released_at: '2017-04-10'
      snapshot_path: "knowledge/versions/tech-inferno/2.md"
      migration_url: "https://registry.npmjs.org/inferno"
    - major: '3'
      status: eol
      released_at: '2017-04-10'
      snapshot_path: "knowledge/versions/tech-inferno/3.md"
      migration_url: "https://registry.npmjs.org/inferno"
    - major: '4'
      status: eol
      released_at: '2018-02-11'
      snapshot_path: "knowledge/versions/tech-inferno/4.md"
      migration_url: "https://registry.npmjs.org/inferno"
    - major: '5'
      status: unknown
      released_at: '2018-03-17'
    - major: '6'
      status: eol
      released_at: '2018-10-13'
      snapshot_path: "knowledge/versions/tech-inferno/6.md"
      migration_url: "https://registry.npmjs.org/inferno"
    - major: '7'
      status: eol
      released_at: '2018-11-29'
      snapshot_path: "knowledge/versions/tech-inferno/7.md"
      migration_url: "https://registry.npmjs.org/inferno"
    - major: '8'
      status: eol
      released_at: '2022-06-17'
      snapshot_path: "knowledge/versions/tech-inferno/8.md"
      migration_url: "https://registry.npmjs.org/inferno"
    - major: '9'
      status: unknown
      released_at: '2025-01-24'
    - major: '10'
      status: current
      released_at: '2026-10-04'
fit:
  use_when:
    - {statement: "You want React-style components and JSX in a browser UI where rendering speed and payload size matter more than React ecosystem breadth.", evidence_ids: ["ev-002"]}
    - {statement: "You need fine-grained reactive rendering for data-heavy interfaces such as dashboards, tables, or editors.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You depend on React-only APIs, React Server Components, or libraries that assume React internals at runtime.", evidence_ids: ["ev-002"]}
    - {statement: "Your team needs the largest first-party component ecosystem without testing compatibility shims.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Inferno optimizes the render path at the cost of a smaller ecosystem and fewer battle-tested integrations than React.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:react", relation: "alternative_to", status: "conditional", conditions: "Inferno offers a React-like component model with its own faster runtime; React has the larger ecosystem.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Render only trusted HTML; interpolated values are escaped by default, but validate any dangerously-set HTML path."
evidence:
  - {id: "ev-001", claim: "Inferno is distributed under the MIT License in the infernojs/inferno repository on GitHub.", source_url: "https://github.com/infernojs/inferno/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Inferno documentation describes getting started, JSX, components, and rendering APIs.", source_url: "https://infernojs.org/docs/getting-started", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"npm registry confirms inferno latest stable version 10.0.1 (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/inferno","source_tier":"tier2_registry_advisory","version_scope":"10.0.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:inferno: versions.tracked_majors (source: https://registry.npmjs.org/inferno).'
    source_url: https://registry.npmjs.org/inferno
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/inferno). npm time: major 0 last published 2016-09-08; major 5 first published 2018-03-14; zero publishes since || npm time: major 1 last publish…'
    source_url: https://registry.npmjs.org/inferno
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official Inferno releases."
  - "Long-term maintainer capacity and release cadence were not pinned in this revision."
spec:
  package_ecosystem: "npm"
  package_name: "inferno"
  install_command: "npm install inferno"
  module_formats: ["esm", "cjs"]
  typescript_types: "bundled"
---

# Inferno

## Overview
Inferno is a JavaScript library for building user interfaces from components with a virtual DOM. It implements a React-like API, including JSX and hooks-style patterns, while using a leaner renderer aimed at fast updates and small bundles.

## When to use
- Performance-sensitive browser UIs that still want a familiar component model.
- Apps whose DOM update cost dominates, such as dense data tables or live dashboards.

## When to avoid
- Products built on React-specific features or React-only libraries.
- Teams unwilling to validate component-ecosystem compatibility.

## Installation and setup
```bash
npm install inferno
```

## Configuration and usage
Render a component into a DOM container:

```tsx
import { render } from "inferno";

function Hello() {
  return <p>Hello from Inferno</p>;
}

render(<Hello />, document.body);
```

## Limitations and trade-offs
- Inferno optimizes the render path at the cost of a smaller ecosystem and fewer battle-tested integrations than React.
- The ecosystem is smaller than React, so fewer ready-made components and tooling integrations exist.
- Compatibility with React-oriented libraries must be tested package by package.

## Security and trust
- Render only trusted HTML; interpolated values are escaped by default, but validate any dangerously-set HTML path.
- Keep inferno patched via npm audit and the infernojs/inferno GitHub advisories.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Inferno versions semantically; check the changelog for major upgrades before adopting.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Inferno is distributed under the MIT License in the infernojs/inferno repository on GitHub. | https://github.com/infernojs/inferno/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Inferno documentation describes getting started, JSX, components, and rendering APIs. | https://infernojs.org/docs/getting-started | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Inferno releases. Long-term maintainer capacity and release cadence were not pinned in this revision.
